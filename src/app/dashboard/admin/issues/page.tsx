"use client";

import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Search, Filter, Download, ArrowRight } from "lucide-react";
import { type IssueStatus } from "@prisma/client";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { exportToCSV } from "@/lib/export";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function AdminIssueManagementPage() {
  const { data: issues, isLoading, refetch } = api.issue.list.useQuery();
  const updateStatus = api.issue.updateStatus.useMutation({
    onSuccess: () => refetch(),
  });

  const [filter, setFilter] = useState<IssueStatus | "ALL">("ALL");
  const [search, setSearch] = useState("");

  const handleStatusUpdate = (id: string, status: IssueStatus) => {
    updateStatus.mutate({ id, status });
  };

  const filteredIssues = issues?.filter(i => {
    const matchesFilter = filter === "ALL" || i.status === filter;
    const matchesSearch = i.title.toLowerCase().includes(search.toLowerCase()) || 
                         i.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  }) ?? [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Issue Management</h1>
          <p className="text-neutral-400">Review, track, and resolve citizen reports.</p>
        </div>
        <Button 
            variant="outline" 
            className="border-neutral-800 gap-2 h-11 px-6 rounded-xl"
            onClick={() => exportToCSV(issues ?? [], "civic-issues-report.csv")}
        >
            <Download className="w-4 h-4" />
            Export Data
        </Button>
      </div>

      {/* Control Bar */}
      <Card className="border-neutral-800 bg-neutral-900/40 p-4">
        <div className="flex flex-col lg:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Input 
              placeholder="Search by title or description..." 
              className="bg-neutral-950 border-neutral-800 h-11 pl-11 rounded-xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-neutral-500" />
          </div>
          <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0">
             {(["ALL", "PENDING", "IN_PROGRESS", "RESOLVED"] as const).map((s) => (
                <Button
                  key={s}
                  variant={filter === s ? "default" : "outline"}
                  size="sm"
                  className={`h-9 rounded-lg border-neutral-800 capitalize whitespace-nowrap ${filter === s ? "bg-indigo-600 text-white" : "text-neutral-400"}`}
                  onClick={() => setFilter(s)}
                >
                  {s.toLowerCase().replace("_", " ")}
                </Button>
             ))}
          </div>
        </div>
      </Card>

      {/* Issues Table */}
      <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-neutral-900/20">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-neutral-900/50 border-b border-neutral-800 text-neutral-400 text-sm font-medium">
                  <th className="px-6 py-4">Issue Details</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Reported</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {filteredIssues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-neutral-900/30 transition-colors group">
                    <td className="px-6 py-4 max-w-md">
                      <div className="font-medium text-white">{issue.title}</div>
                      <div className="text-xs text-neutral-500 truncate">{issue.description}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="secondary" className="bg-neutral-800/50 text-neutral-400 capitalize border-none font-normal">
                        {issue.category.toLowerCase()}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                       <Badge variant={issue.status === "RESOLVED" ? "success" : issue.status === "IN_PROGRESS" ? "warning" : "secondary"}>
                        {issue.status.replace("_", " ")}
                       </Badge>
                    </td>
                    <td className="px-6 py-4 text-xs text-neutral-500 whitespace-nowrap">
                      {formatDistanceToNow(new Date(issue.createdAt))} ago
                    </td>
                    <td className="px-6 py-4 text-right">
                       <div className="flex items-center justify-end gap-2">
                          <Link href={`/dashboard/admin/issue/${issue.id}`}>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-neutral-400 hover:text-white">
                               <ArrowRight className="w-4 h-4" />
                            </Button>
                          </Link>
                          {issue.status === "PENDING" && (
                            <Button 
                                size="sm" 
                                className="bg-blue-600 hover:bg-blue-500 text-xs h-8"
                                onClick={() => handleStatusUpdate(issue.id, "IN_PROGRESS")}
                            >
                               Start
                            </Button>
                          )}
                          {issue.status !== "RESOLVED" && (
                             <Button 
                                size="sm" 
                                className="bg-emerald-600 hover:bg-emerald-500 text-xs h-8"
                                onClick={() => handleStatusUpdate(issue.id, "RESOLVED")}
                             >
                               Resolve
                             </Button>
                          )}
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredIssues.length === 0 && (
             <div className="p-12 text-center text-neutral-500">
                No issues match your current filters or search query.
             </div>
          )}
        </div>
    </div>
  );
}
