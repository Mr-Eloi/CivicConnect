import { redirect } from "next/navigation";
import { auth } from "@/server/auth";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/auth/login");
  }

  if (session.user.role === "ADMIN") {
    redirect("/dashboard/admin");
  }

  redirect("/dashboard/citizen");
}
