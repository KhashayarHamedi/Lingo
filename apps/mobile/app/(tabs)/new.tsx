import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import type { GeneratedPost, SourceType, LinkedInPost, Tweet } from "@morph/core";

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

export default function NewScreen() {
  const [url, setUrl] = useState("");
  const [type, setType] = useState<SourceType>("youtube");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedPost | null>(null);

  async function handleGenerate() {
    if (!url.trim()) {
      Alert.alert("Error", "Enter a URL");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`${API_URL}/api/repurpose`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim(), type }),
      });
      const data = await res.json();
      if (data.success) {
        setResult(data.data);
        Alert.alert("Done", "Content generated!");
      } else {
        Alert.alert("Error", data.error ?? "Failed");
      }
    } catch {
      Alert.alert("Error", "Request failed. Is the API running?");
    } finally {
      setLoading(false);
    }
  }

  async function copy(text: string) {
    await Clipboard.setStringAsync(text);
    Alert.alert("Copied", "Copied to clipboard");
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Repurpose content</Text>
      <Text style={styles.subtitle}>
        Paste a YouTube or Medium URL to generate LinkedIn posts, tweets, and a Reels script.
      </Text>
      <TextInput
        style={styles.input}
        placeholder="https://youtube.com/... or https://medium.com/..."
        placeholderTextColor="#666"
        value={url}
        onChangeText={setUrl}
        editable={!loading}
      />
      <TouchableOpacity
        style={[styles.select, loading && styles.disabled]}
        onPress={() => setType((t: SourceType) => (t === "youtube" ? "medium" : "youtube"))}
        disabled={loading}
      >
        <Text style={styles.selectText}>Source: {type}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, loading && styles.disabled]}
        onPress={handleGenerate}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Generate</Text>
        )}
      </TouchableOpacity>

      {result && (
        <View style={styles.result}>
          {result.sourceTitle && (
            <Text style={styles.sourceTitle}>Source: {result.sourceTitle}</Text>
          )}
          <Text style={styles.sectionTitle}>LinkedIn (5)</Text>
          {result.linkedIn.map((post: LinkedInPost) => (
            <View key={post.id} style={styles.card}>
              <Text style={styles.cardText}>{post.content}</Text>
              <TouchableOpacity
                style={styles.copyBtn}
                onPress={() => copy(post.content + "\n\n" + post.hashtags.join(" "))}
              >
                <Text style={styles.copyBtnText}>Copy</Text>
              </TouchableOpacity>
            </View>
          ))}
          <Text style={styles.sectionTitle}>Tweets (10)</Text>
          {result.tweets.map((tweet: Tweet) => (
            <View key={tweet.id} style={styles.card}>
              <Text style={styles.cardText}>{tweet.content}</Text>
              <TouchableOpacity style={styles.copyBtn} onPress={() => copy(tweet.content)}>
                <Text style={styles.copyBtnText}>Copy</Text>
              </TouchableOpacity>
            </View>
          ))}
          <Text style={styles.sectionTitle}>Reels script</Text>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Hook</Text>
            <Text style={styles.cardText}>{result.reelsScript.hook}</Text>
            <Text style={styles.cardLabel}>Points</Text>
            {result.reelsScript.mainPoints.map((p: string, i: number) => (
              <Text key={i} style={styles.cardText}>• {p}</Text>
            ))}
            <Text style={styles.cardLabel}>CTA</Text>
            <Text style={styles.cardText}>{result.reelsScript.cta}</Text>
            <TouchableOpacity
              style={styles.copyBtn}
              onPress={() =>
                copy(
                  [
                    result.reelsScript.hook,
                    "",
                    ...result.reelsScript.mainPoints,
                    "",
                    result.reelsScript.cta,
                    "",
                    result.reelsScript.fullScript,
                  ].join("\n")
                )
              }
            >
              <Text style={styles.copyBtnText}>Copy full script</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f0f0f" },
  content: { padding: 24, paddingBottom: 48 },
  title: { fontSize: 22, fontWeight: "700", color: "#fff" },
  subtitle: { fontSize: 14, color: "#888", marginTop: 4, marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: "#fff",
    backgroundColor: "#1a1a1a",
    marginBottom: 12,
  },
  select: {
    borderWidth: 1,
    borderColor: "#444",
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
  },
  selectText: { color: "#fff" },
  disabled: { opacity: 0.6 },
  button: {
    backgroundColor: "#7c3aed",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 24,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  result: { gap: 12 },
  sourceTitle: { fontSize: 12, color: "#666", marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#fff", marginTop: 16 },
  card: {
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#1a1a1a",
  },
  cardLabel: { fontSize: 12, color: "#888", marginTop: 8 },
  cardText: { fontSize: 14, color: "#e5e5e5", marginTop: 4 },
  copyBtn: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#444",
  },
  copyBtnText: { color: "#a78bfa", fontSize: 14 },
});
