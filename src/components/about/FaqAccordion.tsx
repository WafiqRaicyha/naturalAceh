"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { FaqItem } from "@/data/aboutData";
import { pickText } from "@/data/mockData";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const { language } = useLanguage();
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    [items[0]?.id ?? ""]: true,
  });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Support browser Find-in-Page revealing hidden="until-found" answers
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleBeforeMatch = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const faqId = target?.getAttribute("data-faq-id");
      if (faqId) {
        setOpenIds((prev) => ({ ...prev, [faqId]: true }));
      }
    };

    container.addEventListener("beforematch", handleBeforeMatch);
    return () => {
      container.removeEventListener("beforematch", handleBeforeMatch);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)] bg-[var(--color-surface-white)]"
    >
      {items.map((item) => {
        const isOpen = Boolean(openIds[item.id]);
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold leading-snug text-[var(--color-forest)] transition-colors hover:bg-[var(--color-surface-cream)] sm:px-6 sm:text-[17px]"
              >
                <span>{pickText(item.question, language)}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-[var(--color-ocean)] transition-transform duration-250 ease-out ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              data-faq-id={item.id}
              hidden={
                isOpen ? undefined : ("until-found" as unknown as boolean)
              }
              className="px-5 pb-5 text-[15px] leading-relaxed text-[var(--color-text-body)] sm:px-6 sm:text-base"
            >
              <p className="max-w-[660px] pt-1">
                {pickText(item.answer, language)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
