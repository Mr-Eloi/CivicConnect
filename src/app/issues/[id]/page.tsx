"use client";

import { api } from "@/trpc/react";
import { use } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  User as UserIcon, 
  MessageSquare, 
  Send, 
  Loader2,
  AlertTriangle,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { useSession } from "next-auth/react";

import { Navbar } from "@/components/layout/navbar";

export default function PublicIssueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: session } = useSession();
  const { data: issue, isLoading, refetch } = api.issue.getById.useQuery({ id });
  
  const [content, setContent] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [success, setSuccess] = useState(false);

  const addComment = api.issue.addComment.useMutation({
    onSuccess: () => {
      setContent("");
      setAuthorName("");
      setSuccess(true);
      void refetch();
      setTimeout(() => setSuccess(false), 3000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void addComment.mutate({ issueId: id, content, authorName });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center gap-4 text-white">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
        <p className="text-neutral-500">Loading issue details...</p>
      </div>
    );
  }

  if (!issue) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center gap-6 text-white text-center p-6">
        <AlertTriangle className="w-16 h-16 text-red-500/50" />
        <div className="space-y-2">
          <h2 className="text-3xl font-bold">Issue not found</h2>
          <p className="text-neutral-500">The issue you are looking for does not exist or has been removed.</p>
        </div>
        <Link href="/issues">
          <Button className="bg-neutral-800 hover:bg-neutral-700 rounded-xl px-10 h-14 font-bold">Back to Feed</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-12 lg:py-20">
        <Link href="/issues" className="flex items-center gap-3 text-neutral-500 hover:text-white transition-colors group mb-12">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-xs uppercase tracking-widest text-neutral-600 group-hover:text-neutral-400">Back to Public Feed</span>
        </Link>
        <div className="flex items-center justify-between mb-8 gap-4">
           <h1 className="text-3xl lg:text-5xl font-black tracking-tight leading-tight">{issue.title}</h1>
           <Badge variant={issue.status === "RESOLVED" ? "success" : issue.status === "IN_PROGRESS" ? "warning" : "secondary"} className="h-8 px-5 rounded-full border-none">
              {issue.status.replace("_", " ")}
           </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            {issue.imageUrl && (
              <div className="aspect-video rounded-[3rem] overflow-hidden border border-neutral-800 group relative">
                <Image src={issue.imageUrl} alt={issue.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent pointer-events-none" />
              </div>
            )}

            <div className="space-y-6">
              <h2 className="text-xl font-bold flex items-center gap-3">
                 <div className="w-1.5 h-6 bg-indigo-600 rounded-full" />
                 Report Description
              </h2>
              <p className="text-neutral-400 text-lg leading-relaxed whitespace-pre-wrap">
                {issue.description}
              </p>
            </div>

            {/* Comments Section */}
            <div className="space-y-8 pt-10 border-t border-neutral-900">
               <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold flex items-center gap-3">
                    <MessageSquare className="w-6 h-6 text-indigo-400" />
                    Community Comments ({issue.comments.length})
                  </h2>
               </div>

               {/* Comment Form */}
               <Card className="bg-neutral-900/40 border-neutral-800 rounded-4xl p-4 lg:p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                       {!session && (
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-neutral-500 uppercase ml-1">Your Name (Optional)</label>
                            <Input 
                              placeholder="Anonymous Navigator" 
                              className="bg-neutral-950 border-neutral-800 px-5 h-12 rounded-xl"
                              value={authorName}
                              onChange={(e) => setAuthorName(e.target.value)}
                            />
                         </div>
                       )}
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-neutral-500 uppercase ml-1">{session ? "Share your feedback" : "Your comment"}</label>
                          <Textarea 
                            placeholder="Add your voice to this report..." 
                            className="bg-neutral-950 border-neutral-800 p-5 rounded-2xl min-h-[120px] focus:ring-4 focus:ring-indigo-600/10 transition-all"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                          />
                       </div>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                       <p className="text-[10px] text-neutral-600 leading-tight italic">
                          {session ? `Posting as ${session.user.name}` : "You are posting anonymously. Join CivicConnect for a verified voice."}
                       </p>
                       <Button 
                        disabled={addComment.isPending}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-10 h-12 gap-2 group w-full sm:w-auto"
                       >
                         {addComment.isPending ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <><Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> Post Comment</>}
                       </Button>
                    </div>
                    {success && (
                       <p className="text-emerald-500 text-sm font-medium flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-2">
                          <CheckCircle2 className="w-4 h-4" /> Comment posted successfully!
                       </p>
                    )}
                  </form>
               </Card>

               {/* Comments List */}
               <div className="space-y-6">
                  {issue.comments && issue.comments.length > 0 ? (
                    issue.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-4 group">
                        <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center shrink-0 text-xs font-bold ring-1 ring-neutral-700">
                           {comment.user?.name?.[0] ?? comment.authorName?.[0] ?? "A"}
                        </div>
                        <div className="space-y-1.5 flex-1 min-w-0">
                           <div className="flex items-center gap-3">
                              <span className="font-bold text-sm text-white">
                                 {comment.user?.name ?? comment.authorName ?? "Anonymous"}
                              </span>
                              <span className="text-[10px] text-neutral-600">•</span>
                              <span className="text-[10px] text-neutral-500">{formatDistanceToNow(new Date(comment.createdAt))} ago</span>
                           </div>
                           <p className="text-sm text-neutral-400 leading-relaxed bg-neutral-900/20 p-4 rounded-2xl rounded-tl-none border border-neutral-800 group-hover:border-neutral-700 transition-colors">
                              {comment.content}
                           </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-neutral-600 space-y-2">
                       <MessageSquare className="w-10 h-10 mx-auto opacity-20" />
                       <p className="text-sm">No comments yet. Be the first to add one!</p>
                    </div>
                  )}
               </div>
            </div>
          </div>

          <div className="space-y-8">
             <Card className="bg-neutral-900/40 border-neutral-800 rounded-4xl p-8 shadow-sm">
                <h3 className="text-lg font-bold mb-6">Issue Context</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-indigo-500" />
                     </div>
                     <div>
                        <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest mb-1">Location</p>
                        <p className="text-sm font-medium">{issue.location ?? "Location not provided"}</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                        <Calendar className="w-5 h-5 text-emerald-500" />
                     </div>
                     <div>
                        <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest mb-1">Reported</p>
                        <p className="text-sm font-medium">{new Date(issue.createdAt).toLocaleDateString()}</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                        <UserIcon className="w-5 h-5 text-blue-500" />
                     </div>
                     <div>
                        <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest mb-1">Citizen</p>
                        <p className="text-sm font-medium">{issue.user?.name ?? "Anonymous"}</p>
                     </div>
                  </div>
                </div>
             </Card>

             <Card className="bg-indigo-600/10 border border-indigo-500/20 rounded-4xl p-8 overflow-hidden relative">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-600/10 blur-3xl rounded-full" />
                <h3 className="text-lg font-bold mb-4">Official Status</h3>
                <div className="space-y-4 relative z-10">
                   <div className="p-4 bg-neutral-950/50 rounded-2xl border border-neutral-800">
                      <p className="text-xs text-neutral-500 mb-2">Current Phase</p>
                      <Badge className="bg-indigo-600/20 text-indigo-400 border-none capitalize">{issue.status.toLowerCase().replace("_", " ")}</Badge>
                   </div>
                   <p className="text-xs text-neutral-500 leading-relaxed italic">
                      Official resolutions are published directly by city administrators upon completion of work.
                   </p>
                </div>
             </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
