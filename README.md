# TimeBridge

A minimal, offline-capable date and time converter covering 120+ major cities. It uses IANA time zones and the device's current timezone database, so daylight-saving changes and half-hour offsets are handled automatically.

## Try it locally

Run a local web server in this folder, for example `npx serve .`, and open the displayed address. It can be installed from a compatible browser as a standalone app.

## Installable builds

The project includes Capacitor for Android, Electron for Windows, and an automated GitHub Actions workflow. Every push to `main` produces downloadable build artifacts:

- `TimeBridge-Android-APK` containing the debug APK
- `TimeBridge-Windows-EXE` containing the Windows installer

Run `npm install` once after cloning. Local commands are `npm run build:android` (Android SDK required) and `npm run build:windows` (Windows recommended).

## Main features

- Search by city or country
- Convert any selected local date and time
- Swap origin and destination
- Use the current time
- Automatic daylight-saving and fractional-offset handling
- Light and dark themes
- Offline operation after first load
