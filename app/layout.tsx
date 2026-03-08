import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Karpathy Problem — Solved with Engram",
  description:
    "Can semantic memory replace git for multi-agent research collaboration? An experimental validation using Engram v2.1.",
  openGraph: {
    title: "The Karpathy Problem — Solved with Engram",
    description:
      "Git assumes convergence. Research needs divergence. Engram provides semantic memory for multi-agent collaboration.",
    type: "article",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-gray-100 antialiased">{children}</body>
    </html>
  );
}
