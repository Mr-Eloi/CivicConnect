"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  LogOut, 
  LayoutDashboard, 
  FileText, 
  Bell, 
  User, 
  Globe, 
  Menu, 
  X
} from "lucide-react";
import { signOut } from "next-auth/react";

interface SidebarProps {
  role: string;
  userName: string;
}

export function Sidebar({ role, userName }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const NavLinks = () => (
    <>
      <Link 
        href={role === "ADMIN" ? "/dashboard/admin" : "/dashboard/citizen"} 
        onClick={() => setIsOpen(false)}
        className="flex items-center gap-3 px-4 py-3 rounded-2xl text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all group"
      >
        <LayoutDashboard className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span className="font-medium">{role === "ADMIN" ? "System Overview" : "Dashboard"}</span>
      </Link>
      
      {role === "ADMIN" && (
        <>
          <Link 
            href="/dashboard/admin/issues" 
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all group"
          >
            <FileText className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Manage Issues</span>
          </Link>
          <Link 
            href="/dashboard/admin/users" 
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all group"
          >
            <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Manage Users</span>
          </Link>
        </>
      )}

      <Link 
        href="/dashboard/notifications" 
        onClick={() => setIsOpen(false)}
        className="flex items-center gap-3 px-4 py-3 rounded-2xl text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all group"
      >
        <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span className="font-medium">Notifications</span>
      </Link>

      <Link 
        href="/issues" 
        onClick={() => setIsOpen(false)}
        className="flex items-center gap-3 px-4 py-3 rounded-2xl text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all group"
      >
        <Globe className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span className="font-medium">Public Feed</span>
      </Link>

      <Link 
        href="/dashboard/profile" 
        onClick={() => setIsOpen(false)}
        className="flex items-center gap-3 px-4 py-3 rounded-2xl text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all group"
      >
        <Settings className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span className="font-medium">Account Settings</span>
      </Link>
    </>
  );

  return (
    <>
      {/* Mobile Header Trigger */}
      <header className="md:hidden h-20 flex items-center justify-between px-6 border-b border-neutral-800 bg-neutral-950/50 backdrop-blur-xl sticky top-0 z-40 w-full">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tighter">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white text-[10px]">CC</span>
          </div>
          <span className="text-lg">Civic<span className="text-indigo-500">Connect</span></span>
        </Link>
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-neutral-400 hover:bg-neutral-900 rounded-xl"
          onClick={() => setIsOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </Button>
      </header>

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-72 flex-col border-r border-neutral-800 bg-neutral-950 sticky top-0 h-screen">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter group">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform">
              <span className="text-white text-sm">CC</span>
            </div>
            <span>Civic<span className="text-indigo-500">Connect</span></span>
          </Link>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-4">
          <NavLinks />
        </nav>

        <div className="p-6 border-t border-neutral-900 space-y-4">
          <div className="flex items-center gap-4 px-4 py-3 rounded-2xl bg-neutral-900/50 border border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/10 flex items-center justify-center text-sm font-bold text-indigo-400 border border-indigo-500/20">
              {userName?.[0]?.toUpperCase() ?? "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate text-white">{userName}</p>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-black">{role}</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-neutral-500 hover:text-red-400 hover:bg-red-400/10 gap-3 rounded-2xl h-12"
            onClick={() => signOut({ callbackUrl: "/auth/login" })}
          >
            <LogOut className="w-5 h-5" />
            <span className="font-bold">Sign Out</span>
          </Button>
        </div>
      </aside>

      {/* Sidebar Overlay - Mobile */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <aside className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-neutral-950 border-l border-neutral-800 flex flex-col pt-20 pb-8 px-6 animate-in slide-in-from-right duration-300">
            <button 
              className="absolute top-6 right-6 p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
            <nav className="flex-1 space-y-2">
              <NavLinks />
            </nav>
            <div className="pt-8 border-t border-neutral-900">
               <Button 
                variant="ghost" 
                className="w-full justify-start text-neutral-500 hover:text-red-400 hover:bg-red-400/10 gap-4 rounded-2xl h-14"
                onClick={() => signOut({ callbackUrl: "/auth/login" })}
              >
                <LogOut className="w-5 h-5" />
                <span className="font-bold">Sign Out</span>
              </Button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

function Settings(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
