# DevelopeX Running native wrapper

The Capacitor shell packages the existing static site and uses the background-geolocation plugin for screen-locked tracking. The website remains the source of truth; `npm run build:web` copies its current assets into `mobile/www` and adds the native GPS bridge only to the packaged copy of `running.html`.

## Build

```sh
npm install
npm run sync:android
npm run sync:ios
```

Then open the platform project with `npx cap open android` or `npx cap open ios`. After changing the website or native dependencies, repeat the corresponding sync command. Android builds require Android Studio and the Android SDK. iOS builds require macOS with Xcode.

The background-location plugin requires Android 8.0/API 26 or newer and iOS 16 or newer. It requests location permission when a run starts and displays an ongoing Android notification while tracking. The generated iOS `Info.plist` already contains the required location usage descriptions and background location mode. Keep Android `useLegacyBridge` enabled.

Test on physical devices: start outdoors, lock the screen for several minutes, then unlock and confirm that the elapsed time and route continued. Pause or stop the run before leaving the app. Operating-system restrictions, denied permissions, force-quitting the app, or battery-management settings can still stop background tracking; a browser/PWA alone cannot guarantee it.
