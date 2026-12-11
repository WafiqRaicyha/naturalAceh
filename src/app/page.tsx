import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutOverview } from "@/components/home/AboutOverview";
import { ProgramHighlights } from "@/components/home/ProgramHighlights";
import { SdgHighlights } from "@/components/home/SdgHighlights";
import { ImpactSnapshot } from "@/components/home/ImpactSnapshot";
import { LatestActivities } from "@/components/home/LatestActivities";
import { PartnershipCta } from "@/components/home/PartnershipCta";
import { SectionDivider } from "@/components/ui/SectionDivider";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutOverview />
      <SectionDivider variant="line" />
      <ProgramHighlights />
      <SectionDivider variant="line" />
      <SdgHighlights />
      <ImpactSnapshot />
      <LatestActivities />
      <PartnershipCta />
    </>
  );
}
