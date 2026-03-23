import { z } from "zod";
import { router, protectedProcedure } from "@/lib/trpc/server";
import { TRPCError } from "@trpc/server";

export const teamRouter = router({
  getOrganization: protectedProcedure
    .input(z.object({ orgId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.organization.findFirst({
        where: {
          id: input.orgId,
          members: { some: { userId: ctx.dbUser.id } },
        },
        include: {
          members: { include: { user: true } },
          _count: { select: { posts: true } },
        },
      });
    }),

  createOrganization: protectedProcedure
    .input(z.object({ name: z.string(), slug: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const org = await ctx.prisma.organization.create({
        data: {
          ...input,
          ownerId: ctx.dbUser.id,
          members: {
            create: { userId: ctx.dbUser.id, role: "ADMIN", joinedAt: new Date() },
          },
        },
      });
      return org;
    }),

  inviteMember: protectedProcedure
    .input(
      z.object({
        orgId: z.string(),
        email: z.string().email(),
        role: z.enum(["ADMIN", "WRITER", "CLIENT"]).default("WRITER"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Verify caller is admin
      const membership = await ctx.prisma.organizationMember.findUnique({
        where: { orgId_userId: { orgId: input.orgId, userId: ctx.dbUser.id } },
      });
      if (!membership || membership.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Only admins can invite members" });
      }

      const invitedUser = await ctx.prisma.user.findUnique({
        where: { email: input.email },
      });

      if (!invitedUser) {
        throw new TRPCError({ code: "NOT_FOUND", message: "User not found. They need to sign up first." });
      }

      return ctx.prisma.organizationMember.create({
        data: {
          orgId: input.orgId,
          userId: invitedUser.id,
          role: input.role,
        },
      });
    }),

  updateMemberRole: protectedProcedure
    .input(
      z.object({
        orgId: z.string(),
        userId: z.string(),
        role: z.enum(["ADMIN", "WRITER", "CLIENT"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const membership = await ctx.prisma.organizationMember.findUnique({
        where: { orgId_userId: { orgId: input.orgId, userId: ctx.dbUser.id } },
      });
      if (!membership || membership.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }

      return ctx.prisma.organizationMember.update({
        where: { orgId_userId: { orgId: input.orgId, userId: input.userId } },
        data: { role: input.role },
      });
    }),

  removeMember: protectedProcedure
    .input(z.object({ orgId: z.string(), userId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const membership = await ctx.prisma.organizationMember.findUnique({
        where: { orgId_userId: { orgId: input.orgId, userId: ctx.dbUser.id } },
      });
      if (!membership || membership.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }

      return ctx.prisma.organizationMember.delete({
        where: { orgId_userId: { orgId: input.orgId, userId: input.userId } },
      });
    }),

  myOrganizations: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.organization.findMany({
      where: { members: { some: { userId: ctx.dbUser.id } } },
      include: {
        members: { include: { user: true } },
        _count: { select: { posts: true } },
      },
    });
  }),
});
