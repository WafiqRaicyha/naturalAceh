import type { Metadata } from "next";
import React from "react";
import { ReportsPageContent } from "@/components/reports/ReportsPageContent";

export const metadata: Metadata = {
  title: "Impact & Reports — Natural Aceh",
  description:
    "Ringkasan indikator dampak berbasis bukti (Baseline, Target, Actual), kerangka pengukuran dampak, dan laporan publik Natural Aceh.",
};

export default function ReportsPage() {
  return <ReportsPageContent />;
}
