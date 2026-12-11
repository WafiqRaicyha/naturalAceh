import type { Metadata } from "next";
import React from "react";
import { SdgsOverviewPage } from "@/components/sdgs/SdgsOverviewPage";

export const metadata: Metadata = {
  title: "SDGs Impact — Natural Aceh",
  description:
    "Pemetaan 6 SDGs prioritas Natural Aceh hingga tingkat target spesifik, klasifikasi kontribusi, metodologi, dan bukti lapangan.",
};

export default function SdgsPage() {
  return <SdgsOverviewPage />;
}
