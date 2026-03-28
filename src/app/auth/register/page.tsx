"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/trpc/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState } from "react";
import { 
  Loader2, 
  ArrowRight, 
  ShieldCheck, 
  MapPin, 
  Bell, 
  CheckCircle2,
  ChevronRight,
  Info
} from "lucide-react";

const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterInput = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const registerMutation = api.auth.register.useMutation({
    onSuccess: () => {
      router.push("/auth/login?registered=true");
    },
    onError: (err) => {
      setError(err.message);
    },
  });

  const onSubmit = (data: RegisterInput) => {
    setError(null);
    registerMutation.mutate(data);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-neutral-950 font-sans">
      {/* Left Side: Brand & Value Prop */}
      <div className="hidden lg:flex flex-col justify-between p-16 relative overflow-hidden bg-neutral-900/50 border-r border-neutral-800">
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-blue-600/10 via-transparent to-indigo-500/5 -z-10" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full -z-10" />
        
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter group">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300">
            <span className="text-white text-sm">CC</span>
          </div>
          <span className="text-white">Civic<span className="text-indigo-500">Connect</span></span>
        </Link>

        <div className="space-y-12 relative z-10">
          <div className="space-y-6">
            <h1 className="text-6xl font-black leading-[1.1] tracking-tight text-white">
              Your Voice, <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-500">
                Their Action.
              </span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-md leading-relaxed">
              Step into a new era of civic participation. Report issues, track progress, and build a better city together.
            </p>
          </div>

          <div className="space-y-8">
            <div className="p-6 rounded-4xl bg-indigo-600/10 border border-indigo-500/20 relative overflow-hidden group">
               <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-600/10 blur-3xl rounded-full" />
               <h3 className="text-2xl font-bold text-white mb-2">Why join us?</h3>
               <p className="text-neutral-400 text-sm mb-6">Experience the most advanced civic management platform ever built.</p>
               
               <div className="space-y-4">
                  {[
                    { icon: MapPin, text: "Precise geolocation for issue reporting" },
                    { icon: Bell, text: "Instant status update notifications" },
                    { icon: ShieldCheck, text: "Secure and private verified reports" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-neutral-300">
                      <item.icon className="w-4 h-4 text-indigo-400" />
                      {item.text}
                    </div>
                  ))}
               </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
               <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
                  <Info className="w-5 h-5 text-blue-400" />
               </div>
               <p className="text-xs text-neutral-500 leading-normal">
                  Administrator? All accounts are created as citizens. Contact system owner for admin privileges.
               </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm text-neutral-600 font-medium pt-8">
           <Link href="#" className="hover:text-white transition-colors">Join as Authority</Link>
           <Link href="#" className="hover:text-white transition-colors">Partner with Us</Link>
           <Link href="#" className="hover:text-white transition-colors">Help Center</Link>
        </div>
      </div>

      {/* Right Side: Register Form */}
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
            <h2 className="text-3xl font-bold tracking-tight text-white">Create Account</h2>
            <p className="text-neutral-400">Join our community and start making an impact.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-semibold text-neutral-300">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="John Doe" 
                  className="bg-neutral-900/50 border-neutral-800 h-13 px-4 rounded-xl text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none" 
                  {...register("name")} 
                />
                {errors.name && <p className="text-red-500 text-xs font-medium ml-1">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-neutral-300">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@company.com" 
                  className="bg-neutral-900/50 border-neutral-800 h-13 px-4 rounded-xl text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none" 
                  {...register("email")} 
                />
                {errors.email && <p className="text-red-500 text-xs font-medium ml-1">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" title="At least 6 characters" className="text-sm font-semibold text-neutral-300">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="Create a strong password"
                  className="bg-neutral-900/50 border-neutral-800 h-13 px-4 rounded-xl text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-600/10 transition-all outline-none" 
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
              disabled={registerMutation.isPending}
            >
              {registerMutation.isPending ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  Create Account <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
            
            <p className="text-[10px] text-neutral-600 text-center leading-relaxed">
               By creating an account, you agree to our <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
            </p>
          </form>

          <div className="pt-6 border-t border-neutral-900 text-center">
            <p className="text-sm text-neutral-500">
               Already have an account?{" "}
              <Link href="/auth/login" className="text-white hover:text-indigo-400 transition-colors font-bold ml-1">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
