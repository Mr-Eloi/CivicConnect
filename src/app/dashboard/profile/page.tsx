"use client";

import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, User, Lock, Trash2, ShieldAlert, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSession, signOut } from "next-auth/react";

const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function ProfilePage() {
  const { update: updateSession } = useSession();
  const { data: user, isLoading, refetch } = api.user.getMe.useQuery();
  
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateProfile = api.user.updateProfile.useMutation({
    onSuccess: async () => {
      setProfileSuccess(true);
      await refetch();
      await updateSession();
      setTimeout(() => setProfileSuccess(false), 3000);
    },
    onError: (e) => setError(e.message),
  });

  const changePassword = api.user.changePassword.useMutation({
    onSuccess: () => {
      setPasswordSuccess(true);
      passwordForm.reset();
      setTimeout(() => setPasswordSuccess(false), 3000);
    },
    onError: (e) => setError(e.message),
  });

  const deleteAccount = api.user.deleteSelf.useMutation({
    onSuccess: () => {
      void signOut({ callbackUrl: "/" });
    },
  });

  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    values: {
      name: user?.name ?? "",
      email: user?.email ?? "",
    },
  });

  const passwordForm = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Account Settings</h1>
        <p className="text-neutral-400">Manage your profile, security, and account preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Profile Info */}
        <Card className="border-neutral-800 bg-neutral-900/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-400" />
              General Information
            </CardTitle>
            <CardDescription>Update your personal details.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={profileForm.handleSubmit((data) => updateProfile.mutate(data))} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  {...profileForm.register("name")} 
                  className="bg-neutral-950 border-neutral-800"
                />
                {profileForm.formState.errors.name && (
                  <p className="text-xs text-red-500">{profileForm.formState.errors.name.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  {...profileForm.register("email")} 
                  className="bg-neutral-950 border-neutral-800"
                />
                {profileForm.formState.errors.email && (
                  <p className="text-xs text-red-500">{profileForm.formState.errors.email.message}</p>
                )}
              </div>
              <Button 
                type="submit" 
                className="w-full bg-indigo-600 hover:bg-indigo-500"
                disabled={updateProfile.isPending}
              >
                {updateProfile.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Changes"}
              </Button>
              {profileSuccess && <p className="text-sm text-emerald-500 text-center">Profile updated successfully!</p>}
            </form>
          </CardContent>
        </Card>

        {/* Security / Password */}
        <Card className="border-neutral-800 bg-neutral-900/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-400" />
              Security
            </CardTitle>
            <CardDescription>Change your password.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={passwordForm.handleSubmit((data) => changePassword.mutate(data))} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input 
                  id="currentPassword" 
                  type="password"
                  {...passwordForm.register("currentPassword")} 
                  className="bg-neutral-950 border-neutral-800"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input 
                  id="newPassword" 
                  type="password"
                  {...passwordForm.register("newPassword")} 
                  className="bg-neutral-950 border-neutral-800"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input 
                  id="confirmPassword" 
                  type="password"
                  {...passwordForm.register("confirmPassword")} 
                  className="bg-neutral-950 border-neutral-800"
                />
              </div>
              <Button 
                type="submit" 
                variant="outline"
                className="w-full border-neutral-800 hover:bg-neutral-800"
                disabled={changePassword.isPending}
              >
                {changePassword.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update Password"}
              </Button>
              {passwordSuccess && <p className="text-sm text-emerald-500 text-center">Password changed successfully!</p>}
              {passwordForm.formState.errors.confirmPassword && (
                 <p className="text-xs text-red-500 text-center">{passwordForm.formState.errors.confirmPassword.message}</p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Danger Zone */}
      <Card className="border-red-900/50 bg-red-900/5">
        <CardHeader>
          <CardTitle className="text-red-500 flex items-center gap-2">
            <Trash2 className="w-5 h-5" />
            Danger Zone
          </CardTitle>
          <CardDescription className="text-red-900/80">Permanently delete your account and all associated data.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-sm text-neutral-300 font-medium">Are you sure you want to leave?</p>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Deleting your account is permanent. This will remove your access to all reported issues, notifications, and administrative privileges. This action cannot be undone.
            </p>
          </div>
          <Button 
            variant="destructive" 
            className="shrink-0 bg-red-600 hover:bg-red-500 px-8 h-12 rounded-xl flex items-center gap-2"
            onClick={() => {
              if (confirm("Are you absolutely sure you want to delete your account? This will permanently erase all your data and access.")) {
                void deleteAccount.mutate();
              }
            }}
            disabled={deleteAccount.isPending}
          >
            {deleteAccount.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <><ShieldAlert className="w-4 h-4" /> Delete My Account</>}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <div className="bg-red-900/20 border border-red-900/50 p-4 rounded-xl flex items-start gap-4">
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
          <p className="text-sm text-red-500">{error}</p>
        </div>
      )}
    </div>
  );
}
