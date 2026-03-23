import { z } from "zod";
import { router, protectedProcedure } from "@/lib/trpc/server";

export const carouselRouter = router({
  getSlides: protectedProcedure
    .input(z.object({ postId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.carouselSlide.findMany({
        where: { postId: input.postId },
        orderBy: { slideNumber: "asc" },
      });
    }),

  updateSlides: protectedProcedure
    .input(
      z.object({
        postId: z.string(),
        slides: z.array(
          z.object({
            slideNumber: z.number(),
            title: z.string(),
            body: z.string(),
            backgroundStyle: z.string().default("{}"),
            imageUrl: z.string().optional(),
          })
        ),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Delete existing slides and recreate
      await ctx.prisma.carouselSlide.deleteMany({
        where: { postId: input.postId },
      });

      return ctx.prisma.carouselSlide.createMany({
        data: input.slides.map((slide) => ({
          postId: input.postId,
          ...slide,
        })),
      });
    }),
});
