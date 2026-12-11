import type { Metadata } from "next";
import React from "react";
import { ProgramsCatalog } from "@/components/programs/ProgramsCatalog";

export const metadata: Metadata = {
  title: "Our Work — Natural Aceh",
  description:
    "Jelajahi portofolio program konservasi pesisir, pemberdayaan komunitas, dan ekonomi biru berkelanjutan Natural Aceh.",
};

export default function ProgramsPage() {
  return <ProgramsCatalog />;
}
