"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { NAVIGATION, SITE_META, pickText, type NavItem } from "@/data/mockData";
import { Button } from "@/components/ui/Button";

type DropdownKey = "insights" | "organization";

function isPathActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();

  const [logoError, setLogoError] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const insightsBtnRef = useRef<HTMLButtonElement | null>(null);
  const organizationBtnRef = useRef<HTMLButtonElement | null>(null);

  // Mobile native <dialog> drawer refs
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLElement | null>(null);

  const isInsightsActive = NAVIGATION.insights.some((item) =>
    isPathActive(pathname, item.href)
  );
  const isOrganizationActive = NAVIGATION.organization.some((item) =>
    isPathActive(pathname, item.href)
  );

  // Close desktop dropdowns & mobile drawer automatically on route navigation
  useEffect(() => {
    setOpenDropdown(null);
    const drawer = dialogRef.current;
    const scroller = scrollerRef.current;
    if (drawer?.open && scroller) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
    }
  }, [pathname]);

  // Desktop dropdown click-outside and Escape key handling
  useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const closedKey = openDropdown;
        setOpenDropdown(null);
        if (closedKey === "insights") {
          insightsBtnRef.current?.focus();
        } else {
          organizationBtnRef.current?.focus();
        }
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, {
      passive: true,
    });
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDropdown]);

  // Mobile Drawer: open/close + IntersectionObserver state tracking
  const openDrawer = useCallback(async () => {
    const drawer = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    if (!drawer.open) {
      drawer.showModal();
    }

    if (
      typeof CSS !== "undefined" &&
      !CSS.supports("scroll-initial-target", "nearest")
    ) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
    }

    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }, []);

  useEffect(() => {
    const drawer = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold) {
          if (drawer.open) {
            drawer.close();
          }
          setIsDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setIsDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      } else {
        setIsDrawerOpen(false);
      }
    };

    const handleDrawerClick = (event: MouseEvent) => {
      if (!sheet.contains(event.target as Node)) {
        closeDrawer();
      }
    };

    const handleScrollFallback = () => {
      if (sheet.offsetWidth > 0) {
        const ratio = Math.max(
          0,
          Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth)
        );
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      }
    };

    drawer.addEventListener("cancel", handleCancel);
    drawer.addEventListener("click", handleDrawerClick);

    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline: scroll()");
    if (!supportsScrollTimeline) {
      scroller.addEventListener("scroll", handleScrollFallback, {
        passive: true,
      });
    }

    return () => {
      observer.disconnect();
      drawer.removeEventListener("cancel", handleCancel);
      drawer.removeEventListener("click", handleDrawerClick);
      if (!supportsScrollTimeline) {
        scroller.removeEventListener("scroll", handleScrollFallback);
      }
    };
  }, [closeDrawer]);

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const renderDropdownGroup = (
    key: DropdownKey,
    label: string,
    items: NavItem[],
    isGroupActive: boolean,
    btnRef: React.RefObject<HTMLButtonElement | null>,
    panelId: string
  ) => {
    const isOpen = openDropdown === key;

    return (
      <li
        className="relative"
        onBlur={(e) => {
          if (
            isOpen &&
            !e.currentTarget.contains(e.relatedTarget as Node | null)
          ) {
            setOpenDropdown(null);
          }
        }}
      >
        <button
          ref={btnRef}
          type="button"
          onClick={() => toggleDropdown(key)}
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-controls={panelId}
          className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[2px] px-2.5 py-2 text-sm whitespace-nowrap transition-colors duration-200 ${
            isGroupActive
              ? "border-b-2 border-[var(--color-ocean)] font-bold text-[var(--color-forest)]"
              : isOpen
                ? "bg-[var(--color-surface-sand)]/70 font-semibold text-[var(--color-forest)]"
                : "font-medium text-[var(--color-text-body)] hover:bg-[var(--color-surface-sand)]/60 hover:text-[var(--color-forest)]"
          }`}
        >
          <span>{label}</span>
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[var(--color-ocean)]" : ""
            }`}
          />
        </button>

        <ul
          id={panelId}
          hidden={!isOpen}
          className="absolute top-full left-0 z-50 mt-2 min-w-[228px] rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-1.5 shadow-[0_12px_32px_rgba(27,67,50,0.12)]"
        >
          {items.map((item) => {
            const active = isPathActive(pathname, item.href);
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpenDropdown(null)}
                  className={`flex min-h-[40px] items-center justify-between rounded-[2px] px-3 py-2 text-sm transition-colors duration-150 ${
                    active
                      ? "border-l-2 border-[var(--color-ocean)] bg-[var(--color-surface-sand)]/75 font-bold text-[var(--color-forest)]"
                      : "font-medium text-[var(--color-text-body)] hover:bg-[var(--color-surface-cream)] hover:text-[var(--color-forest)]"
                  }`}
                >
                  <span>{pickText(item.label, language)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </li>
    );
  };

  const renderMobileGroup = (label: string, items: NavItem[]) => (
    <div className="border-t border-[var(--color-border-subtle)] pt-4 first:border-t-0 first:pt-0">
      <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
        {label}
      </p>
      <ul className="space-y-1">
        {items.map((item) => {
          const active = isPathActive(pathname, item.href);
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                onClick={closeDrawer}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[44px] items-center rounded-[2px] px-3 py-2 text-base transition-colors ${
                  active
                    ? "border-l-2 border-[var(--color-ocean)] bg-[var(--color-surface-sand)] font-bold text-[var(--color-forest)]"
                    : "font-medium text-[var(--color-text-body)] hover:bg-[var(--color-surface-sand)]/70 hover:text-[var(--color-forest)]"
                }`}
              >
                {pickText(item.label, language)}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border-subtle)] bg-[#FAF7F2]/95 backdrop-blur-md">
        {/* Desktop Top Navigation Bar (>= 1024px) */}
        <div
          ref={navContainerRef}
          className="mx-auto hidden h-20 w-full max-w-[1440px] items-center justify-between gap-4 px-8 lg:flex xl:px-16"
        >
          {/* Left: Official Logo */}
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded-[2px] text-[var(--color-forest)] no-underline"
            aria-label={
              language === "id"
                ? "Natural Aceh — Beranda"
                : "Natural Aceh — Home"
            }
          >
            {!logoError ? (
              <img
                src="/images/logo_natural_aceh.png"
                alt="Natural Aceh"
                className="h-12 w-auto object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="font-[family-name:var(--font-heading)] text-2xl font-extrabold uppercase tracking-tight text-[var(--color-forest)]">
                Natural Aceh
              </span>
            )}
          </Link>

          {/* Center: Primary Navigation + Accessible Dropdowns */}
          <nav
            aria-label={language === "id" ? "Utama" : "Primary"}
            className="flex items-center"
          >
            <ul className="flex items-center gap-1 xl:gap-2">
              {NAVIGATION.topLinks.map((item) => {
                const active = isPathActive(pathname, item.href);
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex min-h-[40px] items-center rounded-[2px] px-2.5 py-2 text-sm whitespace-nowrap transition-colors duration-200 ${
                        active
                          ? "border-b-2 border-[var(--color-ocean)] font-bold text-[var(--color-forest)]"
                          : "font-medium text-[var(--color-text-body)] hover:bg-[var(--color-surface-sand)]/60 hover:text-[var(--color-forest)]"
                      }`}
                    >
                      {pickText(item.label, language)}
                    </Link>
                  </li>
                );
              })}

              {renderDropdownGroup(
                "insights",
                pickText(NAVIGATION.insightsGroupLabel, language),
                NAVIGATION.insights,
                isInsightsActive,
                insightsBtnRef,
                "nav-dropdown-insights"
              )}

              {renderDropdownGroup(
                "organization",
                pickText(NAVIGATION.organizationGroupLabel, language),
                NAVIGATION.organization,
                isOrganizationActive,
                organizationBtnRef,
                "nav-dropdown-organization"
              )}
            </ul>
          </nav>

          {/* Right: Language Switcher (ID | EN) + Partner CTA */}
          <div className="flex shrink-0 items-center gap-3">
            <div
              role="group"
              aria-label={
                language === "id" ? "Pilih bahasa" : "Select language"
              }
              className="inline-flex items-center rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLanguage("id")}
                aria-pressed={language === "id"}
                className={`min-h-[32px] min-w-[34px] cursor-pointer rounded-[2px] px-2.5 py-1 transition-colors duration-200 ${
                  language === "id"
                    ? "bg-[var(--color-forest)] text-[var(--color-surface-cream)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-forest)]"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
                className={`min-h-[32px] min-w-[34px] cursor-pointer rounded-[2px] px-2.5 py-1 transition-colors duration-200 ${
                  language === "en"
                    ? "bg-[var(--color-forest)] text-[var(--color-surface-cream)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-forest)]"
                }`}
              >
                EN
              </button>
            </div>

            <Button href="/kolaborator" variant="primary" size="sm">
              {pickText(SITE_META.partnerCtaShort, language)}
            </Button>
          </div>
        </div>

        {/* Mobile Sticky Top Bar (< 1024px) */}
        <div className="flex h-16 w-full items-center justify-between px-4 lg:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[2px] text-[var(--color-forest)] no-underline"
            aria-label={
              language === "id"
                ? "Natural Aceh — Beranda"
                : "Natural Aceh — Home"
            }
          >
            {!logoError ? (
              <img
                src="/images/logo_natural_aceh.png"
                alt="Natural Aceh"
                className="h-11 w-auto object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="font-[family-name:var(--font-heading)] text-xl font-extrabold uppercase tracking-tight text-[var(--color-forest)]">
                Natural Aceh
              </span>
            )}
          </Link>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={
                language === "id" ? "Pilih bahasa" : "Select language"
              }
              className="inline-flex items-center rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLanguage("id")}
                aria-pressed={language === "id"}
                className={`min-h-[30px] min-w-[32px] cursor-pointer rounded-[2px] px-2 py-1 transition-colors ${
                  language === "id"
                    ? "bg-[var(--color-forest)] text-[var(--color-surface-cream)]"
                    : "text-[var(--color-text-muted)]"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
                className={`min-h-[30px] min-w-[32px] cursor-pointer rounded-[2px] px-2 py-1 transition-colors ${
                  language === "en"
                    ? "bg-[var(--color-forest)] text-[var(--color-surface-cream)]"
                    : "text-[var(--color-text-muted)]"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={language === "id" ? "Buka menu" : "Open menu"}
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] text-[var(--color-forest)] transition-colors hover:bg-[var(--color-surface-sand)]"
            >
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Native <dialog> Scroll-Snap Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label={language === "id" ? "Menu situs" : "Site menu"}
        className="na-drawer lg:hidden"
      >
        <div ref={scrollerRef} className="na-drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label={language === "id" ? "Seluler" : "Mobile"}
            className="na-drawer-sheet"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-5 py-4">
              <Link
                href="/"
                onClick={closeDrawer}
                className="inline-flex items-center gap-2 rounded-[2px] text-[var(--color-forest)]"
                aria-label={
                  language === "id"
                    ? "Natural Aceh — Beranda"
                    : "Natural Aceh — Home"
                }
              >
                {!logoError ? (
                  <img
                    src="/images/logo_natural_aceh.png"
                    alt="Natural Aceh"
                    className="h-10 w-auto object-contain"
                  />
                ) : (
                  <span className="font-[family-name:var(--font-heading)] text-xl font-extrabold uppercase text-[var(--color-forest)]">
                    Natural Aceh
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label={language === "id" ? "Tutup menu" : "Close menu"}
                autoFocus
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--color-border-subtle)] bg-[var(--color-surface-white)] text-[var(--color-forest)] hover:bg-[var(--color-surface-sand)]"
              >
                <X aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>

            {/* Grouped Mobile Links: Main, Insights, Organization */}
            <div className="flex flex-col gap-5 overflow-y-auto px-5 py-5">
              {renderMobileGroup(
                pickText(NAVIGATION.mainGroupLabel, language),
                NAVIGATION.topLinks
              )}
              {renderMobileGroup(
                pickText(NAVIGATION.insightsGroupLabel, language),
                NAVIGATION.insights
              )}
              {renderMobileGroup(
                pickText(NAVIGATION.organizationGroupLabel, language),
                NAVIGATION.organization
              )}
            </div>

            {/* Drawer Bottom CTA (No Admin Login link) */}
            <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)] p-5">
              <Button
                href="/kolaborator"
                variant="primary"
                fullWidth
                onClick={closeDrawer}
              >
                {pickText(SITE_META.partnerCta, language)}
              </Button>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
