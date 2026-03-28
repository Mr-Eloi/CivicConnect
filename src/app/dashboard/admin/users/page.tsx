"use client";

import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Shield, User as UserIcon, Trash2, ShieldCheck, ShieldAlert } from "lucide-react";
import { type UserRole } from "@prisma/client";
import { useState } from "react";

export default function UserManagementPage() {
  const { data: users, isLoading, refetch } = api.user.list.useQuery();
  const toggleRole = api.user.toggleRole.useMutation({
    onSuccess: () => refetch(),
  });
  const deleteUser = api.user.delete.useMutation({
    onSuccess: () => refetch(),
  });

  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleToggle = (id: string, currentRole: UserRole) => {
    const newRole = currentRole === "ADMIN" ? "CITIZEN" : "ADMIN";
    toggleRole.mutate({ id, role: newRole });
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      deleteUser.mutate({ id });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
        <p className="text-neutral-400">Promote users to administrators or manage account access.</p>
      </div>

      <Card className="border-neutral-800 bg-neutral-900/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-neutral-900/50 border-b border-neutral-800 text-neutral-400 text-sm font-medium">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {users?.map((user) => (
                <tr key={user.id} className="hover:bg-neutral-900/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-bold text-neutral-300">
                        {user.name?.[0]?.toUpperCase() ?? "U"}
                      </div>
                      <div>
                        <div className="font-medium text-white">{user.name}</div>
                        <div className="text-xs text-neutral-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={user.role === "ADMIN" ? "warning" : "secondary"} className="gap-1.5 font-medium">
                      {user.role === "ADMIN" ? (
                        <ShieldCheck className="w-3 h-3" />
                      ) : (
                        <UserIcon className="w-3 h-3" />
                      )}
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className={`h-8 gap-2 ${user.role === "ADMIN" ? "text-amber-500 hover:text-amber-400 hover:bg-amber-500/10" : "text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10"}`}
                        onClick={() => handleToggle(user.id, user.role)}
                        disabled={toggleRole.isPending}
                      >
                        {user.role === "ADMIN" ? (
                          <>
                            <ShieldAlert className="w-4 h-4" /> Demote
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="w-4 h-4" /> Promote
                          </>
                        )}
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-8 w-8 text-neutral-500 hover:text-red-500 hover:bg-red-500/10 p-0"
                        onClick={() => handleDelete(user.id)}
                        disabled={deleteUser.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      {!users || users.length === 0 && (
         <div className="text-center py-20 border border-dashed border-neutral-800 rounded-2xl">
            <p className="text-neutral-500">No users found in the system.</p>
         </div>
      )}
    </div>
  );
}
