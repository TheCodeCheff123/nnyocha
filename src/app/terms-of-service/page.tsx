import type { Metadata } from "next";
import { RedirectPage } from "@/components/RedirectPage";

export const metadata: Metadata = {
  title: "Redirecting",
  robots: { index: false, follow: true },
  alternates: { canonical: "/terms-and-conditions/" },
};

export default function Page() {
  return <RedirectPage to="/terms-and-conditions/" label="Terms & Conditions" />;
}
