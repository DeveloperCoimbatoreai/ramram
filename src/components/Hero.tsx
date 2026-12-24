"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

const HERO_TRACK_ITEMS = [
  "Modular Kitchen",
  "Wardrobes & Study Units",
  "Pooja Room",
  "WPC Kitchen",
  "Loft Covering",
  "WPC Door",
  "False Ceiling",
  "20 Years Experience",
  "Anti-Termite Wood",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      return;
    }

    const ctx = gsap.context(() => {
      // Smooth entrance reveal
      gsap.from(".hero-reveal", {
        y: 36,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Subtle architectural parallax on hero video
      if (bgRef.current && sectionRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Continuous auto-scroll marquee loop on inner track
      if (trackInnerRef.current) {
        gsap.to(trackInnerRef.current, {
          xPercent: -50,
          duration: 28,
          repeat: -1,
          ease: "none",
        });
      }

      // Scroll-scrubbed horizontal shift layered on outer track wrapper
      if (trackWrapperRef.current && sectionRef.current) {
        gsap.fromTo(
          trackWrapperRef.current,
          { xPercent: 0 },
          {
            xPercent: -18,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-matte"
    >
      {/* Full-bleed 4K Looping Architectural Video Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-12 -bottom-12 will-change-transform"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-interior.jpg"
          aria-label="4K luxury architectural interior showcase video"
          className="h-full w-full object-cover object-center"
        >
          <source src="/videos/hero-loop.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Refined Editorial Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-matte/90 via-matte/35 to-matte/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-matte/55 via-transparent to-transparent"
      />

      {/* Editorial Content Grid */}
      <div className="editorial-container relative z-10 pb-10 pt-32 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="hero-reveal mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-sand sm:text-xs">
              <span className="inline-block h-[1px] w-8 bg-bronze" />
              <span>{SITE_CONFIG.tagline} — Chennai</span>
            </p>

            <h1 className="hero-reveal font-display text-[clamp(2.85rem,6.6vw,6.1rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory">
              Spaces That Inspire.
              <br />
              <span className="italic text-sand">Designs That Belong.</span>
            </h1>

            <p className="hero-reveal mt-6 max-w-xl text-base font-light leading-relaxed text-ivory/85 sm:text-lg">
              Transforming everyday spaces into timeless expressions of
              architecture, comfort, and individuality.
            </p>

            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#projects"
                className="group inline-flex items-center gap-3 border border-ivory bg-ivory px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-matte transition-all duration-300 hover:border-bronze hover:bg-bronze hover:text-ivory"
              >
                <span>Explore Our Projects</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-3 border border-ivory/45 bg-matte/25 px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-xs transition-all duration-300 hover:border-ivory hover:bg-ivory hover:text-matte"
              >
                <span>Start Your Project</span>
              </Link>
            </div>
          </div>

          {/* Right-side Architectural Scroll Cue */}
          <div className="hero-reveal hidden flex-col items-end justify-end gap-6 lg:col-span-4 lg:flex">
            <Link
              href="#about"
              aria-label="Scroll to About the Studio"
              className="group inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-ivory/75 transition-colors hover:text-sand"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Footer: Auto-Scrolling + Scroll-Scrubbed Horizontal Track */}
      <div
        aria-label="Core Interior Specializations"
        className="relative z-10 w-full overflow-hidden border-t border-ivory/15 bg-matte/50 py-4 backdrop-blur-xs"
      >
        <div ref={trackWrapperRef} className="will-change-transform">
          <div
            ref={trackInnerRef}
            className="flex w-max items-center whitespace-nowrap will-change-transform"
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
              >
                {HERO_TRACK_ITEMS.map((item) => (
                  <div
                    key={`${dup}-${item}`}
                    className="flex items-center gap-8 sm:gap-12"
                  >
                    <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-ivory/85 sm:text-xs">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 rotate-45 bg-bronze"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
