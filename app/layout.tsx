import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "FlowFest — WebFlow Chat & Festival Vibes",
  description: "WebFlow chat, festival vibes, good times, launch friends! Join the community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FFF8EE] text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
