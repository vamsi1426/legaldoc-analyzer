import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toaster } from "sonner"; // Need to install sonner

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LegalDoc AI - Legal Document Analyzer",
  description: "AI-powered legal document analysis, risk scoring, and comparison.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 min-h-screen flex flex-col`}>
        <AuthProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <Toaster richColors />
        </AuthProvider>
      </body>
    </html>
  );
}
