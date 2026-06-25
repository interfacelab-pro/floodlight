"use client";

import Link from "next/link";
import { type MouseEvent, type ReactNode } from "react";

interface Props {
  href: string;
  className?: string;
  style?: Record<string, string>;
  children: ReactNode;
}

export default function ClientLink({ href, className, style, children }: Props) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.location.href = href;
  }

  return (
    <Link href={href} onClick={handleClick} className={className} style={style}>
      {children}
    </Link>
  );
}