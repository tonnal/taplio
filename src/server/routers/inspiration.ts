import { z } from "zod";
import { router, protectedProcedure } from "@/lib/trpc/server";

export const inspirationRouter = router({
  search: protectedProcedure
    .input(
      z.object({
        query: z.string().optional(),
        niche: z.string().optional(),
        language: z.string().optional(),
        format: z.string().optional(),
        hookType: z.string().optional(),
        minLikes: z.number().optional(),
        maxLikes: z.number().optional(),
        limit: z.number().min(1).max(50).default(20),
        cursor: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const posts = await ctx.prisma.viralPost.findMany({
        where: {
          ...(input.query ? { content: { contains: input.query, mode: "insensitive" } } : {}),
          ...(input.niche ? { niche: input.niche } : {}),
          ...(input.language ? { language: input.language } : {}),
          ...(input.format ? { format: input.format } : {}),
          ...(input.hookType ? { hookType: input.hookType } : {}),
          ...(input.minLikes || input.maxLikes
            ? {
                likes: {
                  ...(input.minLikes ? { gte: input.minLikes } : {}),
                  ...(input.maxLikes ? { lte: input.maxLikes } : {}),
                },
              }
            : {}),
        },
        take: input.limit + 1,
        cursor: input.cursor ? { id: input.cursor } : undefined,
        orderBy: { likes: "desc" },
      });

      let nextCursor: string | undefined;
      if (posts.length > input.limit) {
        const nextItem = posts.pop();
        nextCursor = nextItem!.id;
      }

      return { posts, nextCursor };
    }),

  save: protectedProcedure
    .input(
      z.object({
        viralPostId: z.string(),
        collectionId: z.string().optional(),
        note: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.savedPost.upsert({
        where: {
          userId_viralPostId: {
            userId: ctx.dbUser.id,
            viralPostId: input.viralPostId,
          },
        },
        create: { ...input, userId: ctx.dbUser.id },
        update: { collectionId: input.collectionId, note: input.note },
      });
    }),

  unsave: protectedProcedure
    .input(z.object({ viralPostId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.savedPost.delete({
        where: {
          userId_viralPostId: {
            userId: ctx.dbUser.id,
            viralPostId: input.viralPostId,
          },
        },
      });
    }),

  listSaved: protectedProcedure
    .input(z.object({ collectionId: z.string().optional() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.savedPost.findMany({
        where: {
          userId: ctx.dbUser.id,
          ...(input.collectionId ? { collectionId: input.collectionId } : {}),
        },
        include: { viralPost: true, collection: true },
        orderBy: { savedAt: "desc" },
      });
    }),

  // Collections
  listCollections: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.collection.findMany({
      where: { userId: ctx.dbUser.id },
      include: { _count: { select: { savedPosts: true } } },
      orderBy: { createdAt: "desc" },
    });
  }),

  createCollection: protectedProcedure
    .input(z.object({ name: z.string(), description: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.collection.create({
        data: { ...input, userId: ctx.dbUser.id },
      });
    }),

  getNiches: protectedProcedure.query(async ({ ctx }) => {
    const niches = await ctx.prisma.viralPost.groupBy({
      by: ["niche"],
      _count: { niche: true },
      where: { niche: { not: null } },
      orderBy: { _count: { niche: "desc" } },
    });
    return niches.map((n) => ({ name: n.niche!, count: n._count.niche }));
  }),
});
