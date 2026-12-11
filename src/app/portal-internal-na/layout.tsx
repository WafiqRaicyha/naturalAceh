import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Portal Internal — Natural Aceh",
  description: "Panel manajemen konten internal Natural Aceh.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function PortalInternalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
