"use client";

import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, TrendingUp, AlertTriangle, CheckCircle, Clock, Download, Filter, Search } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from "recharts";
import { type IssueStatus } from "@prisma/client";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { exportToCSV } from "@/lib/export";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function AdminDashboard() {
  const { data: analytics, isLoading: isAnalyticsLoading } = api.report.getAnalytics.useQuery();
  const { data: issues, isLoading: isIssuesLoading, refetch: refetchIssues } = api.issue.list.useQuery();
  const updateStatus = api.issue.updateStatus.useMutation({
    onSuccess: () => refetchIssues(),
  });

  const [filter, setFilter] = useState<IssueStatus | "ALL">("ALL");

  const COLORS = ["#6366f1", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

  const chartData = analytics?.issuesByCategory.map((item, index) => ({
    name: item.category,
    value: item._count._all,
    color: COLORS[index % COLORS.length],
  })) ?? [];

  const statusData = [
    { name: "Pending", value: analytics?.pendingIssues ?? 0, color: "#737373" },
    { name: "In Progress", value: analytics?.inProgressIssues ?? 0, color: "#f59e0b" },
    { name: "Resolved", value: analytics?.resolvedIssues ?? 0, color: "#10b981" },
  ];

  const handleStatusUpdate = (id: string, status: IssueStatus) => {
    updateStatus.mutate({ id, status });
  };

  const filteredIssues = issues?.filter(i => filter === "ALL" || i.status === filter) ?? [];

  if (isAnalyticsLoading || isIssuesLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
        <p className="text-neutral-400">Monitor and manage city-wide civic reports.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-neutral-800 bg-neutral-900/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-neutral-400">Total Issues</CardTitle>
            <TrendingUp className="w-4 h-4 text-indigo-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics?.totalIssues}</div>
            <p className="text-xs text-neutral-500 mt-1">+12% from last month</p>
          </CardContent>
        </Card>
        <Card className="border-neutral-800 bg-neutral-900/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-neutral-400">Pending</CardTitle>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics?.pendingIssues}</div>
            <p className="text-xs text-neutral-500 mt-1">Requires attention</p>
          </CardContent>
        </Card>
        <Card className="border-neutral-800 bg-neutral-900/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-neutral-400">In Progress</CardTitle>
            <Clock className="w-4 h-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics?.inProgressIssues}</div>
            <p className="text-xs text-neutral-500 mt-1">Being resolved</p>
          </CardContent>
        </Card>
        <Card className="border-neutral-800 bg-neutral-900/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-neutral-400">Resolved</CardTitle>
            <CheckCircle className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics?.resolvedIssues}</div>
            <p className="text-xs text-neutral-500 mt-1">Great work!</p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-neutral-800 bg-neutral-900/30">
          <CardHeader>
            <CardTitle>Issues by Category</CardTitle>
            <CardDescription className="text-neutral-500">Distribution across city departments</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis dataKey="name" stroke="#737373" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#737373" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                   contentStyle={{ backgroundColor: "#171717", border: "1px solid #404040", borderRadius: "8px" }}
                   itemStyle={{ color: "#fff" }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-neutral-800 bg-neutral-900/30">
          <CardHeader>
            <CardTitle>Resolution Status</CardTitle>
            <CardDescription className="text-neutral-500">Current state of all issues</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                     contentStyle={{ backgroundColor: "#171717", border: "1px solid #404040", borderRadius: "8px" }}
                  />
               </PieChart>
             </ResponsiveContainer>
             <div className="flex justify-center gap-8 text-xs text-neutral-400">
                {statusData.map((s) => (
                  <div key={s.name} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.name} ({s.value})
                  </div>
                ))}
             </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
