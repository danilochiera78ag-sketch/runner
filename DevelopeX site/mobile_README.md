# DevelopeX Running native app

The site remains the web/PWA version. The Capacitor wrapper packages the same
pages and enables the existing background-geolocation bridge for native apps.
A browser/PWA cannot guarantee GPS tracking while the screen is locked.

## First-time setup

From this directory:

```sh
npm install
npm run add:android
npm run sync:android
```

Open the Android project with Android Studio, configure a signing key, build,
and install the app on a physical device. Android Studio and the Android SDK
are required. Android permissions and the ongoing tracking notification must
be reviewed in the generated app before release. Merge the channel strings from
`mobile/native-templates/android-strings.xml` into the generated
`android/app/src/main/res/values/strings.xml`; do not overwrite strings added
by Capacitor or its plugins.

iOS projects can only be generated and built on macOS with Xcode:

```sh
npm run add:ios
npm run sync:ios
npx cap open ios
```

Add the location usage descriptions and the `location` background mode from
`mobile/native-templates/Info.plist` to the generated `ios/App/App/Info.plist`
before building. Review the app's signing, privacy disclosures, and location
authorization flow in Xcode.

## After web changes

Run `npm run sync:android` or `npm run sync:ios` after changing the website or
native bridge. The build copies the current site to `mobile/www` and bundles
`js/mobile_native-gps-entry.js` for the native app. Generated native projects
and build output are intentionally ignored by Git.

## GPS validation

Test outdoors on physical Android and iOS devices. Start a run, lock the screen
for several minutes, then unlock and verify elapsed time, GPS points and
distance. Also test denied permissions, pause/resume, app backgrounding,
low-power mode, and recovery after closing/reopening the app. Do not consider
screen-locked GPS complete until those device tests pass. Force-quitting and
operating-system battery policies can still stop background tracking.
