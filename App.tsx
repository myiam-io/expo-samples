// App.tsx
import { MyiamProvider } from "@myiam.io/expo-sdk"

import Root from "./src/Root"

export default function App() {
  return (
    <MyiamProvider
      config={{
        serviceUid: process.env.EXPO_PUBLIC_MYIAM_SERVICE_UID!,
        oauth2ClientId: process.env.EXPO_PUBLIC_MYIAM_CLIENT_ID!,
        apiKey: process.env.EXPO_PUBLIC_MYIAM_API_KEY!,
        scheme: "myiamsample",
        path: "oauth2callback",
        debug: __DEV__,
      }}
    >
      <Root />
    </MyiamProvider>
  )
}
