import type { Metadata } from "next";
import React, { Suspense } from "react";
import { NewsListContent } from "@/components/news/NewsListContent";

export const metadata: Metadata = {
  title: "News & Stories — Natural Aceh",
  description:
    "Berita lapangan, cerita perubahan bersama masyarakat pesisir, agenda kegiatan, dan siaran pers resmi Natural Aceh.",
};

export default function NewsPage() {
  return (
    <Suspense fallback={<div className="na-section min-h-[60vh]" />}>
      <NewsListContent />
    </Suspense>
  );
}
