import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alex's Handyman Service | Ceres & Modesto's Detail-First Handyman",
  description:
    "Alex's Handyman — 20 perfect 5-star reviews. Plumbing, electrical, gutters, painting, and more. Meticulous work, fair pricing, rain or shine. Serving Ceres & Modesto, CA.",
  openGraph: {
    title: "Alex's Handyman Service | Ceres & Modesto, CA",
    description:
      "20 perfect reviews. Attention to detail. Quick response. Rain or shine — Mon–Sat.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
