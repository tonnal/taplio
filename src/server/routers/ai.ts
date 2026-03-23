import { z } from "zod";
import { router, protectedProcedure } from "@/lib/trpc/server";
import { aiGenerate, AI_PROMPTS } from "@/lib/ai";

export const aiRouter = router({
  generatePost: protectedProcedure
    .input(
      z.object({
        topic: z.string().min(1),
        tone: z.enum(["professional", "casual", "storytelling", "controversial"]).default("professional"),
        format: z.enum(["list", "story", "how-to", "opinion", "case-study"]).default("story"),
        length: z.enum(["short", "medium", "long"]).default("medium"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return aiGenerate({
        userId: ctx.dbUser.id,
        promptType: "POST",
        systemPrompt: AI_PROMPTS.postGenerator(input.tone, input.format, input.length),
        userPrompt: `Write a LinkedIn post about: ${input.topic}`,
      });
    }),

  generateHooks: protectedProcedure
    .input(z.object({ topic: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      return aiGenerate({
        userId: ctx.dbUser.id,
        promptType: "HOOK",
        systemPrompt: AI_PROMPTS.hookGenerator,
        userPrompt: `Generate hook variations for this topic/draft:\n\n${input.topic}`,
      });
    }),

  improveDraft: protectedProcedure
    .input(z.object({ draft: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      return aiGenerate({
        userId: ctx.dbUser.id,
        promptType: "IMPROVE",
        systemPrompt: AI_PROMPTS.improveDraft,
        userPrompt: `Improve this LinkedIn post draft:\n\n${input.draft}`,
      });
    }),

  repurposeContent: protectedProcedure
    .input(z.object({ content: z.string().min(1), sourceType: z.enum(["url", "text", "pdf"]).default("text") }))
    .mutation(async ({ ctx, input }) => {
      return aiGenerate({
        userId: ctx.dbUser.id,
        promptType: "REPURPOSE",
        systemPrompt: AI_PROMPTS.repurposeContent,
        userPrompt: `Repurpose this ${input.sourceType} content into a LinkedIn post:\n\n${input.content}`,
      });
    }),

  generateCarousel: protectedProcedure
    .input(z.object({ topic: z.string().min(1), slideCount: z.number().min(3).max(15).default(8) }))
    .mutation(async ({ ctx, input }) => {
      const result = await aiGenerate({
        userId: ctx.dbUser.id,
        promptType: "CAROUSEL",
        systemPrompt: AI_PROMPTS.carouselGenerator,
        userPrompt: `Create a ${input.slideCount}-slide LinkedIn carousel about: ${input.topic}. Return ONLY a JSON array.`,
      });

      try {
        const jsonMatch = result.match(/\[[\s\S]*\]/);
        return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
      } catch {
        return [];
      }
    }),

  generateComment: protectedProcedure
    .input(z.object({ postContent: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      return aiGenerate({
        userId: ctx.dbUser.id,
        promptType: "COMMENT",
        systemPrompt: AI_PROMPTS.commentGenerator,
        userPrompt: `Write a comment for this LinkedIn post:\n\n${input.postContent}`,
      });
    }),

  chat: protectedProcedure
    .input(
      z.object({
        message: z.string().min(1),
        context: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return aiGenerate({
        userId: ctx.dbUser.id,
        promptType: "CHAT",
        systemPrompt: `You are an AI writing copilot helping create LinkedIn content. The user may ask you to modify, improve, or brainstorm content. Be helpful, concise, and creative.${input.context ? `\n\nCurrent post draft:\n${input.context}` : ""}`,
        userPrompt: input.message,
      });
    }),

  getUsage: protectedProcedure.query(async ({ ctx }) => {
    const subscription = await ctx.prisma.subscription.findFirst({
      where: { userId: ctx.dbUser.id },
      orderBy: { createdAt: "desc" },
    });

    const recentGenerations = await ctx.prisma.aIGeneration.findMany({
      where: { userId: ctx.dbUser.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return {
      creditsUsed: subscription?.aiCreditsUsed || 0,
      creditsLimit: subscription?.aiCreditsLimit || 100,
      recentGenerations,
    };
  }),
});
