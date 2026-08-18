// src/Root.tsx
import { useMyiam } from "@myiam.io/expo-sdk"
import { ActivityIndicator, View } from "react-native"

import Dashboard from "./Dashboard"
import SignIn from "./SignIn"

export default function Root() {
  const { status } = useMyiam()

  if (status === "loading") {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    )
  }
  return status === "authenticated" ? <Dashboard /> : <SignIn />
}
