import type { Metadata } from "next";
import React from "react";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About Us — Natural Aceh",
  description:
    "Visi, misi, pendekatan kerja, sejarah, cakupan wilayah administratif, tim, tata kelola, dan FAQ Natural Aceh.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
