import { z } from "zod";
import { router, protectedProcedure } from "@/lib/trpc/server";

export const contactRouter = router({
  list: protectedProcedure
    .input(
      z.object({
        search: z.string().optional(),
        listId: z.string().optional(),
        limit: z.number().min(1).max(100).default(20),
        cursor: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const contacts = await ctx.prisma.contact.findMany({
        where: {
          userId: ctx.dbUser.id,
          ...(input.search
            ? {
                OR: [
                  { name: { contains: input.search, mode: "insensitive" } },
                  { headline: { contains: input.search, mode: "insensitive" } },
                  { company: { contains: input.search, mode: "insensitive" } },
                ],
              }
            : {}),
          ...(input.listId
            ? {
                listMemberships: {
                  some: { contactListId: input.listId },
                },
              }
            : {}),
        },
        take: input.limit + 1,
        cursor: input.cursor ? { id: input.cursor } : undefined,
        orderBy: { createdAt: "desc" },
      });

      let nextCursor: string | undefined;
      if (contacts.length > input.limit) {
        const nextItem = contacts.pop();
        nextCursor = nextItem!.id;
      }

      return { contacts, nextCursor };
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        linkedinProfileUrl: z.string().optional(),
        headline: z.string().optional(),
        company: z.string().optional(),
        location: z.string().optional(),
        source: z.enum(["MANUAL", "IMPORT", "LIKER", "COMMENTER"]).default("MANUAL"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.contact.create({
        data: { ...input, userId: ctx.dbUser.id },
      });
    }),

  // Contact Lists
  listLists: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.contactList.findMany({
      where: { userId: ctx.dbUser.id },
      include: { _count: { select: { members: true } } },
      orderBy: { createdAt: "desc" },
    });
  }),

  createList: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        description: z.string().optional(),
        isDynamic: z.boolean().default(false),
        dynamicRule: z.any().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.contactList.create({
        data: { ...input, userId: ctx.dbUser.id },
      });
    }),

  addToList: protectedProcedure
    .input(z.object({ contactId: z.string(), listId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.contactListMember.create({
        data: {
          contactId: input.contactId,
          contactListId: input.listId,
        },
      });
    }),

  removeFromList: protectedProcedure
    .input(z.object({ contactId: z.string(), listId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.contactListMember.deleteMany({
        where: {
          contactId: input.contactId,
          contactListId: input.listId,
        },
      });
    }),
});
