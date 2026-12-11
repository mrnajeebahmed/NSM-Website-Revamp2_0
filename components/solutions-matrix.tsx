"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useAdvisor } from "@/components/providers";
import { images } from "@/lib/images";
import { solutionFilters, solutions, solutionsFor, type SolutionFilter } from "@/lib/solutions";

export function SolutionsMatrix() {
  const params = useSearchParams();
  const { openChat } = useAdvisor();
  const [filter, setFilter] = useState<SolutionFilter>("All");

  useEffect(() => {
    const query = params.get("f");
    if (query && solutionFilters.includes(query as SolutionFilter)) setFilter(query as SolutionFilter);
    const hash = window.location.hash.slice(1);
    if (hash) {
      window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
  }, [params]);

  const visible = solutionsFor(filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter use cases">
        {solutionFilters.map((item) => {
          const count = item === "All" ? solutions.length : solutions.filter((solution) => solution.categories.includes(item)).length;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              className="chip"
              onClick={() => {
                setFilter(item);
                const url = item === "All" ? "/solutions" : `/solutions?f=${encodeURIComponent(item)}`;
                window.history.replaceState(null, "", url);
              }}
            >
              {item} ({count})
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {visible.map((solution) => (
          <article key={solution.id} id={solution.id} className="surface-card spotlight lift scroll-mt-28 overflow-hidden">
            {images.cases[solution.id as keyof typeof images.cases] && (
              <Image
                src={images.cases[solution.id as keyof typeof images.cases].src}
                alt={images.cases[solution.id as keyof typeof images.cases].alt}
                width={images.cases[solution.id as keyof typeof images.cases].width}
                height={images.cases[solution.id as keyof typeof images.cases].height}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="photo"
              />
            )}
            <div className="p-7 md:p-8">
            <div className="flex flex-wrap gap-2">
              {solution.categories.map((category) => (
                <span key={category} className="rounded-full bg-mist px-3 py-1 text-[12px]">
                  {category}
                </span>
              ))}
            </div>
            <h3 className="mt-4 text-[28px] font-medium leading-tight tracking-tight">{solution.title}</h3>
            <p className="mt-4 text-[13px] font-medium uppercase tracking-[0.14em] text-black/70">The bottleneck</p>
            <p className="mt-1 text-[16px] text-black/75">{solution.bottleneck}</p>
            <p className="mt-4 text-[13px] font-medium uppercase tracking-[0.14em] text-black/70">The NSM solution</p>
            <p className="mt-1 text-[16px] text-black/75">{solution.solution}</p>
            <p className="mt-4 text-[13px] font-medium uppercase tracking-[0.14em] text-black/70">Typical stack</p>
            <p className="mt-1 text-[15px] text-black/60">{solution.stack}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p>
                <span className="block text-[13px] font-medium uppercase tracking-[0.14em] text-black/70">Typical impact</span>
                <strong>{solution.impact}</strong>
              </p>
              <button
                className="pill-dark"
                onClick={() => openChat(`Tell me how "${solution.title}" would work for my business. What do you need to know about our setup?`)}
              >
                Discuss with AI
              </button>
            </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
