import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AgnesChat } from "@/components/agnes-chat";
import { SiteNav } from "@/components/site-nav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Life After the IEP | Georgia IDD Resources",
  description:
    "Helping Georgia families navigate adult disability services, DBHDD waivers, and life after high school for adults with intellectual and developmental disabilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SiteNav />
        {children}
        <AgnesChat />
      </body>
    </html>
  );
}
