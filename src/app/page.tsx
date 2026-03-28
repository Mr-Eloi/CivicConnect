import { Navbar } from "@/components/layout/navbar";
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  Mail, 
  MapPin, 
  Phone,
  Clock,
  Send,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-white selection:bg-indigo-500/30">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative px-6 pt-24 pb-32 lg:px-20 lg:pt-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -z-10 pointer-events-none" />
          
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 text-xs font-semibold mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Modern Civic Engagement Platform
            </div>
            <h1 className="text-4xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.1] animate-slide-up">
              Building <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-blue-500">Stronger Communities</span> through Transparency.
            </h1>
            <p className="text-md lg:text-xl text-neutral-400 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up delay-100">
              CivicConnect bridges the gap between citizens and local authorities, enabling seamless issue reporting and real-time resolution tracking.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-slide-up delay-200">
              <Link href="/auth/register">
                <Button className="h-14 px-10 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-lg font-bold shadow-xl shadow-indigo-600/20 group">
                  Report an Issue <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/issues">
                <Button variant="outline" className="h-14 px-10 border-neutral-800 hover:bg-neutral-900 text-neutral-300 rounded-2xl text-lg font-bold">
                  Explore Public Feed
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 px-6 lg:px-20 bg-neutral-900/20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">How It Works</h2>
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto">Your three-step path to a better-managed community. Simple, transparent, and efficient.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {/* Connector lines (desktop only) */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-linear-to-r from-transparent via-neutral-800 to-transparent -z-10" />
              
              <div className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:border-indigo-500 group-hover:-translate-y-2 transition-all duration-300">
                  <Send className="w-8 h-8 text-neutral-400 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">1. Report Issue</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Identify a civic problem like a pothole or broken streetlight. Submit a report with photos, category, and location in seconds.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:-translate-y-2 transition-all duration-300">
                  <Clock className="w-8 h-8 text-neutral-400 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">2. Real-time Tracking</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Watch as your report moves from &quot;Pending&quot; to &quot;In Progress&quot;. Receive notifications whenever an administrator updates the status.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-8 group-hover:bg-emerald-600 group-hover:border-emerald-500 group-hover:-translate-y-2 transition-all duration-300">
                  <CheckCircle2 className="w-8 h-8 text-neutral-400 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">3. Issue Resolved</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Get notified when the work is complete. Transparent accountability ensures city services are working exactly as they should.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-24 px-6 lg:px-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 aspect-square flex flex-col justify-end">
                   <Users className="w-8 h-8 text-indigo-500 mb-4" />
                   <h4 className="font-bold text-lg mb-1">Community First</h4>
                   <p className="text-neutral-500 text-xs text-balance">Built for citizens by people who care about city growth.</p>
                </div>
                <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 aspect-square flex flex-col justify-end mt-8">
                   <ShieldCheck className="w-8 h-8 text-blue-500 mb-4" />
                   <h4 className="font-bold text-lg mb-1">Public Trust</h4>
                   <p className="text-neutral-500 text-xs text-balance">Transparency and accountability at every single step.</p>
                </div>
                <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 aspect-square flex flex-col justify-end">
                   <TrendingUp className="w-8 h-8 text-emerald-500 mb-4" />
                   <h4 className="font-bold text-lg mb-1">Data Driven</h4>
                   <p className="text-neutral-500 text-xs text-balance">Helping cities optimize resources with smart analytics.</p>
                </div>
                <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 aspect-square flex flex-col justify-end mt-8">
                   <Info className="w-8 h-8 text-amber-500 mb-4" />
                   <h4 className="font-bold text-lg mb-1">Open Platform</h4>
                   <p className="text-neutral-500 text-xs text-balance">Accessible, fast, and secure for everyone in the city.</p>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-3xl lg:text-5xl font-bold leading-tight">Civic Engagement, <br/><span className="text-indigo-500">Reimagined.</span></h2>
              <p className="text-neutral-400 text-lg leading-relaxed">
                CivicConnect started with a simple belief: every citizen deserves a direct and transparent line to their local government. We build tools that make cities smarter and communities tighter.
              </p>
              <ul className="space-y-4">
                {[
                  "Eliminate manual bureaucracy and delays",
                  "Direct connection to city departments",
                  "Real-time visual tracking of public works",
                  "Open data analytics for transparency"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-neutral-300">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-indigo-500" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Button className="bg-neutral-900 text-white border border-neutral-800 hover:bg-neutral-800 px-8 rounded-xl h-12">Learn Our Story</Button>
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section id="contact" className="py-24 px-6 lg:px-20 bg-linear-to-b from-transparent to-indigo-600/5">
          <div className="max-w-6xl mx-auto">
            <div className="bg-neutral-900/40 border border-neutral-800 rounded-[3rem] p-8 lg:p-16 overflow-hidden relative">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-600/20 blur-[100px] rounded-full" />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">
                <div className="space-y-10">
                  <div>
                    <h2 className="text-3xl lg:text-5xl font-bold mb-6">Get In Touch</h2>
                    <p className="text-neutral-400">Have questions about the platform or need technical support? Our team is here to help you 24/7.</p>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-6 group cursor-pointer">
                      <div className="w-14 h-14 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Mail className="w-6 h-6 text-indigo-500" />
                      </div>
                      <div>
                        <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest mb-1">Email Us</p>
                        <p className="text-lg font-medium">info@civicconnect.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 group cursor-pointer">
                      <div className="w-14 h-14 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Phone className="w-6 h-6 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest mb-1">Call Us</p>
                        <p className="text-lg font-medium">+(250) 793 107 356</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 group cursor-pointer">
                      <div className="w-14 h-14 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <MapPin className="w-6 h-6 text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest mb-1">Visit Us</p>
                        <p className="text-lg font-medium">Makuza City Plaza, Kigali, Rwanda</p>
                      </div>
                    </div>
                  </div>
                </div>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-neutral-500 uppercase">First Name</label>
                       <input type="text" className="w-full bg-neutral-950/50 border border-neutral-800 rounded-xl px-5 h-14 focus:border-indigo-500 outline-none transition-colors" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-neutral-500 uppercase">Last Name</label>
                       <input type="text" className="w-full bg-neutral-950/50 border border-neutral-800 rounded-xl px-5 h-14 focus:border-indigo-500 outline-none transition-colors" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold text-neutral-500 uppercase">Email Address</label>
                     <input type="email" className="w-full bg-neutral-950/50 border border-neutral-800 rounded-xl px-5 h-14 focus:border-indigo-500 outline-none transition-colors" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold text-neutral-500 uppercase">Your Message</label>
                     <textarea className="w-full bg-neutral-950/50 border border-neutral-800 rounded-xl px-5 py-4 min-h-[150px] focus:border-indigo-500 outline-none transition-colors" placeholder="How can we help?"></textarea>
                  </div>
                  <Button className="w-full h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-lg font-bold">Send Message</Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-20 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tighter">
            <div className="w-7 h-7 rounded-lg bg-neutral-800 flex items-center justify-center">
              <span className="text-white text-[10px]">CC</span>
            </div>
            <span>Civic<span className="text-indigo-500">Connect</span></span>
          </div>
          <p className="text-neutral-500 text-sm">© 2024 CivicConnect Platform. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm text-neutral-400">
             <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
             <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function TrendingUp(props: React.SVGProps<SVGSVGElement>) {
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
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}
