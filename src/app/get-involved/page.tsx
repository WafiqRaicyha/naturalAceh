import type { Metadata } from "next";
import React from "react";
import { GetInvolvedContent } from "@/components/get-involved/GetInvolvedContent";

export const metadata: Metadata = {
  title: "Get Involved — Natural Aceh",
  description:
    "Jalur partisipasi relawan, kolaborasi riset, agenda lapangan, dan kode etik safeguarding komunitas Natural Aceh.",
};

export default function GetInvolvedPage() {
  return <GetInvolvedContent />;
}
