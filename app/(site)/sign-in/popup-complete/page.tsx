import type { Metadata } from "next";
import { Suspense } from "react";
import PopupComplete from "@/components/auth/PopupComplete";

export const metadata: Metadata = { title: "Signing you in", robots: { index: false, follow: false } };

export default function Page() {
  return <Suspense fallback={<div className="min-h-[60vh]" />}><PopupComplete /></Suspense>;
}
