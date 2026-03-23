import { z } from "zod";
import { router, protectedProcedure } from "@/lib/trpc/server";

export const userRouter = router({
  me: protectedProcedure.query(async ({ ctx }) => {
    return ctx.dbUser;
  }),

  update: protectedProcedure
    .input(
      z.object({
        name: z.string().optional(),
        timezone: z.string().optional(),
        avatarUrl: z.string().optional(),
        onboardingCompleted: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.user.update({
        where: { id: ctx.dbUser.id },
        data: input,
      });
    }),

  getSubscription: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.subscription.findFirst({
      where: { userId: ctx.dbUser.id },
      orderBy: { createdAt: "desc" },
    });
  }),
});
