import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { ACTIVE_SDG_NUMBERS, ALL_17_SDGS } from "@/data/sdgsData";
import { SdgDetailView } from "@/components/sdgs/SdgDetailView";

export function generateStaticParams() {
  return ACTIVE_SDG_NUMBERS.map((goal) => ({ goal: String(goal) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ goal: string }>;
}): Promise<Metadata> {
  const { goal } = await params;
  const num = Number(goal);
  const found = ALL_17_SDGS.find(
    (s) => s.number === num && (s.isPriority || s.isActive)
  );
  if (!found) {
    return { title: "SDG Not Found — Natural Aceh" };
  }

  return {
    title: `SDG ${found.number}: ${found.title.en} — SDGs Impact | Natural Aceh`,
    description: found.priorityDescription?.id ?? found.title.id,
  };
}

export default async function SdgGoalPage({
  params,
}: {
  params: Promise<{ goal: string }>;
}) {
  const { goal } = await params;
  const num = Number(goal);
  const found = ALL_17_SDGS.find(
    (s) => s.number === num && (s.isPriority || s.isActive)
  );

  if (!found) {
    notFound();
  }

  return <SdgDetailView goal={found} />;
}
