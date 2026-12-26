"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import SiteLayout from "@/components/SiteLayout";
import AboutIntro from "@/components/sections/AboutIntro";
import Strengths from "@/components/sections/Strengths";
import Quality from "@/components/sections/Quality";
import ProductsSection from "@/components/sections/ProductsSection";
import Partner from "@/components/sections/Partner";
import BlogSection from "@/components/sections/BlogSection";
import PipeEarth from "@/components/sections/PipeEarth";
import { scrollToHash } from "@/lib/smoothScroll";

const HERO_VIDEO = {
  phone: { src: "/videos/hero-mobile.mp4", poster: "/images/sbm/hero-mobile-thumb.jpg", width: 720, height: 1280 },
  desktop: { src: "/videos/hero-desktop.mp4", poster: "/images/sbm/hero-desktop-thumb.jpg", width: 1920, height: 1080 },
};

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFor, setVideoFor] = useState<keyof typeof HERO_VIDEO | null>(null);

  // Each screen size downloads only its own video, deferred past first paint so the still image paints instantly as LCP
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 47.9375em)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | null = null;
    const sync = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (phone.matches) setVideoFor("phone");
        else setVideoFor(reduceMotion.matches ? null : "desktop");
      }, 250);
    };
    sync();
    phone.addEventListener("change", sync);
    return () => {
      if (timer) clearTimeout(timer);
      phone.removeEventListener("change", sync);
    };
  }, []);

  // Play only while the hero is on screen
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [videoFor]);

  const heroVideo = videoFor && HERO_VIDEO[videoFor];

  return (
    <SiteLayout>
        <div className="hero">
          <div className="hero--movie pos-rel">
            {/* Each screen size downloads one image; it shows until the video starts */}
            <picture className="hero-picture">
              <source
                media="(max-width: 47.9375em)"
                srcSet="/images/sbm/hero-mobile-thumb.jpg"
                width="720"
                height="1280"
              />
              <img
                src="/images/sbm/hero-desktop-thumb.jpg"
                width="1920"
                height="1080"
                className="img-cover hero-photo"
                alt="Inside the SBM GOLD factory, with stacks of finished profiles ready for dispatch"
                fetchPriority="high"
              />
            </picture>
            {heroVideo && (
              <video
                key={heroVideo.src}
                ref={videoRef}
                className="img-cover hero-video"
                autoPlay
                muted
                loop
                playsInline
                width={heroVideo.width}
                height={heroVideo.height}
                poster={heroVideo.poster}
                preload="metadata"
              >
                <source src={heroVideo.src} type="video/mp4" />
              </video>
            )}
            <div className="hero-shade" aria-hidden="true" />
          </div>

          <section className="hero--cont scroll_active">
            <div className="cont--inner">
              <h1 className="ttl">
                <span className="ttl--row">
                  <span className="row-01 anime-fade-lft">
                    Engineered for
                  </span>{" "}
                  <span className="row-02 anime-fade-lft">
                    Indian Homes<span className="ttl-dot">.</span>
                  </span>
                </span>
              </h1>
              <p className="txt anime-fade-up delay1 sp-none">
                Manufacturers of uPVC doors &amp; windows<br />
                profiles, WPC door frames, water tanks<br className="sp-none" />
                &amp; pipes, crafted with German technology.
              </p>
              <div className="btn anime-fade-up delay2 sp-none">
                <Link href="#products" onClick={(e) => scrollToHash("#products", e)}>
                  <span>Explore Products</span>
                </Link>
              </div>
            </div>
          </section>

          {/* SP Hero */}
          <div className="hero--cont-sp pc-none scroll_active">
            <div className="inner">
              <p className="txt anime-fade-up delay1">
                Manufacturers of uPVC doors &amp; windows profiles, WPC door frames, water tanks &amp; pipes, crafted with German technology.
              </p>
              <div className="btn anime-fade-up delay2">
                <Link href="#products" onClick={(e) => scrollToHash("#products", e)}>
                  <span>Explore Products</span>
                </Link>
              </div>
            </div>
          </div>

          {/* HDPE PIPE AROUND THE EARTH */}
          <PipeEarth />
        </div>

        <AboutIntro />
        <Strengths />
        <Quality />
        <ProductsSection />

        <Partner />
        <BlogSection />

    </SiteLayout>
  );
}
