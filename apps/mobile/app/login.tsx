import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { createClient } from "../lib/supabase";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleMagicLink() {
    if (!email.trim()) {
      Alert.alert("Error", "Enter your email");
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: "morph://dashboard" },
      });
      if (error) throw error;
      Alert.alert("Check your email", "We sent you a login link.");
      setEmail("");
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: "morph://dashboard" },
      });
      if (error) throw error;
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Login failed");
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>Morph</Text>
        <Text style={styles.subtitle}>AI-powered content repurposer</Text>
        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={!loading}
        />
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleMagicLink}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? "Sending…" : "Send magic link"}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.buttonOutline, loading && styles.buttonDisabled]}
          onPress={handleGoogle}
          disabled={loading}
        >
          <Text style={styles.buttonOutlineText}>Continue with Google</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#0f0f0f" },
  inner: { gap: 16 },
  title: { fontSize: 28, fontWeight: "700", color: "#fff", textAlign: "center" },
  subtitle: { fontSize: 14, color: "#888", textAlign: "center", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: "#fff",
    backgroundColor: "#1a1a1a",
  },
  button: {
    backgroundColor: "#7c3aed",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: "#fff", fontWeight: "600" },
  buttonOutline: {
    borderWidth: 1,
    borderColor: "#444",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonOutlineText: { color: "#fff" },
});
