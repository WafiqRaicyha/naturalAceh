import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ContactPageContent } from "@/components/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact — Natural Aceh",
  description:
    "Hubungi tim resmi Natural Aceh di Banda Aceh untuk kemitraan program, pendanaan, kolaborasi riset, permintaan media, atau relawan.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="na-section min-h-[60vh]" />}>
      <ContactPageContent />
    </Suspense>
  );
}
