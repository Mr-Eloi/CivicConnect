"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronRight, ArrowRight } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const NavLinks = () => (
    <>
      <Link href="/#how-it-works" onClick={() => setIsOpen(false)} className="hover:text-indigo-400 transition-colors">How it Works</Link>
      <Link href="/issues" onClick={() => setIsOpen(false)} className="hover:text-indigo-400 transition-colors">Public Feed</Link>
      <Link href="/#about" onClick={() => setIsOpen(false)} className="hover:text-indigo-400 transition-colors">About Us</Link>
      <Link href="/#contact" onClick={() => setIsOpen(false)} className="hover:text-indigo-400 transition-colors">Contact</Link>
    </>
  );

  return (
    <nav className="flex items-center justify-between px-6 py-6 lg:px-20 border-b border-neutral-900 sticky top-0 bg-neutral-950/80 backdrop-blur-md z-50">
      <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter group">
        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform">
          <span className="text-white text-sm">CC</span>
        </div>
        <span>Civic<span className="text-indigo-500">Connect</span></span>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
        <NavLinks />
      </div>

      {/* Desktop CTA */}
      <div className="hidden md:flex items-center gap-4">
        <Link href="/auth/login">
          <Button variant="ghost" className="text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-xl px-6 h-11">Log In</Button>
        </Link>
        <Link href="/auth/register">
          <Button className="bg-white text-black hover:bg-neutral-200 font-bold px-8 rounded-xl shadow-lg shadow-white/5 h-11 transition-all">Get Started</Button>
        </Link>
      </div>

      {/* Mobile Toggle */}
      <Button 
        variant="ghost" 
        size="icon" 
        className="md:hidden text-neutral-400 hover:bg-neutral-900 rounded-xl"
        onClick={() => setIsOpen(true)}
      >
        <Menu className="w-7 h-7" />
      </Button>

      {/* Mobile Modal/Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-neutral-950/90 backdrop-blur-2xl" />
          <div className="absolute inset-0 bg-linear-to-b from-indigo-500/5 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative h-full flex flex-col p-8">
            <div className="flex items-center justify-between mb-16">
               <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
                  <span className="text-white text-sm">CC</span>
                </div>
                <span>CivicConnect</span>
              </Link>
              <button 
                className="p-3 rounded-2xl bg-neutral-900 border border-neutral-800 text-neutral-400"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col gap-8 text-3xl font-black tracking-tight text-white">
               <Link href="/#how-it-works" onClick={() => setIsOpen(false)} className="hover:text-indigo-500 flex items-center justify-between group">
                  How it Works <ChevronRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-2" />
               </Link>
               <Link href="/issues" onClick={() => setIsOpen(false)} className="hover:text-indigo-500 flex items-center justify-between group">
                  Public Feed <ChevronRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-2" />
               </Link>
               <Link href="/#about" onClick={() => setIsOpen(false)} className="hover:text-indigo-500 flex items-center justify-between group">
                  About Us <ChevronRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-2" />
               </Link>
               <Link href="/#contact" onClick={() => setIsOpen(false)} className="hover:text-indigo-500 flex items-center justify-between group">
                  Contact <ChevronRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-2" />
               </Link>
            </nav>

            <div className="pt-10 space-y-4">
               <Link href="/auth/register" onClick={() => setIsOpen(false)} className="block">
                  <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl h-16 text-xl font-bold shadow-xl shadow-indigo-600/20 group">
                    Get Started <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </Button>
               </Link>
               <Link href="/auth/login" onClick={() => setIsOpen(false)} className="block">
                  <Button variant="outline" className="w-full border-neutral-800 hover:bg-neutral-900 text-neutral-400 hover:text-white rounded-2xl h-16 text-lg font-bold">
                    Sign In to Account
                  </Button>
               </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
