import type { Metadata } from "next";
import AccountPage from "@/components/auth/AccountPage";

export const metadata: Metadata = { title: "My account", robots: { index: false, follow: false } };
export default function Page() { return <AccountPage />; }
