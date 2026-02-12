import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { createClient } from "../../lib/supabase";

export default function DashboardScreen() {
  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Create repurposed content from YouTube or Medium.</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/(tabs)/new")}
      >
        <Text style={styles.buttonText}>Create new content</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, { marginTop: 12, backgroundColor: "#0A84FF" }]}
        onPress={() => router.push("/chat")}
      >
        <Text style={styles.buttonText}>Open Lingo Chat Demo</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.signOut} onPress={signOut}>
        <Text style={styles.signOutText}>Sign out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: "#0f0f0f" },
  title: { fontSize: 24, fontWeight: "700", color: "#fff" },
  subtitle: { fontSize: 14, color: "#888", marginTop: 8, marginBottom: 24 },
  button: {
    backgroundColor: "#7c3aed",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    alignSelf: "flex-start",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  signOut: { marginTop: 24 },
  signOutText: { color: "#888", fontSize: 14 },
});
