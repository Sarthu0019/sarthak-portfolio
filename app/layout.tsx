// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sarthak Mushrif | Software Engineer & Systems Architect",
  description:
    "Portfolio of Sarthak Mushrif specializing in High-Performance Distributed Systems, Database Middleware, Cloud Infrastructure, and Full-Stack Engineering.",
  keywords: [
    "Sarthak Mushrif",
    "Software Engineer",
    "Database Systems",
    "Distributed Systems",
    "IsoShard Proxy",
    "Cloud Architecture",
    "AWS",
    "Java",
    "PostgreSQL",
  ],
  authors: [{ name: "Sarthak Mushrif" }],
  openGraph: {
    title: "Sarthak Mushrif | Systems & Software Engineer",
    description:
      "Explore high-throughput database middleware projects, AWS cloud infrastructure architecture, and interactive resume tracks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#050508] text-zinc-100">
        {children}
      </body>
    </html>
  );
}