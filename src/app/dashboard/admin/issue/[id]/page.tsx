"use client";

import { api } from "@/trpc/react";
import { use } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, MapPin, Calendar, User, Tag, MessageSquare, CheckCircle, Clock } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { type IssueStatus } from "@prisma/client";

export default function AdminIssueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: issues, refetch } = api.issue.list.useQuery();
  const issue = issues?.find(i => i.id === id);

  const updateStatus = api.issue.updateStatus.useMutation({
    onSuccess: () => refetch(),
  });

  const handleStatusUpdate = (status: IssueStatus) => {
    updateStatus.mutate({ id, status });
  };

  if (!issue) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-neutral-400">Issue not found or loading...</p>
        <Link href="/dashboard">
          <Button variant="outline" className="border-neutral-800">Go Back</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="text-neutral-400 h-9 w-9 border border-neutral-800 rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight truncate flex-1">{issue.title}</h1>
        <Badge variant={issue.status === "RESOLVED" ? "success" : issue.status === "IN_PROGRESS" ? "warning" : "secondary"} className="h-7 px-4">
          {issue.status.replace("_", " ")}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-neutral-800 bg-neutral-900/50 min-h-[300px]">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Issue Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-neutral-300 leading-relaxed whitespace-pre-wrap">
                {issue.description}
              </p>
            </CardContent>
             {issue.imageUrl && (
              <div className="px-6 pb-6">
                <div className="aspect-video rounded-xl bg-neutral-950 border border-neutral-800 overflow-hidden">
                   <img src={issue.imageUrl} alt={issue.title} className="w-full h-full object-cover" />
                </div>
              </div>
            )}
          </Card>

          <Card className="border-neutral-800 bg-neutral-900/30">
             <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-400" />
                Admin Actions & History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="flex flex-wrap gap-4">
                  {issue.status === "PENDING" && (
                    <Button 
                      className="bg-blue-600 hover:bg-blue-500 gap-2"
                      onClick={() => handleStatusUpdate("IN_PROGRESS")}
                    >
                      <Clock className="w-4 h-4" /> Start Resolution
                    </Button>
                  )}
                  {issue.status !== "RESOLVED" && (
                    <Button 
                      className="bg-emerald-600 hover:bg-emerald-500 gap-2"
                      onClick={() => handleStatusUpdate("RESOLVED")}
                    >
                      <CheckCircle className="w-4 h-4" /> Mark as Resolved
                    </Button>
                  )}
                  <Button variant="outline" className="border-neutral-800">Add Internal Note</Button>
               </div>
               
               <div className="border-t border-neutral-800 pt-6">
                  <p className="text-sm text-neutral-400 italic">No notes or updates recorded yet.</p>
               </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-neutral-800 bg-neutral-900/50">
            <CardHeader>
              <CardTitle className="text-lg">Metadata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Tag className="w-4 h-4 text-neutral-500" />
                <span className="text-neutral-400">Category:</span>
                <span className="text-white font-medium">{issue.category}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="w-4 h-4 text-neutral-500" />
                <span className="text-neutral-400">Reported:</span>
                <span className="text-white font-medium">{format(new Date(issue.createdAt), "PPP")}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-neutral-500" />
                <span className="text-neutral-400">Location:</span>
                <span className="text-white font-medium">{issue.location ?? "Not specified"}</span>
              </div>
              <div className="flex items-center gap-3 text-sm border-t border-neutral-800 pt-4">
                <User className="w-4 h-4 text-neutral-500" />
                <span className="text-neutral-400">Reporter:</span>
                <span className="text-white font-medium">{issue.user?.name ?? "Anonymous"}</span>
              </div>
              <div className="text-xs text-neutral-600 font-mono mt-4">
                ID: {issue.id}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
