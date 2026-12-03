<?php

require_once __DIR__ . '/___environment.php';

$corsAllowedHeaders = 'Authorization, X-Requested-With';
require_once __DIR__ . '/___middleware.php';
require_once __DIR__ . '/___create_jwt.php';

allowMethod('POST');

function failGoogleLogin(int $status, string $message): void {
    http_response_code($status);
    die(json_encode(['error' => true, 'message' => $message]));
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$expectedOrigin = $isDev ? 'https://localhost:5173' : 'https://www.mariouniversalis.fr';
if ($origin !== $expectedOrigin || ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') !== 'XMLHttpRequest') {
    failGoogleLogin(403, 'Invalid Google login request');
}

$code = $_POST['code'] ?? null;
if (!is_string($code) || $code === '' || strlen($code) > 4096) {
    failGoogleLogin(400, 'Missing or invalid Google authorization code');
}

$clientId = getenv('GOOGLE_CLIENT_ID');
$clientSecret = getenv('GOOGLE_CLIENT_SECRET');
if (!$clientId || !$clientSecret) {
    error_log('Google OAuth client ID or secret is missing');
    failGoogleLogin(500, 'Google login is not configured');
}

$ch = curl_init('https://oauth2.googleapis.com/token');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 3,
    CURLOPT_TIMEOUT => 8,
    CURLOPT_POSTFIELDS => http_build_query([
        'grant_type' => 'authorization_code',
        'code' => $code,
        'client_id' => $clientId,
        'client_secret' => $clientSecret,
        'redirect_uri' => $expectedOrigin,
    ]),
]);

$response = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlCode = curl_errno($ch);
curl_close($ch);

$tokenResponse = $response === false ? null : json_decode($response, true);
if (($tokenResponse['error'] ?? null) === 'invalid_grant' && $status === 400) {
    failGoogleLogin(401, 'Invalid or expired Google authorization code');
}
if ($status !== 200 || $response === false || !empty($tokenResponse['error'])) {
    error_log('Google OAuth token exchange failed: HTTP ' . $status . ', cURL ' . $curlCode);
    failGoogleLogin(502, 'Google authorization code exchange failed');
}

$idToken = $tokenResponse['id_token'] ?? null;
$parts = is_string($idToken) ? explode('.', $idToken) : [];
if (count($parts) !== 3) {
    failGoogleLogin(502, 'Missing or invalid Google ID token');
}
$claims = base64_decode(strtr($parts[1], '-_', '+/'), true);
$payload = $claims === false ? null : json_decode($claims, true);
if (!is_array($payload) ||
    !in_array($payload['iss'] ?? null, ['https://accounts.google.com', 'accounts.google.com'], true) ||
    ($payload['aud'] ?? null) !== $clientId ||
    (array_key_exists('azp', $payload) && $payload['azp'] !== $clientId) ||
    !is_int($payload['exp'] ?? null) || $payload['exp'] <= time() ||
    !is_int($payload['iat'] ?? null) || $payload['iat'] > time() + 60 ||
    !is_string($payload['sub'] ?? null) || $payload['sub'] === '') {
    failGoogleLogin(401, 'Invalid Google ID token claims');
}

if (!is_string($payload['email'] ?? null) || $payload['email'] === '') {
    failGoogleLogin(400, 'Missing Google email');
}

$stmt = $pdo->prepare("SELECT id, username, email, mario_character as marioCharacter, locale, distance_unit as distanceUnit, with_safe_area as withSafeArea FROM `mario-kart-world-users` WHERE id_google = ?");
$stmt->execute([$payload['sub']]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

$hasBeenFoundFromGoogle = (bool) $user;

if (!$user) {
    $stmt = $pdo->prepare("SELECT id, id_google, username, email, mario_character as marioCharacter, locale, distance_unit as distanceUnit, with_safe_area as withSafeArea FROM `mario-kart-world-users` WHERE email = ?");
    $stmt->execute([$payload['email']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
}

$isNewUser = !$user;

if (!$isNewUser && !$hasBeenFoundFromGoogle) {
    $updateUserStmt = $pdo->prepare(
        "UPDATE `mario-kart-world-users`
        SET id_google = :idGoogle
        WHERE id = :userId AND (id_google IS NULL OR id_google = '')");
    $updateUserStmt->bindParam(':idGoogle', $payload['sub'], PDO::PARAM_STR);
    $updateUserStmt->bindParam(':userId', $user['id'], PDO::PARAM_INT);
    $updateUserStmt->execute();
    if ($updateUserStmt->rowCount() !== 1) {
        failGoogleLogin(409, 'Google account link changed, please try again');
    }
}

$userId = 0;
$email = $payload['email'];
$name = $payload['name'] ?? '';
$marioCharacter = null;
$locale = $currentUser['locale'] ?? (($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '') === 'fr' ? 'fr' : 'en');
$distanceUnit = $locale === 'fr' ? 'km' : 'miles';
$withSafeArea = 0;

if ($isNewUser) {
    if (!is_string($name) || trim($name) === '' || ($payload['email_verified'] ?? null) !== true) {
        failGoogleLogin(400, 'Missing Google profile name or verified email');
    }

    try {
        $stmt = $pdo->prepare(
            "INSERT INTO `mario-kart-world-users` (id_google, username, email, locale, distance_unit)
            VALUES (:idGoogle, :username, :email, :locale, :distanceUnit)");

        $stmt->bindParam(':idGoogle', $payload['sub'], PDO::PARAM_STR);
        $stmt->bindParam(':username', $name, PDO::PARAM_STR);
        $stmt->bindParam(':email', $payload['email'], PDO::PARAM_STR);
        $stmt->bindParam(':locale', $locale, PDO::PARAM_STR);
        $stmt->bindParam(':distanceUnit', $distanceUnit, PDO::PARAM_STR);

        $stmt->execute();
        
        $userId = $pdo->lastInsertId();
    } catch (PDOException $e) {
        error_log('Google sign-up failed: ' . $e->getCode());
        failGoogleLogin(500, 'Cannot create Google account');
    }
} else {
    $userId = $user['id'];
    $email = $user['email'];
    $name = $user['username'];
    $marioCharacter = $user['marioCharacter'];
    $locale = $user['locale'];
    $distanceUnit = $user['distanceUnit'];
    $withSafeArea = (int) $user['withSafeArea'];
}

require_once __DIR__ . '/___auth_response.php';
