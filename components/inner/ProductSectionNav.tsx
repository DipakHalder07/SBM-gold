"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getLenis } from "@/lib/smoothScroll";

type SectionLink = {
  id: string;
  label: string;
  shortLabel?: string;
  hideOnMobile?: boolean;
};

export default function ProductSectionNav({
  hasTypes,
  hasFinishes,
  enquireHref,
}: {
  hasTypes: boolean;
  hasFinishes: boolean;
  enquireHref: string;
}) {
  const navRef = useRef<HTMLElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState("overview");
  const [stuck, setStuck] = useState(false);

  const items: SectionLink[] = [
    { id: "overview", label: "Overview" },
    ...(hasTypes ? [{ id: "types", label: "Types" }] : []),
    ...(hasFinishes ? [{ id: "finishes", label: "Finishes" }] : []),
    { id: "features", label: "Features" },
    { id: "specifications", label: "Specifications", shortLabel: "Specs" },
    { id: "more-products", label: "Related products", hideOnMobile: true },
  ];

  // Track stuck state cleanly and highlight the section currently in view
  useEffect(() => {
    const sentinel = sentinelRef.current;
    const nav = navRef.current;
    if (!sentinel || !nav) return;

    const getHeaderH = () => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue("--header-h");
      const parsed = parseFloat(raw);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 75;
    };

    const onScroll = () => {
      const headerH = getHeaderH();
      const sTop = sentinel.getBoundingClientRect().top;
      setStuck(sTop <= headerH + 2);

      const threshold = headerH + nav.offsetHeight + 40;
      let current = items[0]?.id ?? "overview";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hasTypes, hasFinishes]);

  const handleJump = (id: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 75;
    const navH = navRef.current?.offsetHeight ?? 48;
    const offset = headerH + navH + 8;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -offset, duration: 0.45 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
    setActiveId(id);
    if (typeof history !== "undefined") {
      history.replaceState(null, "", `#${id}`);
    }
  };

  const isHashEnquire = enquireHref.startsWith("#");

  return (
    <>
      <div ref={sentinelRef} className="sh-nav--sentinel" aria-hidden="true" />
      <nav ref={navRef} className={`sh-nav${stuck ? " is-stuck" : ""}`} aria-label="On this page">
        <div className="ip-wrap">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${item.hideOnMobile ? "sh-nav--related" : ""}${activeId === item.id ? " is-active" : ""}`.trim() || undefined}
              aria-current={activeId === item.id ? "true" : undefined}
              onClick={(e) => handleJump(item.id, e)}
            >
              {item.shortLabel ? (
                <>
                  <span className="sh-nav--full">{item.label}</span>
                  <span className="sh-nav--short">{item.shortLabel}</span>
                </>
              ) : (
                item.label
              )}
            </a>
          ))}
          {isHashEnquire ? (
            <a href={enquireHref} onClick={(e) => handleJump(enquireHref.slice(1), e)}>
              Enquire<span className="sh-nav--long"> now</span>
            </a>
          ) : (
            <Link href={enquireHref}>
              Enquire<span className="sh-nav--long"> now</span>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}

