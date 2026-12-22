"use client";

import useAuthStore from "@/store/authStore";
import CustomerDashboard from "./CustomerDashboard";
import ArtisanDashboard from "./ArtisanDashboard";
import AdminDashboard from "./AdminDashboard";
function Dashboard() {
  const role = useAuthStore((state) => state.user?.role ?? "customer");

  if (role === "artisan") return <ArtisanDashboard />;
  if (role === "admin" || role === "super_admin") return <AdminDashboard />;

  return <CustomerDashboard />;
}

export default Dashboard;
