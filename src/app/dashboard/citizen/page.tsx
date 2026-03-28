"use client";

import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, ListFilter, AlertCircle, Clock, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { type IssueStatus } from "@prisma/client";

export default function CitizenDashboard() {
  const { data: issues, isLoading } = api.issue.list.useQuery();

  const getStatusVariant = (status: IssueStatus) => {
    switch (status) {
      case "RESOLVED": return "success";
      case "IN_PROGRESS": return "warning";
      case "PENDING": return "secondary";
      default: return "default";
    }
  };

  const getStatusIcon = (status: IssueStatus) => {
    switch (status) {
      case "RESOLVED": return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case "IN_PROGRESS": return <Clock className="w-4 h-4 text-amber-500" />;
      case "PENDING": return <AlertCircle className="w-4 h-4 text-neutral-400" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Citizen Dashboard</h1>
          <p className="text-neutral-400">Manage and track your reported civic issues.</p>
        </div>
        <Link href="/dashboard/citizen/report">
          <Button className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2 h-11 px-6 rounded-xl">
            <Plus className="w-5 h-5" />
            Report New Issue
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="border-neutral-800 bg-neutral-900/50">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase tracking-wider text-neutral-500">Total Reported</CardDescription>
            <CardTitle className="text-3xl">{issues?.length ?? 0}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-neutral-800 bg-neutral-900/50">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase tracking-wider text-neutral-500">In Progress</CardDescription>
            <CardTitle className="text-3xl">{issues?.filter(i => i.status === "IN_PROGRESS").length ?? 0}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-neutral-800 bg-neutral-900/50">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs uppercase tracking-wider text-neutral-500">Resolved</CardDescription>
            <CardTitle className="text-3xl">{issues?.filter(i => i.status === "RESOLVED").length ?? 0}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Your Issues</h2>
          <Button variant="outline" size="sm" className="border-neutral-800 text-neutral-400 gap-2 h-9">
            <ListFilter className="w-4 h-4" />
            Filter
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 w-full bg-neutral-900 animate-pulse rounded-2xl border border-neutral-800" />
            ))}
          </div>
        ) : issues && issues.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {issues.map((issue) => (
              <Card key={issue.id} className="border-neutral-800 bg-neutral-900/30 hover:bg-neutral-900/50 transition-colors group overflow-hidden">
                <div className="flex flex-col sm:flex-row p-5 sm:p-6 items-start sm:items-center gap-4 sm:gap-6">
                  <div className="flex-1 space-y-2 min-w-0 w-full">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <h3 className="text-base sm:text-lg font-bold truncate group-hover:text-indigo-400 transition-colors">{issue.title}</h3>
                      <Badge variant={getStatusVariant(issue.status)} className="rounded-md h-6 text-[10px] sm:text-xs">
                        {issue.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <p className="text-neutral-400 text-xs sm:text-sm line-clamp-2 sm:line-clamp-1">{issue.description}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] sm:text-xs text-neutral-500">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-neutral-700" />
                        {issue.category}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span>Reported {formatDistanceToNow(new Date(issue.createdAt))} ago</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-none border-neutral-800/50">
                    <div className="flex items-center gap-2">
                       {getStatusIcon(issue.status)}
                       <span className="sm:hidden text-[10px] font-bold uppercase text-neutral-500 tracking-tighter">Status</span>
                    </div>
                    <Link href={`/dashboard/citizen/issue/${issue.id}`} className="flex-1 sm:flex-none">
                        <Button variant="ghost" size="sm" className="text-neutral-400 hover:text-white h-9 w-full sm:w-auto bg-neutral-900/50 sm:bg-transparent">View Details</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-dashed border-neutral-800 bg-transparent p-12 text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-neutral-800">
                <AlertCircle className="w-6 h-6 text-neutral-500" />
              </div>
              <CardTitle className="text-neutral-300">No issues found</CardTitle>
              <CardDescription className="text-neutral-500 max-w-xs mx-auto">
                You haven&apos;t reported any civic issues yet. Click &quot;Report New Issue&quot; to get started.
              </CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </div>
  );
}
