import Anchor from "@/components/Anchor";
import type { GameMode, Difficulty } from "@/types/game";
import type { Version } from "@/versions/types";
import type { Texts } from "../types";

const fr: Texts = {
  "buy-me-coffee": "Offrez-moi un café",
  "photo.subtitle": "Où cette photo a-t-elle été prise ?",
  "clickMap.subtitle": "Cliquez sur la carte pour deviner !",
  "guess.label": "Deviner",
  "next.label": "Continuer",
  "close.label": "Fermer",
  "more.label": "Plus",
  "distance.label": "Distance : ",
  "score.label": "Score : ",
  "score.value": (score: number) => `+ ${score}`,
  "mode.select": "Choisissez un mode de jeu",
  "mode.goal.label": "Objectif 50.000",
  "mode.goal.description":
    "En combien de photos atteindrez-vous 50.000 points ?",
  "mode.chrono.label": "Chrono",
  "mode.chrono.description":
    "Marquez le plus de points possible en temps limité !",
  "mode.survival.label": "Survie",
  "mode.survival.description":
    "Continuez à jouer tant que vous marquez assez de points !",
  "mode.daily.label": "Photos du jour",
  "mode.daily.description":
    "Chaque jour, une nouvelle sélection de cinq photos : faites un meilleur score que vos amis&nbsp;!",
  "mode.album.label": "Photos d'un album",
  "mode.album.description":
    "Jouez avec les photos d'un album créé par un joueur.",
  "choose.difficulty": "Choisissez la difficulté",
  "difficulty.label": "Difficulté : ",
  "difficulty.50cc.title": "50cc",
  "difficulty.100cc.title": "100cc",
  "difficulty.150cc.title": "150cc",
  "difficulty.mirror.title": "Miroir",
  "difficulty.mirror.locked": (
    <ul>
      <li>
        Obtenez <strong>n'importe quelle</strong> coupe en
        <strong>150cc</strong> pour débloquer le mode miroir !
      </li>
    </ul>
  ),
  "difficulty.survival.50cc": (
    <ul>
      <li>
        La partie continue tant que vous marquez <b>3000 points</b>
      </li>
      <li>
        Les photos <b>les plus faciles</b>
      </li>
      <li>La meilleure tolérance sur le calcul du score</li>
      <li>Possibilité d'afficher les circuits sur la carte</li>
    </ul>
  ),
  "difficulty.survival.100cc": (
    <ul>
      <li>
        La partie continue tant que vous marquez <b>3250 points</b>
      </li>
      <li>
        La plupart des photos, <b>sauf</b> les plus difficiles
      </li>
      <li>Une bonne tolérance sur le calcul du score</li>
      <li>Possibilité d'afficher les circuits sur la carte</li>
    </ul>
  ),
  "difficulty.survival.150cc": (
    <ul>
      <li>
        La partie continue tant que vous marquez <b>3500 points</b>
      </li>
      <li>
        <b>TOUTES</b> les photos, y compris les plus difficiles
      </li>
      <li>Une tolérance légère sur le calcul du score</li>
      <li>Circuits non affichés sur la carte</li>
    </ul>
  ),
  "difficulty.survival.mirror": (
    <ul>
      <li>Comme le 150cc mais...</li>
      <li>
        <b>Les photos et la carte sont inversées !</b>
      </li>
    </ul>
  ),
  "difficulty.survival.short": (minimumScore: number) => (
    <>
      La partie continue tant que vous marquez <b>{minimumScore} points</b>.
      <br />
      {minimumScore < 4500 ? (
        <>Cette limite augmente toutes les huit photos jouées (jusqu'à 4500).</>
      ) : (
        <>
          Cette limite n'augmentera plus ! Continuez à survivre au
          maximum&nbsp;!
        </>
      )}
    </>
  ),
  "difficulty.goal.50cc": (
    <ul>
      <li>
        Les photos <b>les plus faciles</b>
      </li>
      <li>La meilleure tolérance sur le calcul du score</li>
      <li>Possibilité d'afficher les circuits sur la carte</li>
    </ul>
  ),
  "difficulty.goal.100cc": (
    <ul>
      <li>
        La plupart des photos, <b>sauf</b> les plus difficiles
      </li>
      <li>Une bonne tolérance sur le calcul du score</li>
      <li>Possibilité d'afficher les circuits sur la carte</li>
    </ul>
  ),
  "difficulty.goal.150cc": (
    <ul>
      <li>
        <b>TOUTES</b> les photos, y compris les plus difficiles
      </li>
      <li>Une tolérance légère sur le calcul du score</li>
      <li>Circuits non affichés sur la carte</li>
    </ul>
  ),
  "difficulty.goal.mirror": (
    <ul>
      <li>Comme le 150cc mais...</li>
      <li>
        <b>Les photos et la carte sont inversées !</b>
      </li>
    </ul>
  ),
  "difficulty.chrono.50cc": (
    <ul>
      <li>
        Marquez le plus de points en <b>50 secondes</b>
      </li>
      <li>
        Les photos <b>les plus faciles</b>
      </li>
      <li>La meilleure tolérance sur le calcul du score</li>
      <li>Possibilité d'afficher les circuits sur la carte</li>
    </ul>
  ),
  "difficulty.chrono.100cc": (
    <ul>
      <li>
        Marquez le plus de points en <b>40 secondes</b>
      </li>
      <li>
        La plupart des photos, <b>sauf</b> les plus difficiles
      </li>
      <li>Une bonne tolérance sur le calcul du score</li>
      <li>Possibilité d'afficher les circuits sur la carte</li>
    </ul>
  ),
  "difficulty.chrono.150cc": (
    <ul>
      <li>
        Marquez le plus de points en <b>30 secondes</b>
      </li>
      <li>
        <b>TOUTES</b> les photos, y compris les plus difficiles
      </li>
      <li>Une tolérance légère sur le calcul du score</li>
      <li>Circuits non affichés sur la carte</li>
    </ul>
  ),
  "difficulty.chrono.mirror": (
    <ul>
      <li>Comme le 150cc mais...</li>
      <li>
        <b>Les photos et la carte sont inversées !</b>
      </li>
    </ul>
  ),
  "difficulty.chrono.50cc.short": (
    <>
      Marquez le plus de points en <b>50 secondes</b>&nbsp;!
    </>
  ),
  "difficulty.chrono.100cc.short": (
    <>
      Marquez le plus de points en <b>40 secondes</b>&nbsp;!
    </>
  ),
  "difficulty.chrono.150cc.short": (
    <>
      Marquez le plus de points en <b>30 secondes</b>&nbsp;!
    </>
  ),
  "difficulty.chrono.mirror.short": (
    <>
      Marquez le plus de points en <b>30 secondes</b>&nbsp;!
    </>
  ),
  "difficulty.goal.50cc.short": (
    <>
      Les photos <b>les plus faciles</b> et la meilleure tolérance sur le calcul
      du score.
    </>
  ),
  "difficulty.goal.100cc.short": (
    <>
      La plupart des photos <b>sauf</b> les plus difficiles et une bonne
      tolérance sur le calcul du score.
    </>
  ),
  "difficulty.goal.150cc.short": (
    <>
      <b>TOUTES</b> les photos, y compris les plus difficiles ! Et une tolérance
      légère sur le calcul du score.
    </>
  ),
  "difficulty.goal.mirror.short": (
    <>
      <b>TOUTES</b> les photos, y compris les plus difficiles ! Et une tolérance
      légère sur le calcul du score.
    </>
  ),
  "survival.harderGame.title": "Difficulté augmentée !",
  "survival.harderGame.description": (minimumScore: number) => (
    <p>
      Vous vous débrouillez bien&nbsp;!
      <br />
      Et si on augmentait un peu la difficulté&nbsp;? <br />
      <b>
        Désormais, la partie continue tant que vous marquez {minimumScore}{" "}
        points
      </b>
      &nbsp;!
    </p>
  ),
  "survival.harderGame.okButton": "OK",
  "rules.title": "Règles du jeu",
  "rules.description":
    "Cliquez sur la carte pour deviner où la photo a été prise. Plus vous êtes proche, plus vous marquez de points, jusqu'à 5000 par photo !",
  "rules.mode.survival.title": "Mode Survie",
  "rules.mode.survival.description":
    "La partie continue tant que vous marquez suffisament de points. Combien de photos pouvez-vous deviner ?",
  "rules.mode.goal.title": "Mode Objectif 50.000",
  "rules.mode.goal.description":
    "Devinez des photos jusqu'à atteindre 50.000 points. Combien de photos vous faudra-t-il ?",
  "rules.mode.daily.title": "Mode Photos du jour",
  "rules.mode.daily.description":
    "Faite le meilleur score possible sur cinq photos du jour !",
  "rules.mode.album.title": "Mode Album",
  "rules.mode.album.description":
    "Faites le meilleur score possible sur les photos de cet album !",
  "rules.mode.chrono.title": "Mode Chrono",
  "rules.mode.chrono.description":
    "Marquez le plus de points possible en temps limité !",
  "leaderboard.tab.bots": "Mario & Co (bots)",
  "leaderboard.tab.allPlayers": "Tous les joueurs",
  "leaderboard.congrats": "Félicitations !",
  "leaderboard.tooBad": "Dommage...",
  "leaderboard.needs.login":
    "Pour afficher votre nom dans le classement, connectez-vous !",
  "endGame.title": "Partie terminée !",
  "endGame.title.leaderboard": "Classement",
  "endGame.titleScreen.label": "Accueil",
  "endGame.replay.label": "Rejouer",
  "endGame.survival.description": (
    lastGuess: number,
    photoCount: number,
    totalScore: number,
  ) => (
    <>
      <p>
        Avec un score de <b>{lastGuess}</b>, votre proposition est située trop
        loin...
      </p>
      <p>
        Votre partie s'arrête après <b>{photoCount}</b> photo
        {photoCount > 1 ? "s" : ""}, pour un score total de <b>{totalScore}</b>{" "}
        ! Pouvez-vous faire mieux&nbsp;?
      </p>
    </>
  ),
  "endGame.goal.description": (photoCount: number) => (
    <>
      <p>Vous avez atteint l'objectif de 50.000 points&nbsp;!</p>
      <p>
        Vous avez gagné à la photo n°<b>{photoCount}</b>&nbsp;! Pouvez-vous
        faire mieux&nbsp;?
      </p>
    </>
  ),
  "endGame.chrono.description": (score: number) => (
    <>
      <p>Temps écoulé&nbsp;!</p>
      <p>
        Vous avez marqué <b>{score}</b> points&nbsp;! Pouvez-vous faire
        mieux&nbsp;?
      </p>
    </>
  ),
  "endGame.daily.description":
    "Vous avez fini de localiser les 5 photos du jour !",
  "endGame.daily.next": "Prochaines photos du jour dans : ",
  "endGame.album.description":
    "Vous avez fini de localiser toutes les photos de cet album !",
  "endGame.album.modified":
    "L'album a été modifié pendant votre partie : celle-ci a donc été arrêtée et votre score n'a pas été enregistré. Vous pouvez rejouer avec la nouvelle version.",
  "endGame.next-button.label": "Suivant",
  "endGame.see-leaderboards": "Voir tout le classement",
  "share.daily.title": "Mario Kart World Guessr - Photos du jour",
  "share.album.description.myself": `Découvrez cet album de photos de "Mario Kart World" que j'ai créé via "Mario Kart World Guessr".`,
  "share.album.description.other": (authorName: string) =>
    `Découvrez cet album de photos de "Mario Kart World", créé par ${authorName} via "Mario Kart World Guessr".`,
  "share.copy.button.label": "Copier",
  "share.copy.success": "Copié dans le presse-papiers",
  "share.share.button.label": "Partager",
  "credits.by": "Un jeu par ",
  "credits.followOn": (platform: string) => `Suivre sur ${platform}`,
  "global.see": "Voir",
  "global.edit": "Modifier",
  "global.apply": "Appliquer",
  "global.alpha": "Intensité",
  "global.none": "Aucun",
  "game.globalScore": "Score : ",
  "game.globalScore.photoIndex": "Photo n° ",
  "game.globalScore.showOtherPlayers":
    "Afficher l'emplacement médian de tous les joueurs",
  "game.chrono.timer": "Temps : ",
  "home.button": "Accueil",
  "upload.title": "Proposer une photo",
  "upload.description": "Envoyez une photo pour enrichir le jeu !",
  "upload.step1.title": "1. Sélectionnez votre photo",
  "upload.step1.info1": (
    <>
      Elle doit obligatoirement provenir du système de partage de la{" "}
      <b>Nintendo Switch 2</b>.
    </>
  ),
  "upload.step1.info2":
    "Notez que votre photo passera une étape de validation avant d'être visible dans le jeu.",
  "upload.step2.title": "2. Où avez-vous pris cette photo ?",
  "upload.step2.info":
    "Cliquez sur la carte pour indiquer l'emplacement de votre photo. Soyez le plus précis possible !",
  "upload.step2.help.label": "Afficher les circuits",
  "upload.step3.title": "3. Confirmez votre envoi",
  "upload.step3.info":
    "En envoyant votre photo, vous acceptez que celle-ci soit utilisée dans le jeu.",
  "upload.form.submit.label": "Envoyer",
  "upload.loading.title": "Envoi en cours...",
  "upload.loading.info": "Merci de patienter pendant l'envoi de votre photo.",
  "upload.error": "Une erreur est survenue...",
  "upload.error.missingFields": "Veuillez remplir toutes les informations.",
  "upload.error.invalidPhoto": (
    <>
      Seules les photos venant du système de partage de la{" "}
      <b>Nintendo Switch 2</b> sont acceptées.
    </>
  ),
  "upload.error.serverError":
    "Une erreur est survenue lors de l'envoi de votre photo. Veuillez réessayer plus tard.",
  "upload.success.title": "Photo envoyée !",
  "upload.success.info":
    "Elle sera visible après une validation. Merci de votre contribution !",
  "uploader.preview.remove": "Supprimer la photo",
  "uploader.explanation":
    "Cliquez sur le nuage ou glissez/déposez une photo pour la télécharger.",
  "need.help": "Besoin d'aide ?",
  "photos.title": "Toutes les photos",
  "photos.description": (
    <>
      Découvrez toutes les photos de <b>Mario Kart World Guessr</b>!
    </>
  ),
  "photos.showMap": "Afficher la carte",
  "photos.filter.by_characters":
    "Filtrer par personnages présents sur les photos",
  "photos.filter.more_characters": "Afficher plus de personnages",
  "photos.filter.less_characters": "Afficher moins de personnages",
  "photos.filter.clear_characters": "Effacer les filtres de personnages",
  "all-photos.title": "Galerie photos",
  "all-photos.description": (
    <>
      Parcourez toutes les photos de <b>Mario Kart World Guessr</b>&nbsp;!
    </>
  ),
  "all-photos.empty":
    "Aucune photo ne correspond aux personnages sélectionnés. Essayez de retirer quelques filtres !",
  "all-photos.load_more": "Afficher plus de photos",
  "all-photos.loading": "Chargement…",
  "all-photos.photo_count": (count) =>
    `${count.toLocaleString("fr-FR")} ${count <= 1 ? "photo" : "photos"}`,
  "all-photos.details.title": "Détails de la photo",
  "all-photos.details.characters": "Personnages sur cette photo",
  "all-photos.details.no_characters":
    "Aucun personnage identifié pour le moment.",
  "photo.details.title": "Suggestions des joueurs",
  "photo.by": "Photo par",
  "album.by": "Un album par",
  "login.screen.title": "Se connecter",
  "login.screen.description": (
    <>
      Choisissez le service que vous préférez pour vous connecter à{" "}
      <b>Mario Kart World Guessr</b>.
    </>
  ),
  "login.discord.label": "Se connecter avec Discord",
  "login.google.label": "Se connecter avec Google",
  "logout.label": "Se déconnecter",
  "new-version.title": (version: Version) => `Nouvelle version : ${version}`,
  "privacy-policies.title": "Règles de Confidentialité",
  "terms-services.title": "Conditions Générales d'Utilisation",
  "see-release-notes.label": "Voir toutes les notes de version",
  "release-notes.title": "Notes de version",
  "form.submit": "Envoyer",
  "form.confirm": "Confirmer",
  "form.cancel": "Annuler",
  "account.title": "Mon compte",
  "account.username.label": "Pseudo",
  "account.username.helper":
    "Vous pouvez changer votre pseudo. Il est affiché aux autres joueurs dans les classements.",
  "account.locale.label": "Langue",
  "account.locale.helper":
    "Langue utilisée pour l'affichage des textes du jeu.",
  "account.distanceUnit.label": "Unité de distance",
  "account.distanceUnit.km": "Kilomètres",
  "account.distanceUnit.miles": "Miles",
  "account.distanceUnit.helper":
    "Unité utilisée pour l'affichage des distances sur la carte.",
  "account.withSafeArea.label": "Zone de sécurité",
  "account.withSafeArea.helper": `Cette option ajoute une zone non clicable autour du bouton "Deviner", permettant d'éviter des clics accidentels.`,
  "account.save.success": "Modifications enregistrées avec succès",
  "play.label": "Jouer",
  "account.marioCharacter.label": "Sélectionnez votre personnage favori",
  "account.marioCharacter.helper":
    "Il apparaitra dans les pins que vous placez sur la carte et à côté de votre pseudo dans les classements.",
  "account.tab.preferences": "Préférences",
  "account.tab.notifications": "Notifications",
  "account.tab.photos": "Mes photos",
  "account.tab.albums": "Mes albums",
  "gallery.tab.photos": "Toutes les photos",
  "gallery.tab.albums": "Albums de la communauté",
  "gallery.community-albums.description":
    "Découvrez les albums publiés par la communauté !",
  "gallery.community-albums.empty":
    "Aucun album n'a encore été publié par la communauté pour le moment.",
  "giveUp.label": "Abandonner",
  "giveUp.title": "Abandonner la partie ?",
  "giveUp.description":
    "Êtes-vous sûr de vouloir abandonner la partie en cours ? Votre score ne sera pas enregistré dans le classement.",
  "giveUp.confirm.cancel": "Non, continuer le jeu",
  "giveUp.confirm.accept": "Oui, arrêter",
  "home.menu.play.title": "Jouer",
  "home.menu.account.title": "Mon compte",
  "home.menu.leaderboards.title": "Classements",
  "home.menu.upload.title": "Proposer une photo",
  "home.menu.gallery.title": "Galerie photos",
  "leaderboards.description":
    "Consultez les classements des joueurs pour tous les modes et difficultés ! Arriverez-vous à être parmi les meilleurs ?",
  "leaderboards.mode": "Sélectionnez un mode de jeu",
  "leaderboards.difficulty": "Sélectionnez une difficulté",
  "leaderboards.calendar": "Sélectionnez une date",
  "leaderboards.hide-anonymous": "Masquer les joueurs anonymes",
  "leaderboards.no_data": "Pas encore de données pour cette sélection.",
  "leaderboards.not-logged-in": (
    <>
      Vous n'êtes pas connecté. <a href="./login">Connectez-vous</a> pour voir
      votre score dans le classement.
    </>
  ),
  "leaderboards.currentUserScore": (
    gameMode: GameMode,
    gameDifficulty: Difficulty,
    photoCount: number,
    score: number,
    rank: number,
  ) => (
    <>
      Avec votre score de{" "}
      {gameMode === "chrono" ? (
        <>
          <b>{score}</b> point{score > 1 ? "s" : ""}
        </>
      ) : (
        <>
          <b>{photoCount}</b> photo{photoCount > 1 ? "s" : ""}
        </>
      )}
      , vous êtes à la{" "}
      {rank === 1 ? (
        <>
          <b>première</b> place
        </>
      ) : (
        <>
          place <Anchor href={`#leaderboard-row-${rank}`}>#{rank}</Anchor>
        </>
      )}{" "}
      du mode <i>{fr[`mode.${gameMode}.label`]}</i> en{" "}
      <b>{fr[`difficulty.${gameDifficulty}.title`]} !</b>
    </>
  ),
  "leaderboards.daily.currentUserScore": (
    date: Date,
    score: number,
    rank: number,
  ) => (
    <>
      Avec votre score de <b>{score}</b> point{score > 1 ? "s" : ""}, vous êtes
      à la{" "}
      {rank === 1 ? (
        <>
          <b>première</b> place
        </>
      ) : (
        <>
          place <Anchor href={`#leaderboard-row-${rank}`}>#{rank}</Anchor>
        </>
      )}{" "}
      du mode <i>Photos du jour</i> du{" "}
      <b>
        {new Intl.DateTimeFormat("fr-FR", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(date)}
      </b>{" "}
      !
    </>
  ),
  "leaderboards.not-played-yet": (
    gameMode: GameMode,
    gameDifficulty: Difficulty,
  ) => (
    <>
      Vous n'avez pas encore joué au mode <i>{fr[`mode.${gameMode}.label`]}</i>{" "}
      en <b>{fr[`difficulty.${gameDifficulty}.title`]}.</b>
    </>
  ),
  "leaderboards.daily.not-played-yet": (date: Date) => (
    <>
      Vous n'avez pas joué au mode <i>Photos du jour</i> du{" "}
      <b>
        {new Intl.DateTimeFormat("fr-FR", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(date)}
      </b>
      .
    </>
  ),
  "leaderboards.percentile": (percentile: number) => (
    <>
      Vous faites partie du <b>top {percentile}&nbsp;%</b> des joueurs&nbsp;!
    </>
  ),
  "notifications.none":
    "Aucune notification. Vous serez notifié ici de la validation des photos que vous proposez.",
  "notifications.title": "Notifications",
  "notifications.photo_validated.title": "Votre photo a été validée !",
  "notifications.photo_validated.description":
    "Votre photo a été validée et sera disponible auprès de tous les joueurs dans quelques minutes. Bravo à vous, et merci pour votre contribution !",
  "notifications.photo_refused.title": "Votre photo a été refusée.",
  "notifications.photo_refused.description": (reason: string) => (
    <>
      Votre photo a malheureusement été refusée.
      <br />
      {reason && (
        <>
          Voici la raison de ce refus :<br />
          <q>{reason}</q>
        </>
      )}
      <br />
      N'hésitez pas malgré tout à proposer une autre photo&nbsp;!
    </>
  ),
  "notifications.deleting": "Suppression...",
  "notification.delete": "Effacer la notification",
  "notifications.clear_all": "Effacer toutes les notifications",
  "photo.difficulty.easy": "Facile",
  "photo.difficulty.medium": "Moyen",
  "photo.difficulty.hard": "Difficile",
  "photo.difficulty.waiting": "Inconnue",
  "photo.difficulty.all": "Toutes",
  "photo.difficulty.waiting.tooltip":
    "La difficulté d'une photo est déterminée après qu'elle ait été vue au moins 5 fois par les joueurs.",
  "photo.validation.pending": "En attente de validation",
  "photo.editCharacters.title": (
    <>Qui pouvons-nous voir sur cette photo&nbsp;?</>
  ),
  "photo.editCharacters.success":
    "Les personnages de la photo ont été mis à jour.",
  "account.photos.description":
    "Retrouvez ici les photos que vous avez prises et voyez comment se débrouillent les joueurs dessus !",
  "account.photos.filter": "Filtrer vos photos par difficulté",
  "account.photos.stats.suggestions": (count, activeFilter) => {
    let segment: string = "";

    switch (activeFilter) {
      case "easy":
        segment = "vos photos faciles";
        break;
      case "medium":
        segment = "vos photos moyennes";
        break;
      case "hard":
        segment = "vos photos difficiles";
        break;
      case "all":
        segment = "toutes vos photos";
        break;
      default:
        segment = "vos photos";
        break;
    }

    return (
      <>
        Accumulées, {segment} ont été vues <b>{count}</b> fois !
      </>
    );
  },
  "all-photos.stats.suggestions": (count, activeFilter) => {
    let segment: string = "";

    switch (activeFilter) {
      case "easy":
        segment = "toutes les photos faciles";
        break;
      case "medium":
        segment = "toutes les photos moyennes";
        break;
      case "hard":
        segment = "toutes les photos difficiles";
        break;
      case "all":
        segment = "toutes les photos";
        break;
      default:
        segment = "toutes les photos";
        break;
    }

    return (
      <>
        Accumulées, {segment} ont été vues <b>{count}</b> fois !
      </>
    );
  },
  "account.your_photos.title": "Vos photos",
  "account.albums.description":
    "Créez des albums avec vos photos et partagez-les !",
  "account.albums.create.title": "Créer un nouvel album",
  "account.albums.create.name": "Nom de l'album",
  "account.albums.create.defaultName": "Mon album",
  "account.albums.create.success": "Album créé avec succès.",
  "account.albums.delete.title": "Supprimer l'album",
  "account.albums.delete.warning": (
    <>
      Êtes-vous sûr de vouloir supprimer cet album&nbsp;?
      <br />
      Les photos qu'il contient ne seront <b>pas</b> supprimées, mais l'album
      lui-même ne pourra pas être récupéré.
    </>
  ),
  "account.albums.delete.success": "Album supprimé avec succès.",
  "account.albums.background.title": "Modifier le fond de l'album",
  "account.albums.background.color": "Couleur du fond",
  "account.albums.delete.photo": "Supprimer cette photo de l'album",
  "account.albums.move.photo": "Bouger cette photo dans l'album",
  "account.albums.photo.select.title": "Sélectionner une photo",
  "account.albums.photo.select.description":
    "Seules vos photos validées peuvent être ajoutées dans un album.",
  "account.albums.photo.select.none":
    "Vous n'avez pas encore de photo validée, vous ne pouvez donc pas remplir cet album...",
  "account.albums.no_photos":
    "Vous n'avez pas encore de photo validée, vous ne pouvez donc pas créer d'album.",
  "album.edit.name.success": "Nom de l'album mis à jour.",
  "album.edit.photos.success": "Photos de l'album mises à jour.",
  "album.edit.leaderboardReset.title": "Un classement existe déjà",
  "album.edit.leaderboardReset.warning":
    "Cet album possède déjà un classement. En ajoutant ou en supprimant des photos, ce classement ne sera plus affiché et un nouveau classement démarrera pour cette nouvelle sélection. L'ancien classement n'est pas supprimé : il réapparaîtra si vous rétablissez exactement les mêmes photos. Réorganiser les photos ne change rien au classement.",
  "album.edit.photo.processing": "Sauvegarde...",
  "album.edit.back": "Tous mes albums",
  "album.edit.this": "Modifier cet album",
  "album.edit.publish": "Publier",
  "album.edit.unpublish": "Dépublier",
  "album.edit.publish.success": "Album publié avec succès.",
  "album.edit.unpublish.success": "Album dépublié avec succès.",
  "album.edit.background.pattern": "Motif",
  "album.edit.background.color": "Couleur",
  "album.edit.background.preview": "Aperçu",
  "album.edit.background.success": "Fond de l'album mis à jour.",
  "album.status.published": (
    <>
      Cet album est publié et visible par tout le monde : partagez son
      lien&nbsp;!
    </>
  ),
  "album.status.unpublished":
    "Cet album est privé et n'est visible que par vous.",
  "album.create.myOwn": "Créer mon propre album",
  "album.play.button": "Jouer avec les photos de cet album",
  "album.play.seeScore": "Voir mon score",
  "album.play.backToAlbum": "Retour à l'album",
  "album.leaderboard.title": "Classement de l'album",
  "album.leaderboard.empty":
    "Personne n'a encore joué cette version de l'album.",
  "album.tab.photos": "Photos",
  "album.tab.leaderboard": "Classement",
  "album.stats.players": "Joueurs",
  "album.stats.averageScore": "Score moyen",
  "album.stats.bestScore": "Meilleur score",
  "album.stats.yourRank": "Votre rang",
  "error.title": "Oups ! Une erreur est survenue.",
  "error.description":
    "Une erreur inattendue s'est produite... Tout est cassé !",
  "error.button": "Retour à l'accueil",
  "error.logoutWarning.title": "Vous avez été déconnecté(e)",
  "error.logoutWarning.description":
    "Une erreur est survenue sur votre session : par sécurité, elle a été expirée et vous avez été déconnecté(e). Veuillez vous reconnecter.",
  "error.logoutWarning.button": "Se reconnecter",

  //////
  "mario.name": "Mario",
  "luigi.name": "Luigi",
  "bowser.name": "Bowser",
  "peach.name": "Peach",
  "daisy.name": "Daisy",
  "green_yoshi.name": "Yoshi",
  "wario.name": "Wario",
  "dk.name": "Donkey Kong",
  "toad.name": "Toad",
  "king_boo.name": "Roi Boo",
  "rosalina.name": "Harmonie",
  "pauline.name": "Pauline",
  "shyguy.name": "Maskass",
  "lakitu.name": "Lakitu",
  "toadette.name": "Toadette",
  "waluigi.name": "Waluigi",
  "baby_mario.name": "Bébé Mario",
  "baby_luigi.name": "Bébé Luigi",
  "baby_peach.name": "Bébé Peach",
  "baby_daisy.name": "Bébé Daisy",
  "baby_rosalina.name": "Bébé Harmonie",
  "bowser_jr.name": "Bowser Jr.",
  "birdo.name": "Birdo",
  "nabbit.name": "Carottin",
  "cataquack.name": "Catacouac",
  "koopa_troopa.name": "Koopa Troopa",
  "piranha_plant.name": "Plante Piranha",
  "hammer_bro.name": "Frère Marto",
  "monty_mole.name": "Topi Taupe",
  "rocky_wrench.name": "Torti Taupe",
  "goomba.name": "Gomba",
  "sidestepper.name": "Zarbipas",
  "cheep_cheep.name": "Cheep Cheep",
  "dry_bones.name": "Skelerex",
  "wiggler.name": "Wiggler",
  "pokey.name": "Pokey",
  "cow.name": "Vache",
  "stingby.name": "Butitine",
  "snowman.name": "Bonhomme de neige",
  "penguin.name": "Pingouin",
  "para_biddybud.name": "Paracoccinelly",
  "spike.name": "Spike",
  "pianta.name": "Pianta",
  "conkdor.name": "Pico Condor",
  "peepa.name": "Paltrak",
  "swoop.name": "Swooper",
  "fish_bone.name": "Ossec",
  "coin_coffer.name": "Crapognon",
  "dolphin.name": "Dauphin",
  "chargin_chuck.name": "Bill Dozer",

  //////
  "gold_50cc_survival.description":
    "Vous avez gagné la coupe d'or du mode Survie en 50cc !",
  "gold_50cc_survival.unlockedItem": "Daisy est débloquée !",
  "daisy.unlockClue": "Obtenez la coupe d'or du mode Survie en 50cc.",

  "gold_100cc_survival.description":
    "Vous avez gagné la coupe d'or du mode Survie en 100cc !",
  "gold_100cc_survival.unlockedItem": "Yoshi est débloqué !",
  "green_yoshi.unlockClue": "Obtenez la coupe d'or du mode Survie en 100cc.",

  "gold_150cc_survival.description":
    "Vous avez gagné la coupe d'or du mode Survie en 150cc !",
  "gold_150cc_survival.unlockedItem": "Wario est débloqué !",
  "wario.unlockClue": "Obtenez la coupe d'or du mode Survie en 150cc.",

  "gold_mirror_survival.description":
    "Vous avez gagné la coupe d'or du mode Survie en Miroir !",
  "gold_mirror_survival.unlockedItem": "Harmonie est débloquée !",
  "rosalina.unlockClue": "Obtenez la coupe d'or du mode Survie en Miroir.",

  "gold_50cc_goal.description":
    "Vous avez gagné la coupe d'or du mode Objectif en 50cc !",
  "gold_50cc_goal.unlockedItem": "Donkey Kong est débloqué !",
  "dk.unlockClue": "Obtenez la coupe d'or du mode Objectif en 50cc.",

  "gold_100cc_goal.description":
    "Vous avez gagné la coupe d'or du mode Objectif en 100cc !",
  "gold_100cc_goal.unlockedItem": "Toad est débloqué !",
  "toad.unlockClue": "Obtenez la coupe d'or du mode Objectif en 100cc.",

  "gold_150cc_goal.description":
    "Vous avez gagné la coupe d'or du mode Objectif en 150cc !",
  "gold_150cc_goal.unlockedItem": "Le Roi Boo est débloqué !",
  "king_boo.unlockClue": "Obtenez la coupe d'or du mode Objectif en 150cc.",

  "gold_mirror_goal.description":
    "Vous avez gagné la coupe d'or du mode Objectif en Miroir !",
  "gold_mirror_goal.unlockedItem": "Pauline est débloquée !",
  "pauline.unlockClue": "Obtenez la coupe d'or du mode Objectif en Miroir.",

  "gold_50cc_chrono.description":
    "Vous avez gagné la coupe d'or du mode Chrono en 50cc !",
  "gold_50cc_chrono.unlockedItem": "Bowser Jr. est débloqué !",
  "bowser_jr.unlockClue": "Obtenez la coupe d'or du mode Chrono en 50cc.",

  "gold_100cc_chrono.description":
    "Vous avez gagné la coupe d'or du mode Chrono en 100cc !",
  "gold_100cc_chrono.unlockedItem": "Bébé Luigi est débloqué !",
  "baby_luigi.unlockClue": "Obtenez la coupe d'or du mode Chrono en 100cc.",

  "gold_150cc_chrono.description":
    "Vous avez gagné la coupe d'or du mode Chrono en 150cc !",
  "gold_150cc_chrono.unlockedItem": "Bébé Peach est débloquée !",
  "baby_peach.unlockClue": "Obtenez la coupe d'or du mode Chrono en 150cc.",

  "gold_mirror_chrono.description":
    "Vous avez gagné la coupe d'or du mode Chrono en Miroir !",
  "gold_mirror_chrono.unlockedItem": "Bébé Mario est débloqué !",
  "baby_mario.unlockClue": "Obtenez la coupe d'or du mode Chrono en Miroir.",

  "5000_points.description": "Vous avez placé une photo pile au bon endroit !",
  "5000_points.unlockedItem": "Maskass est débloqué !",
  "shyguy.unlockClue": "Placez une photo pile au bon endroit.",

  "4000_three_in_a_row.description":
    "Vous avez fait au moins 4000 points trois fois de suite !",
  "4000_three_in_a_row.unlockedItem": "Lakitu est débloqué !",
  "lakitu.unlockClue": "Faites au moins 4000 points trois fois de suite.",

  "photo_validated.description": "Une de vos photos a été validée !",
  "photo_validated.unlockedItem": "Toadette est débloquée !",
  "toadette.unlockClue": "Ayez une photo publiée dans le jeu.",

  "break_everything.description": "Vous avez cassé le jeu !",
  "break_everything.unlockedItem": "Waluigi est débloqué !",
  "waluigi.unlockClue":
    "Cassez le jeu en accédant à quelque chose d'inhabituel.",
};

export default fr;
