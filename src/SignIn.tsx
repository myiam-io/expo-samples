// src/SignIn.tsx
import { useMyiam } from "@myiam.io/expo-sdk"
import { useState } from "react"
import { Button, SafeAreaView, StyleSheet, Text, View } from "react-native"

export default function SignIn() {
  const { login, signup } = useMyiam()
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const run = async (fn: () => Promise<unknown>) => {
    setError(null)
    setBusy(true)
    try {
      await fn()
      // 성공하면 status가 authenticated로 바뀌어 Root가 알아서 화면을 바꾼다.
    } catch (e) {
      setError(String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>MyIAM Expo</Text>
      <View style={styles.actions}>
        <Button title="로그인" onPress={() => run(login)} disabled={busy} />
        <Button title="회원가입" onPress={() => run(signup)} disabled={busy} />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 32 },
  title: { fontSize: 28, fontWeight: "600" },
  actions: { gap: 16 },
  error: { color: "#c00", paddingHorizontal: 24, textAlign: "center" },
})
