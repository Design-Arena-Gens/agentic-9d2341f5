import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cool Lab",
  description:
    "A futuristic playground of ideas, crafted with motion, sound, and delightful interactions.",
  openGraph: {
    title: "Cool Lab",
    description:
      "Dive into a playground of speculative concepts and interactive prototypes.",
    url: "https://agentic-9d2341f5.vercel.app",
    images: [
      {
        url: "https://images.unsplash.com/photo-1487412720507-3abecccaf614?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Cool Lab preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Cool Lab",
    description:
      "A futuristic playground of ideas, crafted with motion, sound, and delightful interactions."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
