"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SPECIALTIES = [
  "Modular Kitchen",
  "Pooja Room",
  "Wardrobes",
  "WPC Kitchen",
  "Loft Covering",
  "WPC Door",
  "False Ceiling",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-fade", {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".about-image-mask", {
        clipPath: "inset(10% 0% 10% 0%)",
        scale: 1.06,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-image-mask",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-spacing bg-ivory text-charcoal"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Left Column: Project Photography */}
          <div className="lg:col-span-5">
            <div className="about-image-mask relative aspect-[3/4] w-full overflow-hidden rounded-[10px] bg-sand/30">
              <Image
                src="/images/projects/wardrobe-8.jpg"
                alt="Custom navy blue and cream full-height wardrobe by Ram & Ram Interior and Designer"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="about-fade mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-stone">
              <span>Studio Perspective</span>
              <span>Guduvanchery, Chennai</span>
            </div>
          </div>

          {/* Editorial Right Column: Narrative, Specialties & 20 Years Experience */}
          <div className="lg:col-span-7 lg:pl-6 lg:pt-4">
            <p className="about-fade mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-bronze">
              <span className="inline-block h-[1px] w-8 bg-bronze" />
              <span>About the Studio</span>
            </p>

            <h2 className="about-fade font-display text-[clamp(2.25rem,4.5vw,4.1rem)] font-light leading-[1.08] tracking-[-0.015em] text-charcoal">
              Designing Beyond Expectations
            </h2>

            <div className="about-fade mt-7 space-y-5 text-base font-light leading-[1.8] text-charcoal/80 sm:text-[17px]">
              <p>
                At{" "}
                <strong className="font-medium text-charcoal">
                  RAM &amp; RAM INTERIOR AND DESIGNER
                </strong>
                , we bring over two decades of hands-on craftsmanship to Indian
                residential and commercial interiors — balancing timeless
                aesthetics with enduring daily functionality.
              </p>
              <p>
                From bespoke modular kitchens and WPC cabinetry to intricately
                detailed pooja rooms, full-height wardrobes, loft coverings, and
                false ceilings, every space is tailored to your lifestyle and
                built to last.
              </p>
            </div>

            {/* Verified Core Offerings Grid */}
            <div className="about-fade mt-10 border-t border-charcoal/12 pt-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-bronze">
                Core Specializations
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {SPECIALTIES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-charcoal/10 pb-3 text-sm font-medium tracking-[0.02em] text-charcoal sm:text-[15px]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-bronze" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 20 Years Experience & Anti-Termite Wood Assurance */}
            <div className="about-fade mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-4 border border-bronze/35 bg-[#FAF8F4] p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-charcoal text-ivory">
                  <Award className="h-5 w-5 text-sand" />
                </span>
                <div>
                  <p className="font-display text-2xl font-medium tracking-tight text-charcoal">
                    20 Years Experience
                  </p>
                  <p className="mt-1 text-xs font-light leading-relaxed text-charcoal/75">
                    Two decades of trusted interior design, custom joinery, and
                    on-time execution across Chennai.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border border-charcoal/15 bg-[#FAF8F4] p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-bronze/15 text-bronze">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-2xl font-medium tracking-tight text-charcoal">
                    Anti-Termite Wood
                  </p>
                  <p className="mt-1 text-xs font-light leading-relaxed text-charcoal/75">
                    Moisture-resistant WPC and termite-protected engineered
                    boards built for Indian climates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
