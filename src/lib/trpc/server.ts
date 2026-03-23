import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";
import prisma from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export const createTRPCContext = async () => {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return {
    prisma,
    supabase,
    user,
  };
};

const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

export const createCallerFactory = t.createCallerFactory;
export const router = t.router;
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  // Get or create user in our database
  let dbUser = await ctx.prisma.user.findUnique({
    where: { id: ctx.user.id },
  });

  if (!dbUser) {
    dbUser = await ctx.prisma.user.create({
      data: {
        id: ctx.user.id,
        email: ctx.user.email!,
        name: ctx.user.user_metadata?.full_name || ctx.user.user_metadata?.name || null,
        avatarUrl: ctx.user.user_metadata?.avatar_url || null,
      },
    });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
      dbUser,
    },
  });
});
