import type { Metadata } from "next";
import React from "react";
import { getCollaboratorLogos } from "@/lib/collaborators";
import { CollaboratorsContent } from "@/components/kolaborator/CollaboratorsContent";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kolaborator — Natural Aceh",
  description:
    "Kolaborator, jejaring, dan model kolaborasi donor, pemerintah, sektor swasta ESG, serta akademisi berbasis bukti bersama Natural Aceh.",
};

export default function KolaboratorPage() {
  const logos = getCollaboratorLogos();

  return <CollaboratorsContent logos={logos} />;
}
