"use client";

import { api } from "@/trpc/react";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Bell, CheckCircle2, MessageSquare, AlertCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function NotificationsPage() {
  const { data: notifications, isLoading, refetch } = api.notification.list.useQuery();
  const markAsRead = api.notification.markAsRead.useMutation({
    onSuccess: () => refetch(),
  });

  const handleMarkAsRead = (id: string) => {
    markAsRead.mutate({ id });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
        <p className="text-neutral-400">Stay updated on your reported issues and official responses.</p>
      </div>

      <div className="space-y-4">
        {notifications && notifications.length > 0 ? (
          notifications.map((notification) => (
            <Card key={notification.id} className={`border-neutral-800 transition-colors ${notification.read ? "bg-neutral-900/20 opacity-70" : "bg-neutral-900/50 border-l-4 border-l-indigo-500"}`}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${notification.read ? "bg-neutral-800" : "bg-indigo-500/10 text-indigo-400"}`}>
                    {notification.message.includes("resolved") ? <CheckCircle2 className="w-5 h-5" /> : 
                     notification.message.includes("comment") ? <MessageSquare className="w-5 h-5" /> : 
                     <AlertCircle className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className={`text-sm ${notification.read ? "text-neutral-400" : "text-white font-medium"}`}>
                      {notification.message}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {formatDistanceToNow(new Date(notification.createdAt))} ago
                    </p>
                  </div>
                  {!notification.read && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-xs h-8 text-indigo-400 hover:text-indigo-300"
                      onClick={() => handleMarkAsRead(notification.id)}
                    >
                      Mark as read
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="border-dashed border-neutral-800 bg-transparent p-12 text-center">
            <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-neutral-800">
              <Bell className="w-6 h-6 text-neutral-500" />
            </div>
            <CardTitle className="text-neutral-300">No notifications</CardTitle>
            <CardDescription className="text-neutral-500">
              You&apos;re all caught up! notifications about your issues will appear here.
            </CardDescription>
          </Card>
        )}
      </div>
    </div>
  );
}
