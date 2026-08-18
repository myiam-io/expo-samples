# MyIAM Expo Sample

[MyIAM](https://myiam.io) is a cloud-based identity and access management service. It provides authentication features such as login, signup, and token management for your applications.

This is a sample Expo (React Native) app that demonstrates how to integrate MyIAM into an Expo project, built by following the [Expo Quickstart](https://myiam.io/docs/quickstart/expo) guide.

## Features

- Login / Signup (OAuth2 PKCE via the system browser)
- Session restore and automatic token refresh
- Dashboard (user info, tokens, manual refresh)
- Profile edit
- Logout

## Getting Started

> **A development build is required.** MyIAM authentication does not work in Expo Go — Expo Go cannot own the app's custom URL scheme, so the OAuth redirect never reaches this app. See the [Expo Guide](https://myiam.io/docs/guide/expo) for details.

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

```bash
EXPO_PUBLIC_MYIAM_SERVICE_UID=YOUR_SERVICE_UID
EXPO_PUBLIC_MYIAM_CLIENT_ID=YOUR_OAUTH2_CLIENT_ID
EXPO_PUBLIC_MYIAM_API_KEY=YOUR_API_KEY
```

3. Register the redirect URI in the MyIAM console:

```
myiamsample://oauth2callback
```

Console > Service Settings > OAuth2 Client > Redirect URI.

4. Build and run on a device or simulator (first run takes a few minutes):

```bash
npx expo run:ios       # or: npx expo run:android
```

5. For subsequent runs, the dev server alone is enough:

```bash
npx expo start
```

> Re-run `npx expo run:ios` only when you change `scheme` / `bundleIdentifier` / `package` in `app.json`, or add a new native module.

## Project Structure

```
.
├── App.tsx              # MyiamProvider setup
├── src/
│   ├── Root.tsx         # Routes on auth status
│   ├── SignIn.tsx       # Login / signup
│   └── Dashboard.tsx    # User info, tokens, refresh, logout
├── app.json             # scheme (deep link), bundleIdentifier, package
└── .env.example
```

The `ios/` and `android/` directories are generated from `app.json` by `npx expo run:*` and are not committed.

## Documentation

- [Expo Quickstart](https://myiam.io/docs/quickstart/expo)
- [Expo Guide](https://myiam.io/docs/guide/expo)

## License

[MIT](./LICENSE)
