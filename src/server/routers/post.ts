import { z } from "zod";
import { router, protectedProcedure } from "@/lib/trpc/server";
import { schedulePost } from "@/lib/queue";

export const postRouter = router({
  list: protectedProcedure
    .input(
      z.object({
        status: z.enum(["DRAFT", "SCHEDULED", "PUBLISHED", "FAILED"]).optional(),
        limit: z.number().min(1).max(100).default(20),
        cursor: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const posts = await ctx.prisma.post.findMany({
        where: {
          userId: ctx.dbUser.id,
          ...(input.status ? { status: input.status } : {}),
        },
        take: input.limit + 1,
        cursor: input.cursor ? { id: input.cursor } : undefined,
        orderBy: { createdAt: "desc" },
        include: {
          tags: { include: { tag: true } },
          analytics: { orderBy: { snapshotDate: "desc" }, take: 1 },
        },
      });

      let nextCursor: string | undefined;
      if (posts.length > input.limit) {
        const nextItem = posts.pop();
        nextCursor = nextItem!.id;
      }

      return { posts, nextCursor };
    }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.post.findFirst({
        where: { id: input.id, userId: ctx.dbUser.id },
        include: {
          versions: { orderBy: { version: "desc" } },
          carouselSlides: { orderBy: { slideNumber: "asc" } },
          tags: { include: { tag: true } },
          analytics: { orderBy: { snapshotDate: "desc" } },
        },
      });
    }),

  create: protectedProcedure
    .input(
      z.object({
        content: z.string().min(1),
        postType: z.enum(["TEXT", "IMAGE", "VIDEO", "CAROUSEL", "POLL", "DOCUMENT"]).default("TEXT"),
        status: z.enum(["DRAFT", "SCHEDULED"]).default("DRAFT"),
        kanbanColumn: z.enum(["IDEAS", "DRAFTS", "IN_REVIEW", "SCHEDULED", "PUBLISHED"]).default("DRAFTS"),
        scheduledAt: z.string().datetime().optional(),
        firstComment: z.string().optional(),
        mediaUrls: z.array(z.string()).default([]),
        pollOptions: z.array(z.string()).optional(),
        tagIds: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const post = await ctx.prisma.post.create({
        data: {
          userId: ctx.dbUser.id,
          content: input.content,
          postType: input.postType,
          status: input.status,
          kanbanColumn: input.kanbanColumn,
          scheduledAt: input.scheduledAt ? new Date(input.scheduledAt) : null,
          firstComment: input.firstComment,
          mediaUrls: input.mediaUrls,
          pollOptions: input.pollOptions ?? undefined,
          tags: input.tagIds
            ? {
                create: input.tagIds.map((tagId) => ({ tagId })),
              }
            : undefined,
        },
      });

      // Create initial version
      await ctx.prisma.postVersion.create({
        data: {
          postId: post.id,
          content: input.content,
          version: 1,
          createdBy: ctx.dbUser.id,
        },
      });

      // Schedule if needed
      if (input.status === "SCHEDULED" && input.scheduledAt) {
        await schedulePost(post.id, new Date(input.scheduledAt));
      }

      return post;
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        content: z.string().optional(),
        status: z.enum(["DRAFT", "SCHEDULED", "PUBLISHED", "FAILED"]).optional(),
        kanbanColumn: z.enum(["IDEAS", "DRAFTS", "IN_REVIEW", "SCHEDULED", "PUBLISHED"]).optional(),
        scheduledAt: z.string().datetime().nullable().optional(),
        firstComment: z.string().nullable().optional(),
        mediaUrls: z.array(z.string()).optional(),
        postType: z.enum(["TEXT", "IMAGE", "VIDEO", "CAROUSEL", "POLL", "DOCUMENT"]).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;

      const existing = await ctx.prisma.post.findFirst({
        where: { id, userId: ctx.dbUser.id },
      });

      if (!existing) throw new Error("Post not found");

      // Track version if content changed
      if (data.content && data.content !== existing.content) {
        const lastVersion = await ctx.prisma.postVersion.findFirst({
          where: { postId: id },
          orderBy: { version: "desc" },
        });
        await ctx.prisma.postVersion.create({
          data: {
            postId: id,
            content: data.content,
            version: (lastVersion?.version || 0) + 1,
            createdBy: ctx.dbUser.id,
          },
        });
      }

      const updateData: Record<string, unknown> = { ...data };
      if (data.scheduledAt !== undefined) {
        updateData.scheduledAt = data.scheduledAt ? new Date(data.scheduledAt) : null;
      }

      const post = await ctx.prisma.post.update({
        where: { id },
        data: updateData,
      });

      // Schedule if status changed to SCHEDULED
      if (data.status === "SCHEDULED" && post.scheduledAt) {
        await schedulePost(post.id, post.scheduledAt);
      }

      return post;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.post.delete({
        where: { id: input.id, userId: ctx.dbUser.id },
      });
    }),

  listByKanban: protectedProcedure.query(async ({ ctx }) => {
    const posts = await ctx.prisma.post.findMany({
      where: { userId: ctx.dbUser.id },
      orderBy: { updatedAt: "desc" },
      include: {
        tags: { include: { tag: true } },
      },
    });

    return {
      IDEAS: posts.filter((p) => p.kanbanColumn === "IDEAS"),
      DRAFTS: posts.filter((p) => p.kanbanColumn === "DRAFTS"),
      IN_REVIEW: posts.filter((p) => p.kanbanColumn === "IN_REVIEW"),
      SCHEDULED: posts.filter((p) => p.kanbanColumn === "SCHEDULED"),
      PUBLISHED: posts.filter((p) => p.kanbanColumn === "PUBLISHED"),
    };
  }),

  listScheduled: protectedProcedure
    .input(
      z.object({
        from: z.string().datetime(),
        to: z.string().datetime(),
      })
    )
    .query(async ({ ctx, input }) => {
      return ctx.prisma.post.findMany({
        where: {
          userId: ctx.dbUser.id,
          status: { in: ["SCHEDULED", "PUBLISHED", "DRAFT"] },
          scheduledAt: {
            gte: new Date(input.from),
            lte: new Date(input.to),
          },
        },
        orderBy: { scheduledAt: "asc" },
        include: {
          tags: { include: { tag: true } },
        },
      });
    }),

  // Tags
  listTags: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.postTag.findMany({
      where: { userId: ctx.dbUser.id },
    });
  }),

  createTag: protectedProcedure
    .input(z.object({ name: z.string(), color: z.string().default("#0A66C2") }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.postTag.create({
        data: { ...input, userId: ctx.dbUser.id },
      });
    }),

  // Snippets
  listSnippets: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.snippet.findMany({
      where: { userId: ctx.dbUser.id },
      orderBy: { createdAt: "desc" },
    });
  }),

  createSnippet: protectedProcedure
    .input(z.object({ name: z.string(), content: z.string(), category: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.snippet.create({
        data: { ...input, userId: ctx.dbUser.id },
      });
    }),
});
