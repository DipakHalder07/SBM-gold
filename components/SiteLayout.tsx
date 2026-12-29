"use client";

import { useEffect } from "react";
import "lenis/dist/lenis.css";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import FootCta from "./FootCta";
import { setLenis } from "@/lib/smoothScroll";

/**
 * The frame every page shares: header, footer, smooth scrolling (deferred on
 * desktop pointer devices) and native IntersectionObserver reveals for
 * `.scroll_active` elements.
 */
export default function SiteLayout({
  children,
  variant = "home",
  footCta = true,
  footerCredit = false,
}: {
  children: React.ReactNode;
  variant?: "home" | "inner";
  /** The CONTACT US band above the footer; the contact page turns it off. */
  footCta?: boolean;
  /** Small "Design by" line in the footer. */
  footerCredit?: boolean;
}) {
  useEffect(() => {
    const isHero = (el: Element) => el.matches(".hero--cont, .hero--cont-sp, .ip-hero");
    const activeElements = Array.from(document.querySelectorAll<HTMLElement>(".scroll_active"));

    // Activate hero elements immediately on first paint
    activeElements.filter(isHero).forEach((el) => el.classList.add("active"));

    let revealObserver: IntersectionObserver | null = null;
    const deferredElements = activeElements.filter((el) => !isHero(el));

    if (typeof IntersectionObserver !== "undefined") {
      revealObserver = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
              obs.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
      );
      deferredElements.forEach((el) => revealObserver?.observe(el));
    } else {
      deferredElements.forEach((el) => el.classList.add("active"));
    }

    // Keep the fixed header out of the way over the footer CTA / footer
    let footerObserver: IntersectionObserver | null = null;
    const header = document.querySelector<HTMLElement>(".header");
    const footerTargets = [
      footCta ? document.querySelector<HTMLElement>(".foot_cta") : null,
      document.querySelector<HTMLElement>("#footer"),
    ].filter((el): el is HTMLElement => Boolean(el));

    if (header && footerTargets.length > 0 && typeof IntersectionObserver !== "undefined") {
      const visible = new Set<Element>();
      footerObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          }
          header.classList.toggle("hide", visible.size > 0);
        },
        { rootMargin: "0px 0px -15% 0px", threshold: 0 },
      );
      footerTargets.forEach((el) => footerObserver?.observe(el));
    }

    // Defer Lenis smooth wheel scrolling to desktop fine-pointer devices after hydration
    let cancelled = false;
    let rafId = 0;
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null = null;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const finePointer =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: fine)").matches;

    const startLenis = async () => {
      if (cancelled || prefersReduced || !finePointer) return;
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      const lenis = new Lenis({
        duration: 0.45,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.8,
        touchMultiplier: 2,
      });
      lenisInstance = lenis;
      setLenis(lenis);
      const tick = (time: number) => {
        if (cancelled) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    if (finePointer && !prefersReduced) {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => {
          void startLenis();
        }, { timeout: 1200 });
      } else {
        timeoutId = setTimeout(() => {
          void startLenis();
        }, 250);
      }
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
      revealObserver?.disconnect();
      footerObserver?.disconnect();
      header?.classList.remove("hide");
      if (lenisInstance) {
        lenisInstance.destroy();
        setLenis(null);
      }
    };
  }, [variant, footCta]);

  if (variant === "inner") {
    return (
      <>
        <SiteHeader />
        <main className="ip">{children}</main>
        {footCta && <FootCta />}
        <SiteFooter credit={footerCredit} />
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <FootCta />
      <SiteFooter />
    </>
  );
}
