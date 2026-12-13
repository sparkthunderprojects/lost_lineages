import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (<><a className="skip" href="#main">Skip to content</a><Header /><main id="main" className="sm">{children}</main><Footer /></>);
}
