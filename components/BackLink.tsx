"use client";

import Link from "next/link";
import { type MouseEvent } from "react";

export default function BackLink({
  href = "/",
  className,
  children,
}: {
  href?: string;
  className?: string;
  children: React.ReactNode;
}) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.location.href = href;
  }
  return (
    <Link href={href} onClick={handleClick} className={className} aria-label="Back">
      {children}
    </Link>
  );
}
