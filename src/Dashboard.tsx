// src/Dashboard.tsx
import { useMyiam, useMyiamAction } from "@myiam.io/expo-sdk"
import { useState } from "react"
import { Alert, Button, SafeAreaView, ScrollView, StyleSheet, Text } from "react-native"

export default function Dashboard() {
  const { user, tokens, refresh, logout, redirectUri } = useMyiam()
  const { editProfile } = useMyiamAction()
  const [busy, setBusy] = useState(false)

  const onRefresh = async () => {
    setBusy(true)
    try {
      const next = await refresh()
      Alert.alert("토큰 갱신됨", `${next.expiresIn}초 후 만료`)
    } catch (e) {
      Alert.alert("갱신 실패", String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>대시보드</Text>

        <Text style={styles.label}>사용자</Text>
        <Text style={styles.value}>{user?.username ?? "(이름 없음)"}</Text>

        <Text style={styles.label}>UID</Text>
        <Text style={styles.value}>{user?.uid}</Text>

        <Text style={styles.label}>Access Token</Text>
        <Text style={styles.value}>{tokens?.accessToken.slice(0, 24)}…</Text>

        <Text style={styles.label}>만료</Text>
        <Text style={styles.value}>
          {tokens?.expiresAt
            ? new Date(tokens.expiresAt).toLocaleTimeString()
            : "알 수 없음"}
        </Text>

        <Text style={styles.label}>Redirect URI (콘솔 등록값)</Text>
        <Text style={styles.value}>{redirectUri}</Text>

        <Button title="토큰 갱신" onPress={onRefresh} disabled={busy} />
        <Button title="프로필 수정" onPress={() => editProfile()} />
        <Button title="로그아웃" onPress={() => logout()} color="#c00" />
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 12 },
  label: { fontSize: 12, color: "#666", marginTop: 8 },
  value: { fontSize: 15, fontFamily: "Courier" },
})
