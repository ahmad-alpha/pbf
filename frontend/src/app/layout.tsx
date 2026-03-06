import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClientLayout } from "@/components/ClientLayout";

const inter = Inter({ variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Pakistan Badminton Federation",
  description:
    "Official website of Pakistan Badminton Federation - Players, Coaches, Events, and Merchandise",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.variable + " bg-pbf-light text-pbf-dark antialiased"}>
        <ClientLayout>
          <Header />
          <main>
            {children}
          </main>
          <Footer />
        </ClientLayout>
      </body>
    </html>
  );
}
