import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DashboardClient } from "./dashboard-client";
import type { Appointment } from "@/types/appointment";

// Dashboard immer frisch laden (keine statische Zwischenspeicherung)
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Sicherheitsnetz zusätzlich zur Middleware
  if (!user) {
    redirect("/admin/login");
  }

  const { data: appointments } = await supabase
    .from("appointments")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <DashboardClient
      initialAppointments={(appointments ?? []) as Appointment[]}
      userEmail={user.email ?? ""}
    />
  );
}
