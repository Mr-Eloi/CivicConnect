"use client";

import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MessageSquare, 
  Clock, 
  ChevronRight, 
  Loader2,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";

import { Navbar } from "@/components/layout/navbar";

export default function PublicIssuesPage() {
  const { data: issues, isLoading } = api.issue.publicList.useQuery();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const filteredIssues = issues?.filter(i => {
    const matchesSearch = i.title.toLowerCase().includes(search.toLowerCase()) || 
                         i.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "ALL" || i.category === filter;
    return matchesSearch && matchesFilter;
  }) ?? [];

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12 lg:py-20 lg:px-8 space-y-12">
        <div className="space-y-4">
          <h1 className="text-4xl lg:text-6xl font-black tracking-tight">Public Issue Feed</h1>
          <p className="text-neutral-400 text-lg max-w-2xl">
            Explore and track active civic issues reported by citizens across the city. Transparency in action.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
            <input 
              type="text" 
              placeholder="Search by title, description, or category..." 
              className="w-full bg-neutral-900/50 border border-neutral-800 rounded-2xl h-14 pl-12 pr-6 outline-none focus:border-indigo-500/50 transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
             {["ALL", "ROADS", "WATER", "SANITATION", "ELECTRICITY", "PUBLIC_SAFETY"].map((cat) => (
                <Button 
                  key={cat}
                  variant={filter === cat ? "default" : "outline"}
                  className={`capitalize rounded-xl h-11 border-neutral-800 px-6 ${filter === cat ? "bg-indigo-600 border-indigo-500" : "text-neutral-400"}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat.toLowerCase().replace("_", " ")}
                </Button>
             ))}
          </div>
        </div>

        {/* List */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
            <p className="text-neutral-500 font-medium">Fetching public feed...</p>
          </div>
        ) : filteredIssues.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIssues.map((issue) => (
              <Card key={issue.id} className="bg-neutral-900/30 border-neutral-800 hover:border-neutral-700/50 transition-all group rounded-3xl sm:rounded-4xl overflow-hidden flex flex-col">
                <CardContent className="p-5 sm:p-8 flex-1 flex flex-col gap-5 sm:gap-6">
                  <div className="flex items-center justify-between gap-3">
                     <Badge variant="secondary" className="bg-neutral-800 text-neutral-400 hover:bg-neutral-800 border-none px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-normal capitalize">
                        {issue.category.toLowerCase().replace("_", " ")}
                     </Badge>
                     <Badge variant={issue.status === "RESOLVED" ? "success" : issue.status === "IN_PROGRESS" ? "warning" : "secondary"} className="border-none font-bold text-[10px] sm:text-xs">
                        {issue.status.replace("_", " ")}
                     </Badge>
                  </div>

                  <div className="space-y-2 flex-1">
                    <h3 className="text-lg sm:text-xl font-bold group-hover:text-indigo-400 transition-colors line-clamp-2">{issue.title}</h3>
                    <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed line-clamp-3">{issue.description}</p>
                  </div>

                  <div className="space-y-4 pt-5 sm:pt-6 border-t border-neutral-800">
                    <div className="flex items-center justify-between text-[10px] sm:text-xs text-neutral-500 font-medium tracking-tight">
                       <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {formatDistanceToNow(new Date(issue.createdAt))} ago</span>
                       <span className="flex items-center gap-1.5"><MessageSquare className="w-3 h-3" /> {(issue as { comments?: unknown[] }).comments?.length ?? 0} Comments</span>
                    </div>

                    <Link href={`/issues/${issue.id}`} className="block">
                      <Button className="w-full bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl h-10 sm:h-11 text-xs sm:text-sm gap-2 border border-neutral-700/50">
                        View Details <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center space-y-4">
            <AlertCircle className="w-12 h-12 text-neutral-700 mx-auto" />
            <h3 className="text-xl font-bold text-neutral-300">No issues found</h3>
            <p className="text-neutral-500 text-sm">Maybe try a different search or filter?</p>
          </div>
        )}
      </main>
    </div>
  );
}
