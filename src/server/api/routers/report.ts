import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { type IssueCategory, type IssueStatus } from "@prisma/client";

export const reportRouter = createTRPCRouter({
  getAnalytics: adminProcedure.query(async ({ ctx }) => {
    const totalIssues = await ctx.db.issue.count();
    const resolvedIssues = await ctx.db.issue.count({ where: { status: "RESOLVED" } });
    const pendingIssues = await ctx.db.issue.count({ where: { status: "PENDING" } });
    const inProgressIssues = await ctx.db.issue.count({ where: { status: "IN_PROGRESS" } });

    const issuesByCategory = await ctx.db.issue.groupBy({
      by: ["category"],
      _count: { _all: true },
    });

    return {
      totalIssues,
      resolvedIssues,
      pendingIssues,
      inProgressIssues,
      issuesByCategory: issuesByCategory as unknown as Array<{
        category: IssueCategory;
        _count: { _all: number };
      }>,
    };
  }),

  generateMonthlyReport: adminProcedure.mutation(async ({ ctx }) => {
    const analytics = await ctx.db.issue.groupBy({
      by: ["status"],
      _count: { _all: true },
    });

    const report = await ctx.db.report.create({
      data: {
        generatedBy: ctx.session.user.id,
        dataSummary: JSON.stringify(analytics),
      },
    });

    return report;
  }),
});
