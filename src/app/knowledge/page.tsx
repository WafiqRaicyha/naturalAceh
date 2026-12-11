import type { Metadata } from "next";
import React from "react";
import { KnowledgeHubContent } from "@/components/knowledge/KnowledgeHubContent";

export const metadata: Metadata = {
  title: "Knowledge Hub — Natural Aceh",
  description:
    "Pusat diseminasi penelitian, publikasi, policy brief, studi kasus, dan panduan konservasi pesisir Natural Aceh.",
};

export default function KnowledgeHubPage() {
  return <KnowledgeHubContent />;
}
