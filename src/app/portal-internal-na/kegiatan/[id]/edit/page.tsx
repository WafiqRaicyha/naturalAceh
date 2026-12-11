import React from "react";
import { ActivityEditorForm } from "@/components/admin/ActivityEditorForm";

export default async function EditActivityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ActivityEditorForm mode="edit" articleId={id} />;
}
