"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useNewsContent } from "@/context/NewsContentContext";
import { LATEST_ACTIVITIES_DATA, pickText } from "@/data/mockData";
import { formatArticleDate, getNewsCategoryMeta } from "@/data/newsData";
import { SdgBadge } from "@/components/ui/SdgBadge";
import { Button } from "@/components/ui/Button";

export function LatestActivities() {
  const { language } = useLanguage();
  const { publishedArticles } = useNewsContent();

  const latestThree = publishedArticles.slice(0, 3);

  return (
    <section aria-labelledby="latest-activities-heading" className="na-section">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-forest-hover)]">
          {pickText(LATEST_ACTIVITIES_DATA.eyebrow, language)}
        </p>
        <h2
          id="latest-activities-heading"
          className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[var(--color-forest)] sm:text-3xl xl:text-[40px]"
        >
          {pickText(LATEST_ACTIVITIES_DATA.heading, language)}
        </h2>
      </div>

      {/* 3 Latest Published Articles / Activities synced with NewsContentContext */}
      <ul
        role="list"
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {latestThree.map((item) => {
          const catMeta = getNewsCategoryMeta(item.category);
          return (
            <li
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] transition-colors duration-250 hover:border-[var(--color-forest)]/45"
            >
              <div
                className="aspect-[3/2] w-full overflow-hidden border-b-2 bg-[var(--color-surface-sand)]"
                style={{ borderBottomColor: catMeta.accentColor }}
              >
                <img
                  src={item.heroImage}
                  alt={pickText(item.altText, language)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                {/* Category Tag with Theme Underline + Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span
                    className="border-b-2 pb-0.5 font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]"
                    style={{ borderBottomColor: catMeta.accentColor }}
                  >
                    {pickText(catMeta.label, language)}
                  </span>

                  <div className="flex items-center gap-3 text-[var(--color-text-muted)] na-tabular">
                    <span className="inline-flex items-center gap-1">
                      <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                      <time dateTime={item.publishedAt}>
                        {formatArticleDate(item.publishedAt, language)}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{pickText(item.readTime, language)}</span>
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug text-[var(--color-forest)]">
                  <Link
                    href={`/news/${item.slug}`}
                    className="underline-offset-4 transition-colors hover:text-[var(--color-ocean)] hover:underline"
                  >
                    {pickText(item.title, language)}
                  </Link>
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-text-body)]">
                  {pickText(item.summary, language)}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--color-border-subtle)] pt-4">
                  {item.relatedSdgs.map((sdgNum) => (
                    <SdgBadge key={sdgNum} sdgNumber={sdgNum} />
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-10">
        <Button
          href={LATEST_ACTIVITIES_DATA.viewAllLink.href}
          variant="tertiary"
        >
          {pickText(LATEST_ACTIVITIES_DATA.viewAllLink.label, language)}
        </Button>
      </div>
    </section>
  );
}
