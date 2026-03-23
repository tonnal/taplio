import { z } from "zod";
import { router, protectedProcedure } from "@/lib/trpc/server";

export const analyticsRouter = router({
  overview: protectedProcedure.query(async ({ ctx }) => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const [postsThisWeek, profileStats, dailyStats] = await Promise.all([
      ctx.prisma.post.count({
        where: {
          userId: ctx.dbUser.id,
          status: "PUBLISHED",
          publishedAt: { gte: weekAgo },
        },
      }),
      ctx.prisma.profileAnalytics.findFirst({
        where: { userId: ctx.dbUser.id },
        orderBy: { snapshotDate: "desc" },
      }),
      ctx.prisma.dailyAnalytics.findMany({
        where: {
          userId: ctx.dbUser.id,
          date: { gte: weekAgo },
        },
        orderBy: { date: "asc" },
      }),
    ]);

    const totalImpressions = dailyStats.reduce((sum, d) => sum + d.totalImpressions, 0);
    const totalLikes = dailyStats.reduce((sum, d) => sum + d.totalLikes, 0);
    const totalComments = dailyStats.reduce((sum, d) => sum + d.totalComments, 0);
    const followerChange = dailyStats.reduce((sum, d) => sum + d.followerChange, 0);

    return {
      postsThisWeek,
      followers: profileStats?.followers || 0,
      followerChange,
      impressionsThisWeek: totalImpressions,
      likesThisWeek: totalLikes,
      commentsThisWeek: totalComments,
      engagementRate: totalImpressions > 0
        ? ((totalLikes + totalComments) / totalImpressions) * 100
        : 0,
      dailyStats,
    };
  }),

  postPerformance: protectedProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(20),
        sortBy: z.enum(["impressions", "likes", "comments", "reposts", "engagementRate"]).default("impressions"),
        dateFrom: z.string().datetime().optional(),
        dateTo: z.string().datetime().optional(),
        postType: z.enum(["TEXT", "IMAGE", "VIDEO", "CAROUSEL", "POLL", "DOCUMENT"]).optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const posts = await ctx.prisma.post.findMany({
        where: {
          userId: ctx.dbUser.id,
          status: "PUBLISHED",
          ...(input.postType ? { postType: input.postType } : {}),
          ...(input.dateFrom || input.dateTo
            ? {
                publishedAt: {
                  ...(input.dateFrom ? { gte: new Date(input.dateFrom) } : {}),
                  ...(input.dateTo ? { lte: new Date(input.dateTo) } : {}),
                },
              }
            : {}),
        },
        include: {
          analytics: { orderBy: { snapshotDate: "desc" }, take: 1 },
          tags: { include: { tag: true } },
        },
        orderBy: { publishedAt: "desc" },
        take: input.limit,
      });

      return posts.map((post) => ({
        ...post,
        latestAnalytics: post.analytics[0] || null,
      }));
    }),

  profileGrowth: protectedProcedure
    .input(
      z.object({
        period: z.enum(["7d", "30d", "90d", "1y"]).default("30d"),
      })
    )
    .query(async ({ ctx, input }) => {
      const periodDays = { "7d": 7, "30d": 30, "90d": 90, "1y": 365 };
      const days = periodDays[input.period];
      const from = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

      return ctx.prisma.profileAnalytics.findMany({
        where: {
          userId: ctx.dbUser.id,
          snapshotDate: { gte: from },
        },
        orderBy: { snapshotDate: "asc" },
      });
    }),

  dailyBreakdown: protectedProcedure
    .input(
      z.object({
        period: z.enum(["7d", "30d", "90d"]).default("30d"),
      })
    )
    .query(async ({ ctx, input }) => {
      const periodDays = { "7d": 7, "30d": 30, "90d": 90 };
      const days = periodDays[input.period];
      const from = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

      return ctx.prisma.dailyAnalytics.findMany({
        where: {
          userId: ctx.dbUser.id,
          date: { gte: from },
        },
        orderBy: { date: "asc" },
      });
    }),
});
