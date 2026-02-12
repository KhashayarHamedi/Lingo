"use server";

import type { RepurposeErrorResponse, RepurposeResponse } from "@morph/core";
import { repurposeContent } from "@/lib/repurpose";
import type { SourceType } from "@morph/core";

export async function repurposeContentAction(
  url: string,
  type: SourceType
): Promise<RepurposeResponse | RepurposeErrorResponse> {
  try {
    if (!url?.trim()) {
      return { success: false, error: "URL is required", code: "MISSING_URL" };
    }
    if (!process.env.OPENAI_API_KEY) {
      return { success: false, error: "AI service is not configured", code: "CONFIG" };
    }
    const data = await repurposeContent(url.trim(), type);
    return { success: true, data };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to repurpose content";
    return { success: false, error: message, code: "REPURPOSE_ERROR" };
  }
}
