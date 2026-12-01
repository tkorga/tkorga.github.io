"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/config/site";
import SocialLinks from "./SocialLinks";
import News from "./News";
import { EASE } from "./Reveal";

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.4, ease: EASE, delay },
        };

  const lines = site.statement;

  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="relative pb-6 pt-[calc(var(--nav-h)+28px)] md:pt-[calc(var(--nav-h)+48px)]"
    >
      <div className="frame">
      {/* text and the portrait/Latest column sit close together, left-aligned with the rest of the page */}
      <div className="grid grid-cols-1 items-center gap-y-6 md:items-start md:grid-cols-[minmax(0,1fr)_300px] md:gap-x-12 lg:max-w-[1060px]">
        {/* introduction: left on desktop, under the portrait on phones */}
        <div className="order-2 md:order-1">
          <motion.p {...rise(0.1)} className="text-[13px] text-stone">
            {site.greeting}
          </motion.p>
          <motion.h1
            {...rise(0.2)}
            id="hero-name"
            className="mt-0.5 font-serif text-[26px] font-semibold leading-tight text-ink md:text-[30px]"
          >
            {site.name}
          </motion.h1>

          {/* the statement, in quotation marks, with its line breaks kept */}
          <blockquote className="ml-2 mt-4 font-serif text-[19px] min-[400px]:ml-4 min-[400px]:text-[20px] leading-[1.5] text-ink sm:ml-8 md:ml-12 md:text-[22px]">
            {lines.map((line, i) => (
              <p key={line} className="overflow-hidden">
                <motion.span
                  className={`block ${i === lines.length - 1 ? "italic text-stone" : ""}`}
                  initial={reduce ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 1.6,
                    ease: EASE,
                    delay: 0.4 + i * 0.22,
                  }}
                >
                  {i === 0 && "“"}
                  {line}
                  {i === lines.length - 1 && "”"}
                </motion.span>
              </p>
            ))}
          </blockquote>

          {/* short About introduction; the nav's "About" link lands here */}
          <motion.div
            {...rise(1.1)}
            id="about"
            data-anchor
            className="mt-6 max-w-[78ch]"
          >
            <h2 className="font-serif text-[19px] font-semibold leading-snug text-ink">
              About
            </h2>
            <div className="mt-2 space-y-2.5 text-[15px] leading-[1.7] text-graphite md:text-[14px]">
              {site.about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </motion.div>

          <motion.a
            {...rise(1.3)}
            href="#work"
            className="group mt-3 inline-flex min-h-[44px] items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-ink"
          >
            <span className="link-draw">Explore my work</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-700 ease-out group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </motion.a>

          {/* phones: the news list sits after the introduction */}
          <motion.div {...rise(1.4)} className="mt-8 md:hidden">
            <News id="news-phone" />
          </motion.div>
        </div>

        {/* portrait with the four icons directly beneath */}
        <div className="order-1 flex flex-col items-center md:order-2">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
            className="story-ring rounded-full p-[3px]"
          >
            <div className="rounded-full bg-paper p-[3px]">
              <div className="relative h-[128px] w-[128px] overflow-hidden rounded-full bg-shade sm:h-[156px] sm:w-[156px] md:h-[200px] md:w-[200px] lg:h-[220px] lg:w-[220px]">
                <Image
                  src="/img/profile.jpg"
                  alt={`Portrait of ${site.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 220px, (min-width: 768px) 200px, 156px"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
          <motion.div {...rise(0.9)} className="mt-2">
            <SocialLinks />
          </motion.div>

          {/* desktop: the news list sits under the portrait */}
          <motion.div {...rise(1.2)} className="mt-8 hidden w-full self-start md:block">
            <News />
          </motion.div>
        </div>
      </div>
      </div>
    </section>
  );
}
