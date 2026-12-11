import { Reveal } from "@/components/motion";

export function PageHero({ eyebrow, title, lede }: { eyebrow: string; title: string; lede: string }) {
  return (
    <section className="dark-grid bg-black pb-16 pt-32 text-white md:pb-20 md:pt-36">
      <div className="site">
        <p className="kicker text-white/75">{eyebrow}</p>
        <Reveal as="h1" className="section-title mt-4 max-w-5xl">{title}</Reveal>
        <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-white/75 md:text-[20px]">{lede}</p>
      </div>
    </section>
  );
}
