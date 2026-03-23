import Anthropic from "@anthropic-ai/sdk";
import prisma from "./prisma";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = "claude-sonnet-4-20250514";

interface AIGenerateOptions {
  userId: string;
  promptType: "POST" | "HOOK" | "IMPROVE" | "REPURPOSE" | "COMMENT" | "IMAGE" | "CAROUSEL" | "CHAT";
  systemPrompt: string;
  userPrompt: string;
  maxTokens?: number;
}

export async function aiGenerate({
  userId,
  promptType,
  systemPrompt,
  userPrompt,
  maxTokens = 2048,
}: AIGenerateOptions): Promise<string> {
  // Check credits
  const subscription = await prisma.subscription.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  if (subscription) {
    if (subscription.aiCreditsUsed >= subscription.aiCreditsLimit) {
      throw new Error("AI credit limit reached. Please upgrade your plan.");
    }
  }

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: maxTokens,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  const outputText =
    response.content[0].type === "text" ? response.content[0].text : "";

  const tokensUsed =
    (response.usage?.input_tokens || 0) + (response.usage?.output_tokens || 0);

  // Track usage
  await prisma.aIGeneration.create({
    data: {
      userId,
      promptType,
      inputText: userPrompt.slice(0, 5000),
      outputText: outputText.slice(0, 10000),
      model: MODEL,
      tokensUsed,
    },
  });

  // Increment credits used
  if (subscription) {
    await prisma.subscription.update({
      where: { id: subscription.id },
      data: { aiCreditsUsed: { increment: 1 } },
    });
  }

  return outputText;
}

export const AI_PROMPTS = {
  postGenerator: (tone: string, format: string, length: string) => `
You are an expert LinkedIn content creator. Generate a LinkedIn post based on the user's topic/idea.
- Tone: ${tone}
- Format: ${format}
- Length: ${length}
- Include relevant emojis sparingly
- Add a compelling hook in the first 2 lines
- End with a call-to-action or question
- Add 3-5 relevant hashtags at the end
- Use line breaks for readability (LinkedIn style)
`,

  hookGenerator: `
You are an expert at writing LinkedIn post hooks (the first 1-2 lines that appear before "...see more").
Generate 8 different hook variations for the given topic/draft.
Each hook should use a different angle: question, bold statement, statistic, story opener, controversial take, list teaser, personal revelation, or curiosity gap.
Format: Number each hook 1-8, one per line.
`,

  improveDraft: `
You are an expert LinkedIn content editor. Improve the given draft to be more engaging:
1. Add or improve the hook (first 2 lines)
2. Improve formatting with line breaks and white space
3. Make the language more conversational and engaging
4. Add a strong call-to-action
5. Suggest 3-5 relevant hashtags
Keep the original message and voice, just make it more compelling.
`,

  repurposeContent: `
You are an expert at repurposing content for LinkedIn. Transform the given content into an engaging LinkedIn post:
1. Extract the key insights or takeaways
2. Write a compelling hook
3. Format for LinkedIn (short paragraphs, line breaks)
4. Add personal perspective or opinion
5. End with engagement-driving CTA
6. Add relevant hashtags
`,

  carouselGenerator: `
You are an expert at creating LinkedIn carousel content. Given a topic, generate slide-by-slide content.
Return a JSON array where each element has: {"slideNumber": N, "title": "...", "body": "..."}
- Slide 1: Eye-catching title slide
- Slides 2-8: One key point per slide with concise text
- Final slide: Summary + CTA + follow prompt
Keep text concise - carousels should be scannable.
`,

  commentGenerator: `
You are an expert LinkedIn commenter. Generate a thoughtful, relevant comment for the given post.
- Be genuine and add value (not generic like "Great post!")
- Reference specific points from the post
- Add your own insight or experience
- Keep it concise (2-4 sentences)
- Be professional but conversational
`,
};
