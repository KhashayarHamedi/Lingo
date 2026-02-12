import type { RepurposeErrorResponse, RepurposeResponse } from "@morph/core";
import { NextResponse } from "next/server";
import { repurposeContent } from "@/lib/repurpose";
import type { SourceType } from "@morph/core";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const url = typeof body?.url === "string" ? body.url.trim() : "";
    const type: SourceType =
      body?.type === "youtube" || body?.type === "medium" ? body.type : "youtube";

    if (!url) {
      return NextResponse.json<RepurposeErrorResponse>(
        { success: false, error: "URL is required", code: "MISSING_URL" },
        { status: 400 }
      );
    }
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json<RepurposeErrorResponse>(
        { success: false, error: "AI service is not configured", code: "CONFIG" },
        { status: 503 }
      );
    }

    const data = await repurposeContent(url, type);
    return NextResponse.json<RepurposeResponse>({ success: true, data });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to repurpose content";
    return NextResponse.json<RepurposeErrorResponse>(
      { success: false, error: message, code: "REPURPOSE_ERROR" },
      { status: 500 }
    );
  }
}
