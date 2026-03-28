import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/dashboard/sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/auth/login");
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-neutral-950 text-white selection:bg-indigo-500/30">
      {/* Sidebar (Responsive handling inside) */}
      <Sidebar 
        role={session.user.role} 
        userName={session.user.name ?? "User"} 
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative h-full">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
        
        <main className="flex-1 p-6 md:p-8 lg:p-12 relative z-10">
          {children}
        </main>
      </div>
    </div>
  );
}
