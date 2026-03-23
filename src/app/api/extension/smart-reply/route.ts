import { createClient } from "@/lib/supabase/server";
import { aiGenerate, AI_PROMPTS } from "@/lib/ai";
import { NextResponse, NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { postContent, commentContent } = body;

  if (!postContent) {
    return NextResponse.json({ error: "postContent is required" }, { status: 400 });
  }

  const prompt = commentContent
    ? `Post: ${postContent}\n\nComment to reply to: ${commentContent}\n\nWrite a thoughtful reply to this comment.`
    : `Write a thoughtful comment for this LinkedIn post:\n\n${postContent}`;

  const reply = await aiGenerate({
    userId: user.id,
    promptType: "COMMENT",
    systemPrompt: AI_PROMPTS.commentGenerator,
    userPrompt: prompt,
    maxTokens: 512,
  });

  return NextResponse.json({ reply });
}
