import { z } from "zod";
import { router, protectedProcedure } from "@/lib/trpc/server";

export const engagementRouter = router({
  listFeeds: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.engagementFeed.findMany({
      where: { userId: ctx.dbUser.id },
      orderBy: { createdAt: "desc" },
    });
  }),

  createFeed: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        sourceType: z.enum(["LIST", "KEYWORD", "NETWORK"]),
        sourceConfig: z.any().default({}),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.engagementFeed.create({
        data: { ...input, userId: ctx.dbUser.id },
      });
    }),

  listComments: protectedProcedure
    .input(
      z.object({
        status: z.enum(["DRAFT", "SENT", "FAILED"]).optional(),
        limit: z.number().min(1).max(100).default(20),
      })
    )
    .query(async ({ ctx, input }) => {
      return ctx.prisma.comment.findMany({
        where: {
          userId: ctx.dbUser.id,
          ...(input.status ? { status: input.status } : {}),
        },
        orderBy: { createdAt: "desc" },
        take: input.limit,
      });
    }),

  createComment: protectedProcedure
    .input(
      z.object({
        targetPostUrl: z.string(),
        content: z.string(),
        aiGenerated: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.comment.create({
        data: { ...input, userId: ctx.dbUser.id },
      });
    }),

  listDMs: protectedProcedure
    .input(
      z.object({
        status: z.enum(["PENDING", "SENT", "FAILED"]).optional(),
        limit: z.number().min(1).max(100).default(20),
      })
    )
    .query(async ({ ctx, input }) => {
      return ctx.prisma.directMessage.findMany({
        where: {
          userId: ctx.dbUser.id,
          ...(input.status ? { status: input.status } : {}),
        },
        orderBy: { sentAt: "desc" },
        take: input.limit,
        include: { contact: true },
      });
    }),

  createDM: protectedProcedure
    .input(
      z.object({
        contactId: z.string(),
        content: z.string(),
        triggerType: z.enum(["AUTO_DM_LIKER", "AUTO_DM_COMMENTER", "BULK", "MANUAL"]).default("MANUAL"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.directMessage.create({
        data: { ...input, userId: ctx.dbUser.id },
      });
    }),
});
