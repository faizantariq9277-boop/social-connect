import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Social Connect",
  description: "Connect, share and discover.",
  manifest: "/manifest.webmanifest"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
