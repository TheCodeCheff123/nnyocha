import type { Metadata } from "next";
import { RedirectPage } from "@/components/RedirectPage";

export const metadata: Metadata = {
  title: "Redirecting",
  robots: { index: false, follow: true },
  alternates: { canonical: "/privacy-policy/" },
};

export default function Page() {
  return <RedirectPage to="/privacy-policy/" label="Privacy Policy" />;
}
