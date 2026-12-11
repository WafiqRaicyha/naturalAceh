"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isInternalAdmin = pathname.startsWith("/portal-internal-na");

  if (isInternalAdmin) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#334155]">
        {children}
      </div>
    );
  }

  return (
    <>
      <SkipToContent />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="scroll-mt-16 outline-none lg:scroll-mt-20">
        {children}
      </main>
      <Footer />
    </>
  );
}
