import type {
  GeneratedPost,
  LinkedInPost,
  ReelsScript,
  SourceType,
  Tweet,
} from "@morph/core";
import { YoutubeTranscript } from "youtube-transcript";
import OpenAI from "openai";

function getOpenAI(): OpenAI {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("AI service is not configured");
  return new OpenAI({ apiKey: key });
}

function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([^&\s]+)/,
    /(?:youtube\.com\/shorts\/)([^?\s]+)/,
    /(?:youtu\.be\/)([^?\s]+)/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

export async function getYouTubeTranscript(url: string): Promise<{ text: string; title?: string }> {
  const videoId = extractVideoId(url);
  if (!videoId) throw new Error("Invalid YouTube URL");
  const transcript = await YoutubeTranscript.fetchTranscript(videoId);
  const text = transcript.map((t) => t.text).join(" ");
  return { text, title: undefined };
}

export async function getMediumContent(url: string): Promise<{ text: string; title?: string }> {
  const res = await fetch(url, {
    headers: { "User-Agent": "MorphBot/1.0 (Content repurposer)" },
  });
  if (!res.ok) throw new Error("Failed to fetch Medium article");
  const html = await res.text();
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/\s*\|\s*Medium$/, "").trim() : undefined;
  const articleMatch = html.match(/<article[\s\S]*?<\/article>/i);
  const chunk = articleMatch ? articleMatch[0] : html;
  const text = chunk
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length < 100) throw new Error("Could not extract enough text from Medium article");
  return { text: text.slice(0, 8000), title };
}

async function getSourceContent(
  url: string,
  type: SourceType
): Promise<{ text: string; title?: string }> {
  if (type === "youtube") return getYouTubeTranscript(url);
  if (type === "medium") return getMediumContent(url);
  throw new Error("Unsupported source type");
}

const LINKEDIN_SYSTEM = `You are an expert LinkedIn content strategist. Given a summary and key points from a piece of content (video or article), generate exactly 5 LinkedIn posts. Each post must be:
- Professional, engaging, and thought-provoking
- 150-300 words
- Include 3-5 relevant hashtags at the end
- Ready to copy-paste and post
Return a JSON array of objects: [{ "id": "1", "content": "...", "hashtags": ["#Tag1", ...] }, ...]`;

const TWEETS_SYSTEM = `You are an expert at writing viral tweets. Given a summary and key points, generate exactly 10 tweets/X posts. Each tweet must be:
- Short, punchy, under 280 characters
- Some can be thread starters (indicate with threadOrder 1,2,3... for connected tweets)
- Mix of insights, quotes, and hooks
Return a JSON array of objects: [{ "id": "1", "content": "...", "threadOrder": 1 }, ...]`;

const REELS_SYSTEM = `You are an expert at Instagram Reels scripts. Given a summary and key points, generate ONE Reels script with:
- hook: First 3 seconds hook (one short sentence)
- mainPoints: Array of 3-5 bullet points to cover
- cta: Call-to-action (one sentence)
- durationSeconds: Between 15 and 60
- fullScript: Full script text with approximate timing
Return a single JSON object with those exact keys.`;

export async function repurposeContent(
  url: string,
  type: SourceType
): Promise<GeneratedPost> {
  const openai = getOpenAI();
  const { text, title } = await getSourceContent(url, type);
  const summaryPrompt = `Summarize the following content in 2-3 paragraphs and list 5-7 key takeaways as bullet points. Content:\n\n${text.slice(0, 12000)}`;
  const summaryRes = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [{ role: "user", content: summaryPrompt }],
    temperature: 0.5,
  });
  const summary = summaryRes.choices[0]?.message?.content ?? "";

  const [linkedInRes, tweetsRes, reelsRes] = await Promise.all([
    openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [
        { role: "system", content: LINKEDIN_SYSTEM },
        { role: "user", content: `Summary and key points:\n\n${summary}` },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    }),
    openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [
        { role: "system", content: TWEETS_SYSTEM },
        { role: "user", content: `Summary and key points:\n\n${summary}` },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    }),
    openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [
        { role: "system", content: REELS_SYSTEM },
        { role: "user", content: `Summary and key points:\n\n${summary}` },
      ],
      temperature: 0.6,
      response_format: { type: "json_object" },
    }),
  ]);

  const parseJson = <T>(raw: string, key: string): T => {
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      const arr = parsed[key] ?? parsed;
      return Array.isArray(arr) ? (arr as T) : (parsed as T);
    } catch {
      return JSON.parse(raw) as T;
    }
  };

  const linkedInRaw = linkedInRes.choices[0]?.message?.content ?? "[]";
  const tweetsRaw = tweetsRes.choices[0]?.message?.content ?? "[]";
  const reelsRaw = reelsRes.choices[0]?.message?.content ?? "{}";

  let linkedIn: LinkedInPost[] = parseJson<LinkedInPost[]>(linkedInRaw, "posts");
  let tweets: Tweet[] = parseJson<Tweet[]>(tweetsRaw, "tweets");
  const reelsData = parseJson<ReelsScript>(reelsRaw, "reelsScript");

  if (!Array.isArray(linkedIn)) linkedIn = [];
  if (!Array.isArray(tweets)) tweets = [];
  linkedIn = linkedIn.slice(0, 5).map((p, i) => ({
    id: String(i + 1),
    content: typeof p.content === "string" ? p.content : "",
    hashtags: Array.isArray(p.hashtags) ? p.hashtags : [],
  }));
  tweets = tweets.slice(0, 10).map((t, i) => ({
    id: String(i + 1),
    content: typeof t.content === "string" ? t.content : "",
    threadOrder: typeof t.threadOrder === "number" ? t.threadOrder : undefined,
  }));

  const reelsScript: ReelsScript = {
    hook: typeof reelsData.hook === "string" ? reelsData.hook : "",
    mainPoints: Array.isArray(reelsData.mainPoints) ? reelsData.mainPoints : [],
    cta: typeof reelsData.cta === "string" ? reelsData.cta : "",
    durationSeconds: typeof reelsData.durationSeconds === "number" ? reelsData.durationSeconds : 30,
    fullScript: typeof reelsData.fullScript === "string" ? reelsData.fullScript : "",
  };

  return {
    linkedIn,
    tweets,
    reelsScript,
    sourceTitle: title,
    sourceType: type,
    generatedAt: new Date().toISOString(),
  };
}
