"use client";

import { useEffect, useRef } from "react";

/**
 * "Our pipes could wrap the whole Earth" section.
 * Uses the old OUR MISSION design (.home_mission) with the rotating globe in the middle.
 * The numbers and the animation settings live at the top of lib/pipeEarth.js.
 */
export default function PipeEarth() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    let started = false;
    const boot = async () => {
      if (started) return;
      started = true;
      const { initPipeEarth } = await import("@/lib/pipeEarth");
      if (cancelled || !sectionRef.current) return;
      cleanup = initPipeEarth(sectionRef.current);
    };

    if (typeof IntersectionObserver !== "undefined") {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            obs.disconnect();
            void boot();
          }
        },
        // wait until part of the section is really on screen, so the first view loads without it
        { rootMargin: "0px 0px -15% 0px" },
      );
      obs.observe(el);
      // If nobody has scrolled yet, get the globe ready quietly once the first view has settled
      const early = setTimeout(() => {
        obs.disconnect();
        void boot();
      }, 3000);
      return () => {
        cancelled = true;
        clearTimeout(early);
        obs.disconnect();
        cleanup?.();
      };
    }

    void boot();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  const gallery = [
    { num: 1, alt: "Modern home fitted with SBM Gold sliding uPVC windows and doors" },
    { num: 2, alt: "Automated pipe and profile extrusion lines at the SBM Gold Fulbari plant near Siliguri" },
    { num: 3, alt: "SBM Gold technician inspecting extruded uPVC window profiles on the shop floor" },
    { num: 4, alt: "Theysohn extrusion lines manufacturing SBM Gold uPVC profiles in Siliguri" },
    { num: 5, alt: "uPVC profile lamination and finishing line at the SBM Gold Siliguri plant" },
    { num: 6, alt: "SBM Gold warehouse team handling wrapped uPVC profile bundles for dispatch" },
  ];

  return (
    <section
      ref={sectionRef}
      id="pipe-earth"
      className="home_mission pe scroll_active"
      aria-labelledby="pe-title"
    >
      <div className="bg"></div>
      <div className="inner">
        {/* TOP: A GLOBAL REACH. A STRONGER TOMORROW. */}
        <h2
          className="sub-ttl anime-fade-up"
          id="pe-title"
          style={{
            fontSize: "clamp(1.5rem, 2.4vw, 2.25rem)",
            fontWeight: 700,
            letterSpacing: "0.05em",
            marginBottom: "1rem",
            textWrap: "balance",
          }}
        >
          A GLOBAL REACH. A STRONGER TOMORROW.
        </h2>

        {/* GLOBE IN THE MIDDLE */}
        <div className="pe-globe-area anime-fade-up delay1">
          <div className="pe-globe">
            <canvas
              className="pe-canvas"
              role="img"
              aria-label="Rotating Earth with an SBM GOLD HDPE pipe wrapped all the way around the equator"
            ></canvas>
            <div className="pe-head" aria-hidden="true">
              0 km
            </div>
          </div>
        </div>

        {/* BOTTOM OF EARTH: SBM Gold Pipes have now covered 100% of the Earth (old small style). */}
        <div className="txt anime-fade-up delay2" style={{ marginTop: "1.25rem" }}>
          <p>
            SBM Gold Pipes have now covered{" "}
            <strong className="pe-pct" data-pe-pct>
              100%
            </strong>{" "}
            of the Earth.
          </p>
        </div>

        <button className="pe-replay anime-fade-up delay3" type="button">
          ↻ Replay
        </button>
      </div>

      {/* Seamless infinite scrolling gallery */}
      <div className="imgarea scroll-img">
        <div className="scroll-img--list flex">
          {[...gallery, ...gallery].map((item, i) => (
            <div key={i} className="img pos-rel">
              <img
                loading="lazy"
                decoding="async"
                src={`/images/sbm/gallery-0${item.num}.jpg?v=6`}
                width="640"
                height="427"
                className="img-cover"
                alt={i < gallery.length ? item.alt : ""}
                aria-hidden={i >= gallery.length ? true : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
