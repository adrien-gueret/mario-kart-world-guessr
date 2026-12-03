import Anchor from "@/components/Anchor";
import type { GameMode, Difficulty } from "@/types/game";
import type { Version } from "@/versions/types";
import type { Texts } from "../types";

const en: Texts = {
  "buy-me-coffee": "Buy me a coffee",
  "photo.subtitle": "Where was this photo taken?",
  "clickMap.subtitle": "Click on the map to guess!",
  "guess.label": "Guess",
  "next.label": "Next",
  "close.label": "Close",
  "more.label": "More",
  "distance.label": "Distance: ",
  "score.label": "Score: ",
  "score.value": (score: number) => `+${score}`,
  "mode.select": "Select a game mode",
  "mode.goal.label": "Goal: 50,000",
  "mode.goal.description": "In how many photos will you reach 50,000 points?",
  "mode.chrono.label": "Chrono",
  "mode.chrono.description":
    "Score as many points as possible within a time limit!",
  "mode.survival.label": "Survival",
  "mode.survival.description":
    "Keep playing as long as you score enough points!",
  "mode.daily.label": "Daily Photos",
  "mode.daily.description":
    "Every day, a new selection of five photos: get a better score than your friends!",
  "mode.album.label": "Album Photos",
  "mode.album.description":
    "Play with the photos of an album created by a player.",
  "choose.difficulty": "Choose difficulty",
  "difficulty.label": "Difficulty: ",
  "difficulty.50cc.title": "50cc",
  "difficulty.100cc.title": "100cc",
  "difficulty.150cc.title": "150cc",
  "difficulty.mirror.title": "Mirror",
  "difficulty.mirror.locked": (
    <ul>
      <li>
        Get <strong>any</strong> cup in <strong>150cc</strong> to unlock mirror
        mode!
      </li>
    </ul>
  ),
  "difficulty.survival.50cc": (
    <ul>
      <li>
        Game continues as long as you score <b>3000 points</b>
      </li>
      <li>
        The <b>easiest</b> photos
      </li>
      <li>The most lenient scoring system</li>
      <li>Option to display tracks on the map</li>
    </ul>
  ),
  "difficulty.survival.100cc": (
    <ul>
      <li>
        Game continues as long as you score <b>3250 points</b>
      </li>
      <li>
        Most photos, <b>except</b> the most difficult ones
      </li>
      <li>Moderate tolerance in score calculation</li>
      <li>Option to display tracks on the map</li>
    </ul>
  ),
  "difficulty.survival.150cc": (
    <ul>
      <li>
        Game continues as long as you score <b>3500 points</b>
      </li>
      <li>
        <b>ALL</b> photos, including the most difficult ones
      </li>
      <li>The strictest scoring system</li>
      <li>Cannot display tracks on the map</li>
    </ul>
  ),
  "difficulty.survival.mirror": (
    <ul>
      <li>Same as 150cc but...</li>
      <li>
        <b>Photos and map are mirrored!</b>
      </li>
    </ul>
  ),
  "difficulty.survival.short": (minimumScore: number) => (
    <>
      Game continues as long as you score <b>{minimumScore} points</b>.
      <br />
      {minimumScore < 4500 ? (
        <>This threshold increases every eight photos played (up to 4500).</>
      ) : (
        <>
          This threshold will no longer increase — keep surviving for as long as
          you can!
        </>
      )}
    </>
  ),
  "difficulty.goal.50cc": (
    <ul>
      <li>
        The <b>easiest</b> photos
      </li>
      <li>The most lenient scoring system</li>
      <li>Option to display tracks on the map</li>
    </ul>
  ),
  "difficulty.goal.100cc": (
    <ul>
      <li>
        Most photos, <b>except</b> the most difficult ones
      </li>
      <li>Moderate tolerance in score calculation</li>
      <li>Option to display tracks on the map</li>
    </ul>
  ),
  "difficulty.goal.150cc": (
    <ul>
      <li>
        <b>ALL</b> photos, including the most difficult ones
      </li>
      <li>The strictest scoring system</li>
      <li>Tracks not displayed on the map</li>
    </ul>
  ),
  "difficulty.goal.mirror": (
    <ul>
      <li>Same as 150cc but...</li>
      <li>
        <b>Photos and map are mirrored!</b>
      </li>
    </ul>
  ),
  "difficulty.chrono.50cc": (
    <ul>
      <li>
        Score the most points in <b>50 seconds</b>
      </li>
      <li>
        The <b>easiest</b> photos
      </li>
      <li>The most lenient scoring system</li>
      <li>Option to display tracks on the map</li>
    </ul>
  ),
  "difficulty.chrono.100cc": (
    <ul>
      <li>
        Score the most points in <b>40 seconds</b>
      </li>
      <li>
        Most photos, <b>except</b> the most difficult ones
      </li>
      <li>Moderate tolerance in score calculation</li>
      <li>Option to display tracks on the map</li>
    </ul>
  ),
  "difficulty.chrono.150cc": (
    <ul>
      <li>
        Score the most points in <b>30 seconds</b>
      </li>
      <li>
        <b>ALL</b> photos, including the most difficult ones
      </li>
      <li>The strictest scoring system</li>
      <li>Tracks not displayed on the map</li>
    </ul>
  ),
  "difficulty.chrono.mirror": (
    <ul>
      <li>Same as 150cc but...</li>
      <li>
        <b>Photos and map are mirrored!</b>
      </li>
    </ul>
  ),
  "difficulty.chrono.50cc.short": (
    <>
      Score the most points in <b>50 seconds</b>!
    </>
  ),
  "difficulty.chrono.100cc.short": (
    <>
      Score the most points in <b>40 seconds</b>!
    </>
  ),
  "difficulty.chrono.150cc.short": (
    <>
      Score the most points in <b>30 seconds</b>!
    </>
  ),
  "difficulty.goal.50cc.short": (
    <>
      The <b>easiest</b> photos and the most lenient scoring system.
    </>
  ),
  "difficulty.goal.100cc.short": (
    <>
      Most photos <b>except</b> the most difficult ones and a moderate tolerance
      in score calculation.
    </>
  ),
  "difficulty.goal.150cc.short": (
    <>
      <b>ALL</b> photos, including the most difficult ones! And a light
      tolerance in score calculation.
    </>
  ),
  "difficulty.goal.mirror.short": (
    <>
      <b>ALL</b> photos, including the most difficult ones! And a light
      tolerance in score calculation.
    </>
  ),
  "difficulty.chrono.mirror.short": (
    <>
      Score the most points in <b>30 seconds</b>!
    </>
  ),
  "survival.harderGame.title": "Increased difficulty!",
  "survival.harderGame.description": (minimumScore: number) => (
    <p>
      You're doing well!
      <br />
      Let's increase the difficulty a bit! <br />
      <b>
        From now on, the game continues as long as you score {minimumScore}{" "}
        points
      </b>
      !
    </p>
  ),
  "survival.harderGame.okButton": "OK",
  "rules.title": "Game Rules",
  "rules.description":
    "Click on the map to guess where the photo was taken. The closer you are, the more points you score, up to 5000 per photo!",
  "rules.mode.survival.title": "Survival Mode",
  "rules.mode.survival.description":
    "Keep playing as long as you score enough points each round. How many photos can you guess?",
  "rules.mode.goal.title": "Goal 50,000 Mode",
  "rules.mode.goal.description":
    "Guess photos until you reach 50,000 points. How many photos will it take?",
  "rules.mode.daily.title": "Daily Photos Mode",
  "rules.mode.daily.description":
    "Get the best possible score on five daily photos!",
  "rules.mode.album.title": "Album Mode",
  "rules.mode.album.description":
    "Get the best possible score on this album's photos!",
  "rules.mode.chrono.title": "Chrono Mode",
  "rules.mode.chrono.description":
    "Score as many points as possible within a time limit!",
  "leaderboard.tab.bots": "Mario & Co (bots)",
  "leaderboard.tab.allPlayers": "All Players",
  "leaderboard.congrats": "Congratulations!",
  "leaderboard.tooBad": "Too bad...",
  "leaderboard.needs.login": "To display your name in the leaderboard, log in!",
  "endGame.title": "Game over!",
  "endGame.title.leaderboard": "Leaderboard",
  "endGame.titleScreen.label": "Home",
  "endGame.replay.label": "Play again",
  "endGame.survival.description": (
    lastGuess: number,
    photoCount: number,
    totalScore: number,
  ) => (
    <>
      <p>
        With a score of <b>{lastGuess}</b>, your guess is too far...
      </p>
      <p>
        Your game ends after <b>{photoCount}</b> photo
        {photoCount > 1 ? "s" : ""}, for a total score of <b>{totalScore}</b>!
        Can you do better?
      </p>
    </>
  ),
  "endGame.goal.description": (photoCount: number) => (
    <>
      <p>You have reached the 50,000 points goal!</p>
      <p>
        You won at photo #<b>{photoCount}</b>! Can you do better?
      </p>
    </>
  ),
  "endGame.chrono.description": (score: number) => (
    <>
      <p>Time's up!</p>
      <p>
        You scored <b>{score}</b> points! Can you do better?
      </p>
    </>
  ),
  "endGame.daily.description":
    "You have finished locating all 5 photos of the day!",
  "endGame.daily.next": "Next daily photos in: ",
  "endGame.album.description":
    "You have finished locating all the photos of this album!",
  "endGame.album.modified":
    "The album was modified during your game, so it was stopped and your score was not saved. You can replay the new version.",
  "endGame.next-button.label": "Next",
  "endGame.see-leaderboards": "See whole leaderboard",
  "share.daily.title": "Mario Kart World Guessr - Daily Photos",
  "share.album.description.myself": `Check out this "Mario Kart World" photo album I created via "Mario Kart World Guessr".`,
  "share.album.description.other": (authorName: string) =>
    `Check out this "Mario Kart World" photo album created by ${authorName} via "Mario Kart World Guessr".`,
  "share.copy.button.label": "Copy",
  "share.copy.success": "Copied to clipboard",
  "share.share.button.label": "Share",
  "credits.by": "A game by ",
  "credits.followOn": (platform: string) => `Follow on ${platform}`,
  "global.see": "See",
  "global.edit": "Edit",
  "global.apply": "Apply",
  "global.alpha": "Opacity",
  "global.none": "None",
  "game.globalScore": "Score: ",
  "game.globalScore.photoIndex": "Photo #",
  "game.globalScore.showOtherPlayers":
    "Show the median location of all players",
  "game.chrono.timer": "Time: ",
  "home.button": "Home",
  "upload.title": "Submit a photo",
  "upload.description": "Send a photo to enrich the game!",
  "upload.step1.title": "1. Select your photo",
  "upload.step1.info1": (
    <>
      It must come from the <b>Nintendo Switch 2</b> sharing system.
    </>
  ),
  "upload.step1.info2":
    "Note that your photo will go through a validation step before being visible in the game.",
  "upload.step2.title": "2. Where did you take this photo?",
  "upload.step2.info":
    "Click on the map to indicate the location of your photo. Be as precise as possible!",
  "upload.step2.help.label": "Show tracks",
  "upload.step3.title": "3. Confirm your submission",
  "upload.step3.info":
    "By sending your photo, you agree that it will be used in the game.",
  "upload.form.submit.label": "Send",
  "upload.loading.title": "Sending...",
  "upload.loading.info": "Please wait while your photo is being sent.",
  "upload.error": "An error occurred...",
  "upload.error.missingFields": "Please fill in all the information.",
  "upload.error.invalidPhoto": (
    <>
      Only photos from the <b>Nintendo Switch 2</b> sharing system are accepted.
    </>
  ),
  "upload.error.serverError":
    "An error occurred while sending your photo. Please try again later.",
  "upload.success.title": "Photo sent!",
  "upload.success.info":
    "It will be visible after validation. Thank you for your contribution!",
  "uploader.preview.remove": "Remove photo",
  "uploader.explanation":
    "Click on the cloud or drag and drop a photo to upload it.",
  "need.help": "Need help?",
  "photos.title": "All photos",
  "photos.description": (
    <>
      Discover all the photos of <b>Mario Kart World Guessr</b>!
    </>
  ),
  "photos.showMap": "Show map",
  "photos.filter.by_characters": "Filter by characters appearing in photos",
  "photos.filter.more_characters": "Show more characters",
  "photos.filter.less_characters": "Show less characters",
  "photos.filter.clear_characters": "Clear character filters",
  "all-photos.title": "Photo gallery",
  "all-photos.description": (
    <>
      Browse every photo of <b>Mario Kart World Guessr</b>!
    </>
  ),
  "all-photos.empty":
    "No photo matches the selected characters. Try removing some filters!",
  "all-photos.load_more": "Show more photos",
  "all-photos.loading": "Loading…",
  "all-photos.photo_count": (count) =>
    `${count.toLocaleString("en-US")} ${count <= 1 ? "photo" : "photos"}`,
  "all-photos.details.title": "Photo details",
  "all-photos.details.characters": "Characters in this photo",
  "all-photos.details.no_characters": "No character identified yet.",
  "photo.details.title": "Players' guesses",
  "photo.by": "Photo by",
  "album.by": "An album by",
  "login.screen.title": "Log in",
  "login.screen.description": (
    <>
      Choose the service you prefer to log in to <b>Mario Kart World Guessr</b>.
    </>
  ),
  "login.discord.label": "Log in with Discord",
  "login.google.label": "Sign in with Google",
  "logout.label": "Log out",
  "new-version.title": (version: Version) => `New version: ${version}`,
  "privacy-policies.title": "Privacy Policy",
  "terms-services.title": "Terms of Service",
  "see-release-notes.label": "See all release notes",
  "release-notes.title": "Release notes",
  "form.submit": "Submit",
  "form.confirm": "Confirm",
  "form.cancel": "Cancel",
  "account.title": "My account",
  "account.username.label": "Username",
  "account.username.helper":
    "Your can change your username. It's displayed to other players in leaderboards.",
  "account.locale.label": "Language",
  "account.locale.helper": "Language used for displaying game texts.",
  "account.distanceUnit.label": "Distance Unit",
  "account.distanceUnit.km": "Kilometers",
  "account.distanceUnit.miles": "Miles",
  "account.distanceUnit.helper":
    "Unit used for displaying distances on the map.",
  "account.withSafeArea.label": "Safe area",
  "account.withSafeArea.helper": `This option adds a non-clickable area around the "Guess" button, helping to avoid miss-clicks.`,
  "account.save.success": "Changes saved successfully",
  "play.label": "Play",
  "account.marioCharacter.label": "Select your favorite character",
  "account.marioCharacter.helper":
    "It will appear in the pins you place on the map and next to your username in leaderboards.",
  "account.tab.preferences": "Preferences",
  "account.tab.notifications": "Notifications",
  "account.tab.photos": "My photos",
  "account.tab.albums": "My albums",
  "gallery.tab.photos": "All photos",
  "gallery.tab.albums": "Community albums",
  "gallery.community-albums.description":
    "Discover the albums published by the community!",
  "gallery.community-albums.empty":
    "No album has been published by the community yet.",
  "giveUp.label": "Give up",
  "giveUp.title": "Give up the game?",
  "giveUp.description":
    "Are you sure you want to give up the current game? Your score will not be recorded in the leaderboard.",
  "giveUp.confirm.cancel": "No, continue the game",
  "giveUp.confirm.accept": "Yes, stop",
  "home.menu.play.title": "Play",
  "home.menu.account.title": "My Account",
  "home.menu.leaderboards.title": "Leaderboards",
  "home.menu.upload.title": "Upload a photo",
  "home.menu.gallery.title": "Photo Gallery",
  "leaderboards.description":
    "Check out the player leaderboards for all modes and difficulties! Will you make it to the top?",
  "leaderboards.mode": "Select a game mode",
  "leaderboards.difficulty": "Select a difficulty",
  "leaderboards.calendar": "Select a date",
  "leaderboards.hide-anonymous": "Hide anonymous players",
  "leaderboards.no_data": "No data yet for this selection.",
  "leaderboards.not-logged-in": (
    <>
      You are not logged in. <a href="./login">Log in</a> to see your score in
      the leaderboard.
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
      With your score of{" "}
      {gameMode === "chrono" ? (
        <>
          <b>{score}</b> point{score > 1 ? "s" : ""}
        </>
      ) : (
        <>
          <b>{photoCount}</b> photo{photoCount > 1 ? "s" : ""}
        </>
      )}
      , you are in{" "}
      {rank === 1 ? (
        <>
          <b>first</b> place
        </>
      ) : (
        <>
          <Anchor href={`#leaderboard-row-${rank}`}>#{rank}</Anchor> place
        </>
      )}{" "}
      in the <i>{en[`mode.${gameMode}.label`]}</i> mode at{" "}
      <b>{en[`difficulty.${gameDifficulty}.title`]}!</b>
    </>
  ),
  "leaderboards.daily.currentUserScore": (
    date: Date,
    score: number,
    rank: number,
  ) => (
    <>
      With your score of <b>{score}</b> point{score > 1 ? "s" : ""}, you are in{" "}
      {rank === 1 ? (
        <>
          <b>first</b> place
        </>
      ) : (
        <>
          <Anchor href={`#leaderboard-row-${rank}`}>#{rank}</Anchor> place
        </>
      )}{" "}
      in the <i>Daily Photos mode</i> on{" "}
      <b>
        {new Intl.DateTimeFormat("en-UK", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(date)}
      </b>
      !
    </>
  ),
  "leaderboards.not-played-yet": (
    gameMode: GameMode,
    gameDifficulty: Difficulty,
  ) => (
    <>
      You haven't played the <i>{en[`mode.${gameMode}.label`]}</i> mode at{" "}
      <b>{en[`difficulty.${gameDifficulty}.title`]}</b> yet.
    </>
  ),
  "leaderboards.daily.not-played-yet": (date: Date) => (
    <>
      You haven't played the <i>Daily Photos</i> mode on{" "}
      <b>
        {new Intl.DateTimeFormat("en-UK", {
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
      You are in the <b>top {percentile}%</b> of players!
    </>
  ),
  "notifications.none":
    "No notifications. You'll be notified here when photos you submitted are validated.",
  "notifications.title": "Notifications",
  "notifications.photo_validated.title": "Your photo has been approved!",
  "notifications.photo_validated.description":
    "Your photo has been approved and will be available to all players in a few minutes. Congratulations, and thank you for your contribution!",
  "notifications.photo_refused.title": "Your photo has been rejected.",
  "notifications.photo_refused.description": (reason: string) => (
    <>
      Unfortunately, your photo has been rejected.
      <br />
      {reason && (
        <>
          Here is the reason for this rejection:
          <br />
          <q>{reason}</q>
        </>
      )}
      <br />
      Please feel free to submit another photo!
    </>
  ),
  "notifications.deleting": "Deleting...",
  "notification.delete": "Delete notification",
  "notifications.clear_all": "Clear all notifications",
  "photo.difficulty.easy": "Easy",
  "photo.difficulty.medium": "Medium",
  "photo.difficulty.hard": "Hard",
  "photo.difficulty.waiting": "Unknown",
  "photo.difficulty.all": "All",
  "photo.difficulty.waiting.tooltip":
    "A photo's difficulty is determined after it has been seen by at least 5 players.",
  "photo.validation.pending": "Pending validation",
  "photo.editCharacters.title": <>Who can we see in this photo&nbsp;?</>,
  "photo.editCharacters.success":
    "The characters in the photo have been updated.",
  "account.photos.description":
    "Here are the photos you have submitted and how players performed on them!",
  "account.photos.filter": "Filter your photos by difficulty",
  "account.photos.stats.suggestions": (count, activeFilter) => {
    let segment: string = "";

    switch (activeFilter) {
      case "easy":
        segment = "your easy photos";
        break;
      case "medium":
        segment = "your medium photos";
        break;
      case "hard":
        segment = "your hard photos";
        break;
      case "all":
        segment = "all your photos";
        break;
      default:
        segment = "your photos";
        break;
    }

    return (
      <>
        In total, {segment} have been viewed <b>{count}</b> times!
      </>
    );
  },
  "all-photos.stats.suggestions": (count, activeFilter) => {
    let segment: string = "";

    switch (activeFilter) {
      case "easy":
        segment = "all easy photos";
        break;
      case "medium":
        segment = "all medium photos";
        break;
      case "hard":
        segment = "all hard photos";
        break;
      case "all":
        segment = "all photos";
        break;
      default:
        segment = "all photos";
        break;
    }

    return (
      <>
        In total, {segment} have been viewed <b>{count}</b> times!
      </>
    );
  },
  "account.your_photos.title": "Your photos",
  "account.albums.description":
    "Create albums with your photos and share them!",
  "account.albums.create.title": "Create a new album",
  "account.albums.create.name": "Album name",
  "account.albums.create.defaultName": "My album",
  "account.albums.create.success": "Album created successfully.",
  "album.edit.name.success": "Album name updated successfully.",
  "album.edit.photos.success": "Album photos updated successfully.",
  "album.edit.leaderboardReset.title": "A leaderboard already exists",
  "album.edit.leaderboardReset.warning":
    "This album already has a leaderboard. Adding or removing photos will hide it and start a new leaderboard for this new selection. The previous leaderboard is not deleted: it will reappear if you restore the exact same photos. Reordering photos doesn't affect the leaderboard.",
  "album.edit.photo.processing": "Processing...",
  "album.edit.back": "Back to my albums",
  "album.edit.this": "Edit this album",
  "album.edit.publish": "Publish",
  "album.edit.unpublish": "Unpublish",
  "album.edit.publish.success": "Album published successfully.",
  "album.edit.unpublish.success": "Album unpublished successfully.",
  "album.edit.background.pattern": "Pattern",
  "album.edit.background.color": "Color",
  "album.edit.background.preview": "Preview",
  "album.edit.background.success": "Album background updated.",
  "album.status.published":
    "This album is published and visible to everyone — share its link!",
  "album.status.unpublished": "This album is private and visible only to you.",
  "account.albums.delete.title": "Delete album",
  "account.albums.delete.warning": (
    <>
      Are you sure you want to delete this album?
      <br />
      The photos it contains will <b>not</b> be deleted, but the album itself
      cannot be recovered.
    </>
  ),
  "account.albums.delete.success": "Album deleted successfully.",
  "account.albums.background.title": "Change album background",
  "account.albums.background.color": "Background color",
  "account.albums.photo.select.title": "Select a photo",
  "account.albums.photo.select.description":
    "Only your validated photos can be added to an album.",
  "account.albums.photo.select.none":
    "You don't have any validated photos yet, so you can't fill this album...",
  "account.albums.no_photos":
    "You don't have any validated photos yet, so you can't create an album.",
  "account.albums.delete.photo": "Delete this photo from the album",
  "account.albums.move.photo": "Move this photo in the album",
  "album.create.myOwn": "Create my own album",
  "album.play.button": "Play with this album's photos",
  "album.play.seeScore": "See my score",
  "album.play.backToAlbum": "Back to album",
  "album.leaderboard.title": "Album leaderboard",
  "album.leaderboard.empty": "No one has played this version of the album yet.",
  "album.tab.photos": "Photos",
  "album.tab.leaderboard": "Leaderboard",
  "album.stats.players": "Players",
  "album.stats.averageScore": "Average score",
  "album.stats.bestScore": "Best score",
  "album.stats.yourRank": "Your rank",
  "error.title": "Oops! Something went wrong.",
  "error.description": "An unexpected error occurred... Everything is broken!",
  "error.button": "Back to home",
  "error.logoutWarning.title": "You have been logged out",
  "error.logoutWarning.description":
    "An error occurred with your session: for security reasons, it has been expired and you have been logged out. Please log in again.",
  "error.logoutWarning.button": "Log in",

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
  "king_boo.name": "King Boo",
  "rosalina.name": "Rosalina",
  "pauline.name": "Pauline",
  "shyguy.name": "Shy Guy",
  "lakitu.name": "Lakitu",
  "toadette.name": "Toadette",
  "waluigi.name": "Waluigi",
  "baby_mario.name": "Baby Mario",
  "baby_luigi.name": "Baby Luigi",
  "baby_peach.name": "Baby Peach",
  "baby_daisy.name": "Baby Daisy",
  "baby_rosalina.name": "Baby Rosalina",
  "bowser_jr.name": "Bowser Jr.",
  "birdo.name": "Birdo",
  "nabbit.name": "Nabbit",
  "cataquack.name": "Cataquack",
  "koopa_troopa.name": "Koopa Troopa",
  "piranha_plant.name": "Piranha Plant",
  "hammer_bro.name": "Hammer Bro",
  "monty_mole.name": "Monty Mole",
  "rocky_wrench.name": "Rocky Wrench",
  "goomba.name": "Goomba",
  "sidestepper.name": "Sidestepper",
  "cheep_cheep.name": "Cheep Cheep",
  "dry_bones.name": "Dry Bones",
  "wiggler.name": "Wiggler",
  "pokey.name": "Pokey",
  "cow.name": "Cow",
  "stingby.name": "Stingby",
  "snowman.name": "Snowman",
  "penguin.name": "Penguin",
  "para_biddybud.name": "Para-Biddybud",
  "spike.name": "Spike",
  "pianta.name": "Pianta",
  "conkdor.name": "Conkdor",
  "peepa.name": "Peepa",
  "swoop.name": "Swoop",
  "fish_bone.name": "Fish Bone",
  "coin_coffer.name": "Coin Coffer",
  "dolphin.name": "Dolphin",
  "chargin_chuck.name": "Chargin' Chuck",

  //////
  "gold_50cc_survival.description":
    "You won the Gold Cup in Survival mode at 50cc!",
  "gold_50cc_survival.unlockedItem": "Daisy is unlocked!",
  "daisy.unlockClue": "Obtain the Gold Cup in Survival mode at 50cc.",

  "gold_100cc_survival.description":
    "You won the Gold Cup in Survival mode at 100cc!",
  "gold_100cc_survival.unlockedItem": "Yoshi is unlocked!",
  "green_yoshi.unlockClue": "Obtain the Gold Cup in Survival mode at 100cc.",

  "gold_150cc_survival.description":
    "You won the Gold Cup in Survival mode at 150cc!",
  "gold_150cc_survival.unlockedItem": "Wario is unlocked!",
  "wario.unlockClue": "Obtain the Gold Cup in Survival mode at 150cc.",

  "gold_mirror_survival.description":
    "You won the Gold Cup in Mirror Survival mode!",
  "gold_mirror_survival.unlockedItem": "Rosalina is unlocked!",
  "rosalina.unlockClue": "Obtain the Gold Cup in Mirror Survival mode.",

  "gold_50cc_goal.description": "You won the Gold Cup in Goal mode at 50cc!",
  "gold_50cc_goal.unlockedItem": "Donkey Kong is unlocked!",
  "dk.unlockClue": "Obtain the Gold Cup in Goal mode at 50cc.",

  "gold_100cc_goal.description": "You won the Gold Cup in Goal mode at 100cc!",
  "gold_100cc_goal.unlockedItem": "Toad is unlocked!",
  "toad.unlockClue": "Obtain the Gold Cup in Goal mode at 100cc.",

  "gold_150cc_goal.description": "You won the Gold Cup in Goal mode at 150cc!",
  "gold_150cc_goal.unlockedItem": "King Boo is unlocked!",
  "king_boo.unlockClue": "Obtain the Gold Cup in Goal mode at 150cc.",

  "gold_mirror_goal.description": "You won the Gold Cup in Mirror Goal mode!",
  "gold_mirror_goal.unlockedItem": "Pauline is unlocked!",
  "pauline.unlockClue": "Obtain the Gold Cup in Mirror Goal mode.",

  "gold_50cc_chrono.description":
    "You won the Gold Cup in Chrono mode at 50cc!",
  "gold_50cc_chrono.unlockedItem": "Bowser Jr. is unlocked!",
  "bowser_jr.unlockClue": "Obtain the Gold Cup in Chrono mode at 50cc.",

  "gold_100cc_chrono.description":
    "You won the Gold Cup in Chrono mode at 100cc!",
  "gold_100cc_chrono.unlockedItem": "Baby Luigi is unlocked!",
  "baby_luigi.unlockClue": "Obtain the Gold Cup in Chrono mode at 100cc.",

  "gold_150cc_chrono.description":
    "You won the Gold Cup in Chrono mode at 150cc!",
  "gold_150cc_chrono.unlockedItem": "Baby Peach is unlocked!",
  "baby_peach.unlockClue": "Obtain the Gold Cup in Chrono mode at 150cc.",

  "gold_mirror_chrono.description":
    "You won the Gold Cup in Chrono mode in Mirror!",
  "gold_mirror_chrono.unlockedItem": "Baby Mario is unlocked!",
  "baby_mario.unlockClue": "Obtain the Gold Cup in Chrono mode in Mirror.",

  "5000_points.description":
    "You placed a photo exactly at the right location!",
  "5000_points.unlockedItem": "Shy Guy is unlocked!",
  "shyguy.unlockClue": "Place a photo exactly at the right location.",

  "4000_three_in_a_row.description":
    "You scored at least 4000 points three times in a row!",
  "4000_three_in_a_row.unlockedItem": "Lakitu is unlocked!",
  "lakitu.unlockClue": "Score at least 4000 points three times in a row.",

  "photo_validated.description":
    "One of your submitted photos has been validated!",
  "photo_validated.unlockedItem": "Toadette is unlocked!",
  "toadette.unlockClue": "Have one of your submitted photos validated.",

  "break_everything.description": "You have broken the game!",
  "break_everything.unlockedItem": "Waluigi is unlocked!",
  "waluigi.unlockClue": "Break the game by accessing something unusual.",
};

export default en;
