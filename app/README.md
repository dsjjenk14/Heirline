# ELARION app (App Store and Google Play)

This folder wraps the ELARION web game (`../elarion`) as a real phone app with Capacitor.
The Android and iOS projects, app icons and splash screens are already generated.

## Every time the game changes

```
cd app
npm install        # first time only
npm run sync       # copies ../elarion and ../acct.js into the app projects
```

## Android (Google Play)

1. Install Android Studio (Windows, Mac or Linux).
2. `npm run android` opens the project. Press Run to test on a phone or emulator.
3. Build > Generate Signed App Bundle, make a new upload key, and keep that key file safe forever.
4. Google Play Console account: $25 one time. Upload the `.aab` file.

## iPhone (App Store)

1. You need a Mac with Xcode.
2. `npm run ios` opens the project in Xcode. Pick your Apple team under Signing and Capabilities.
3. Apple Developer Program: $99 a year. Product > Archive, then upload to App Store Connect.

## Notes

- App ID: `com.heirlinegame.elarion` (in `capacitor.config.json`). Changing it later means a brand new store listing, so decide before the first upload.
- Saves sync to the HEIRLINE account (Supabase) inside the app too.
- Apple rejects apps that are "just a website." ELARION runs fully offline from files inside the app, which is what Apple wants, so keep it that way. Don't point the app at the live website.
- Before submitting you need a privacy policy link (heirline-game.com has one), an age rating (the crime is mild and story-based, likely 12+), and screenshots at phone sizes.
