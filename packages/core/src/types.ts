export type SourceType = "youtube" | "medium";

export interface InputUrl {
  url: string;
  type: SourceType;
}

export interface LinkedInPost {
  id: string;
  content: string;
  hashtags: string[];
}

export interface Tweet {
  id: string;
  content: string;
  threadOrder?: number;
}

export interface ReelsScript {
  hook: string;
  mainPoints: string[];
  cta: string;
  durationSeconds: number; // 15–60
  fullScript: string;
}

export interface GeneratedPost {
  linkedIn: LinkedInPost[];
  tweets: Tweet[];
  reelsScript: ReelsScript;
  sourceTitle?: string;
  sourceType: SourceType;
  generatedAt: string;
}

export interface RepurposeRequest {
  url: string;
  type: SourceType;
}

export interface RepurposeResponse {
  success: true;
  data: GeneratedPost;
}

export interface RepurposeErrorResponse {
  success: false;
  error: string;
  code?: string;
}
