"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState, Suspense } from "react";
import { 
  Loader2, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Users,
  MessageSquare,
  ChevronRight
} from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginInput = z.infer<typeof loginSchema>;

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const registered = searchParams.get("registered") === "true";
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setLoading(true);
    setError(null);
    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-neutral-950 font-sans">
      {/* Left Side: Brand & Value Prop */}
      <div className="hidden lg:flex flex-col justify-between p-16 relative overflow-hidden bg-neutral-900/50 border-r border-neutral-800">
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-indigo-600/10 via-transparent to-blue-500/5 -z-10" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full -z-10" />
        
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter group">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300">
            <span className="text-white text-sm">CC</span>
          </div>
          <span className="text-white">Civic<span className="text-indigo-500">Connect</span></span>
        </Link>

        <div className="space-y-12 relative z-10">
          <div className="space-y-6">
            <h1 className="text-6xl font-black leading-[1.1] tracking-tight text-white">
              Empowering <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-blue-500">
                Better Cities.
              </span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-md leading-relaxed">
              Join thousands of citizens making their communities safer, cleaner, and more transparent every single day.
            </p>
          </div>

          <div className="space-y-6">
            {[
              { icon: ShieldCheck, title: "Verified Reports", desc: "Transparent tracking from submission to resolution.", color: "text-emerald-500", bg: "bg-emerald-500/10" },
              { icon: Zap, title: "Fast Action", desc: "Direct connection to city departments and quick response.", color: "text-amber-500", bg: "bg-amber-500/10" },
              { icon: Users, title: "Public Accountability", desc: "Real-time updates and public feedback loops.", color: "text-blue-500", bg: "bg-blue-500/10" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 group">
                <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center shrink-0 border border-white/5 transition-transform group-hover:scale-110`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">{item.title}</h3>
                  <p className="text-sm text-neutral-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-neutral-600 font-medium pt-8">
           <Link href="#" className="hover:text-white transition-colors">Documentation</Link>
           <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
           <Link href="#" className="hover:text-white transition-colors">Contact Support</Link>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex items-center justify-center p-8 lg:p-16 relative">
        <div className="lg:hidden absolute top-8 left-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white text-xs">CC</span>
            </div>
            <span>CivicConnect</span>
          </Link>
        </div>

        <div className="w-full max-w-[420px] space-y-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-white">Welcome back</h2>
            <p className="text-neutral-400">Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {registered && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-500 text-sm flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
                <CheckCircle2 className="w-5 h-5 shrink-0" /> 
                <span>Success! Your account is ready. Log in to continue.</span>
              </div>
            )}
            
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-neutral-300">Email Address</Label>
                <div className="relative group">
                   <Input 
                    id="email" 
                    type="email" 
                    placeholder="name@company.com" 
                    className="bg-neutral-950 border-neutral-800 h-13 px-4 rounded-xl text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none" 
                    {...register("email")} 
                   />
                </div>
                {errors.email && <p className="text-red-500 text-xs font-medium ml-1">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-semibold text-neutral-300">Password</Label>
                  <Link href="#" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium">Forgot password?</Link>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••"
                  className="bg-neutral-950 border-neutral-800 h-13 px-4 rounded-xl text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none" 
                  {...register("password")} 
                />
                {errors.password && <p className="text-red-500 text-xs font-medium ml-1">{errors.password.message}</p>}
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-sm flex items-center gap-3 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white h-13 rounded-2xl text-lg font-bold shadow-xl shadow-indigo-600/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  Sign In <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>

          <div className="pt-6 border-t border-neutral-900 text-center">
            <p className="text-sm text-neutral-500">
              Don&apos;t have an account?{" "}
              <Link href="/auth/register" className="text-white hover:text-indigo-400 transition-colors font-bold ml-1">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
