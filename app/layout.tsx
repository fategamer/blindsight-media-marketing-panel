import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blindsight Media Marketing",
  description: "A professional workspace for transparent digital marketing campaigns, service delivery, and reseller operations.",
  applicationName: "Blindsight Media Marketing"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}