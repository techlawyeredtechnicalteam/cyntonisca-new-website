import Image from "next/image";
import { partners } from "../data/partners";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

export default function Partnerships() {
  return (
    <section id="partnerships" className="scroll-mt-24 bg-white px-6 py-24 font-sans text-[#0c2133] sm:px-10 sm:py-28 lg:px-16 lg:py-32 xl:px-20">
      <div className="mx-auto max-w-[1440px]">
        <ScrollReveal className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionLabel>Partnerships</SectionLabel>
            <h2 className="mt-7 text-4xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              Organisations we have partnered with.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-[#405464] lg:justify-self-end">
            We work alongside bar associations, legal communities, and organisations shaping the future of law and technology in Africa.
          </p>
        </ScrollReveal>

        <ul className="mt-14 flex flex-wrap justify-center gap-4 lg:gap-5">
          {partners.map(({ name, shortName, logo }) => (
            <li
              key={name}
              className="flex w-full flex-col rounded-[20px] border border-[#0c2133]/12 p-6 text-center sm:w-[calc(50%-0.5rem)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <div className="flex h-36 items-center justify-center">
                {logo ? (
                  <Image src={logo.src} alt="" width={logo.width} height={logo.height} className="max-h-full w-auto max-w-full rounded object-contain" />
                ) : (
                  <span aria-hidden="true" className="text-2xl font-medium leading-tight tracking-[-0.04em] text-[#234e70]">
                    {shortName ?? name}
                  </span>
                )}
              </div>
              <p className="mt-5 border-t border-[#0c2133]/10 pt-5 text-sm font-medium text-[#405464]">{name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
