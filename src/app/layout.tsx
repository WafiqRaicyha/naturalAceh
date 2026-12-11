import type { Metadata } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { NewsContentProvider } from "@/context/NewsContentContext";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import { PublicShell } from "@/components/layout/PublicShell";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Natural Aceh — Nature. People. Impact.",
  description:
    "Website Transformation & SDGs Impact Platform Natural Aceh. Local Action, Global Impact Through the SDGs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-[var(--color-surface-cream)] text-[var(--color-text-body)] antialiased">
        <LanguageProvider defaultLanguage="id">
          <NewsContentProvider>
            <AdminAuthProvider>
              <PublicShell>{children}</PublicShell>
            </AdminAuthProvider>
          </NewsContentProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
