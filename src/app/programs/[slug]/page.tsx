import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { PROGRAMS_DATA, getProgramBySlug } from "@/data/programsData";
import { ProgramDetailView } from "@/components/programs/ProgramDetailView";

export function generateStaticParams() {
  return PROGRAMS_DATA.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) {
    return { title: "Program Not Found — Natural Aceh" };
  }

  return {
    title: `${program.title.en} — Our Work | Natural Aceh`,
    description: program.shortDescription.id,
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  return <ProgramDetailView program={program} />;
}
