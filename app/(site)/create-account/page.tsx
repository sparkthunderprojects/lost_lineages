import type { Metadata } from "next";
import { Suspense } from "react";
import AuthPage from "@/components/auth/AuthPage";

export const metadata: Metadata = { title: "Create account", robots: { index: false, follow: true } };

export default function Page() {
  return <Suspense fallback={<div className="min-h-[60vh]" />}><AuthPage mode="create" /></Suspense>;
}
