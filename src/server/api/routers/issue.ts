import { z } from "zod";
import { type IssueStatus, type IssueCategory } from "@prisma/client";
import { createTRPCRouter, protectedProcedure, adminProcedure, publicProcedure } from "@/server/api/trpc";

export const issueRouter = createTRPCRouter({
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        category: z.enum(["ROADS", "WATER", "SANITATION", "ELECTRICITY", "PUBLIC_SAFETY"]),
        imageUrl: z.string().optional(),
        location: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const issue = await ctx.db.issue.create({
        data: {
          ...input,
          userId: ctx.session.user.id,
        },
      });
      return issue as {
        id: string;
        title: string;
        description: string;
        status: IssueStatus;
        category: IssueCategory;
        imageUrl: string | null;
        location: string | null;
        createdAt: Date;
        userId: string;
      };
    }),

  list: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.session.user.role === "ADMIN") {
      const issues = await ctx.db.issue.findMany({
        orderBy: { createdAt: "desc" },
        include: { user: true },
      });
      return issues as unknown as Array<{
        id: string;
        title: string;
        description: string;
        status: IssueStatus;
        category: IssueCategory;
        imageUrl: string | null;
        location: string | null;
        createdAt: Date;
        user: { name: string | null } | null;
      }>;
    }
    const issues = await ctx.db.issue.findMany({
      where: { userId: ctx.session.user.id },
      orderBy: { createdAt: "desc" },
    });
    return issues as unknown as Array<{
      id: string;
      title: string;
      description: string;
      status: IssueStatus;
      category: IssueCategory;
      imageUrl: string | null;
      location: string | null;
      createdAt: Date;
      user?: { name: string | null } | null;
    }>;
  }),

  updateStatus: adminProcedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(["PENDING", "IN_PROGRESS", "RESOLVED"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const issue = await ctx.db.issue.update({
        where: { id: input.id },
        data: { status: input.status },
      });

      // Create notification for the user
      await ctx.db.notification.create({
        data: {
          userId: issue.userId,
          message: `Your issue "${issue.title}" status has been updated to ${input.status}.`,
        },
      });

      return issue as {
        id: string;
        title: string;
        description: string;
        status: IssueStatus;
        category: IssueCategory;
        imageUrl: string | null;
        location: string | null;
        createdAt: Date;
        userId: string;
      };
    }),

  publicList: publicProcedure.query(async ({ ctx }) => {
    const issues = await ctx.db.issue.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true } },
        comments: { select: { id: true } }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
      } as any,
    });
    return issues as unknown as Array<{
      id: string;
      title: string;
      description: string;
      status: IssueStatus;
      category: IssueCategory;
      imageUrl: string | null;
      location: string | null;
      createdAt: Date;
      user: { name: string | null } | null;
      comments: { id: string }[];
    }>;
  }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const issue = await ctx.db.issue.findUnique({
        where: { id: input.id },
        include: {
          user: { select: { name: true } },
          comments: {
            orderBy: { createdAt: "asc" },
            include: { user: { select: { name: true } } }
          }
          // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
        } as any
      });
      return issue as unknown as ({
        id: string;
        title: string;
        description: string;
        status: IssueStatus;
        category: IssueCategory;
        imageUrl: string | null;
        location: string | null;
        createdAt: Date;
        user: { name: string | null } | null;
        comments: Array<{
          id: string;
          content: string;
          createdAt: Date;
          user: { name: string | null } | null;
          authorName: string | null;
        }>;
      } | null);
    }),

  addComment: publicProcedure
    .input(z.object({
      issueId: z.string(),
      content: z.string().min(1),
      authorName: z.string().optional()
    }))
    .mutation(async ({ ctx, input }) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
      const comment = await (ctx.db as any).comment.create({
        data: {
          content: input.content,
          issueId: input.issueId,
          userId: ctx.session?.user?.id,
          authorName: !ctx.session ? (input.authorName ?? "Anonymous") : undefined
        }
      });
      return comment as {
        id: string;
        content: string;
        createdAt: Date;
        issueId: string;
        userId: string | null;
        authorName: string | null;
      };
    }),
});
