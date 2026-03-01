import type { Metadata } from "next";
import AdminLoginClient from "./AdminLoginClient";

export const metadata: Metadata = {
  title: "Admin Login — Vii Estates",
  description: "Sign in to the Vii Estates admin dashboard",
  robots: "noindex, nofollow",
};

export default function AdminLoginPage() {
  return <AdminLoginClient />;
}
