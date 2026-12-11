import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type ButtonVariant = "primary" | "secondary" | "tertiary";

interface BaseProps {
  variant?: ButtonVariant;
  surface?: "light" | "dark";
  size?: "md" | "sm";
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    surface = "light",
    size = "md",
    fullWidth = false,
    className = "",
    children,
    ...rest
  } = props;

  if (variant === "tertiary") {
    const tertiaryClasses = [
      "group flex w-full items-center justify-between gap-4 border-t border-[var(--color-border-subtle)] py-4 text-left",
      "text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-forest)]",
      "transition-colors duration-250 ease-out hover:text-[var(--color-ocean)]",
      "min-h-[48px]",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const content = (
      <>
        <span className="underline-offset-4 group-hover:underline">
          {children}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="na-tertiary-arrow h-5 w-5 shrink-0 text-[var(--color-forest)] group-hover:text-[var(--color-ocean)]"
          strokeWidth={2}
        />
      </>
    );

    if ("href" in props && props.href) {
      const { href, ...linkProps } = rest as Omit<ButtonAsLink, keyof BaseProps>;
      return (
        <Link href={href} className={tertiaryClasses} {...linkProps}>
          {content}
        </Link>
      );
    }

    const buttonProps = rest as Omit<ButtonAsButton, keyof BaseProps>;
    return (
      <button
        type={buttonProps.type ?? "button"}
        className={tertiaryClasses}
        {...buttonProps}
      >
        {content}
      </button>
    );
  }

  const paddingClasses =
    size === "sm"
      ? "px-4 py-2.5 text-[16px] tracking-[0.04em]"
      : "px-7 py-3.5 text-[18px] md:text-[20px] tracking-[0.04em]";

  const widthClass = fullWidth ? "w-full" : "";

  if (variant === "secondary") {
    const secondaryClasses = [
      "na-btn-secondary font-[family-name:var(--font-heading)] font-extrabold uppercase leading-none",
      "min-h-[44px] cursor-pointer disabled:cursor-not-allowed disabled:opacity-45",
      paddingClasses,
      widthClass,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    if ("href" in props && props.href) {
      const { href, ...linkProps } = rest as Omit<ButtonAsLink, keyof BaseProps>;
      return (
        <Link
          href={href}
          data-surface={surface}
          className={secondaryClasses}
          {...linkProps}
        >
          {children}
        </Link>
      );
    }

    const buttonProps = rest as Omit<ButtonAsButton, keyof BaseProps>;
    return (
      <button
        type={buttonProps.type ?? "button"}
        data-surface={surface}
        className={secondaryClasses}
        {...buttonProps}
      >
        {children}
      </button>
    );
  }

  // Primary variant (#1D4E89 Ocean Blue -> hover #1B4332 Forest Green)
  const primaryClasses = [
    "inline-flex items-center justify-center gap-2 rounded-[2px]",
    "bg-[var(--color-ocean)] text-[var(--color-surface-cream)]",
    "font-[family-name:var(--font-heading)] font-extrabold uppercase leading-none",
    "min-h-[44px] cursor-pointer transition-colors duration-300 ease-out",
    "hover:bg-[var(--color-forest)] active:bg-[var(--color-forest)]",
    "disabled:cursor-not-allowed disabled:opacity-45",
    paddingClasses,
    widthClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, ...linkProps } = rest as Omit<ButtonAsLink, keyof BaseProps>;
    return (
      <Link href={href} className={primaryClasses} {...linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof BaseProps>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={primaryClasses}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
