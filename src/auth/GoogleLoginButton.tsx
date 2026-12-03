import { useGoogleLogin, useGoogleOAuth } from "@react-oauth/google";

import { useTranslations } from "@/i18n";
import fetchApi from "@/services/api";

import { useCurrentUser } from "./CurrentUserProvider";
import "./GoogleLoginButton.css";

export default function GoogleLoginButton() {
  const { setCurrentUser } = useCurrentUser();
  const { setCurrentLocale, translate } = useTranslations();
  const { scriptLoadedSuccessfully } = useGoogleOAuth();
  const login = useGoogleLogin({
    flow: "auth-code",
    ux_mode: "popup",
    scope: "openid email profile",
    overrideScope: true,
    include_granted_scopes: false,
    onSuccess: async ({ code }) => {
      try {
        const formData = new FormData();
        formData.append("code", code);
        const response = await fetchApi("/auth-google.php", "POST", formData, {
          "X-Requested-With": "XMLHttpRequest",
        });
        const user = await response.json();
        if (!response.ok || user.error) {
          throw new Error(user.message || "Google login failed");
        }

        delete user.isNewUser;
        setCurrentUser(user);
        setCurrentLocale(user.locale ?? "en");
      } catch (error) {
        console.error("Google login failed", error);
      }
    },
    onError: () => console.error("Google login failed"),
    onNonOAuthError: () => console.error("Google login popup failed"),
  });

  return (
    <button
      className="google-login-button"
      type="button"
      disabled={!scriptLoadedSuccessfully}
      onClick={() => login()}
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48">
        <path
          fill="#EA4335"
          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        />
        <path
          fill="#4285F4"
          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.03 46.98 31.87 46.98 24.55z"
        />
        <path
          fill="#FBBC05"
          d="M10.53 28.59C10.05 27.14 9.78 25.6 9.78 24s.27-3.14.76-4.59l-7.98-6.19C.93 16.46 0 20.12 0 24s.93 7.54 2.56 10.78l7.97-6.19z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
        />
      </svg>
      <span>{translate("login.google.label")}</span>
    </button>
  );
}
