import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import ScrollReveal from "../components/ScrollReveal";
import SectionLabel from "../components/SectionLabel";
import { clientWork, products } from "../data/project";

export const metadata: Metadata = {
  title: "Work | Cyntonisca",
  description:
    "Explore the websites, elections, and legal technology products delivered by Cyntonisca, including Legalflow, TeleCourt, and PropLex.",
};

export default function ProjectsPage() {
  return (
    <div className="font-sans text-[#0c2133]">
      <section className="px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="mx-auto max-w-[1440px]  pt-16">
          <div className="mt-9 grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h1 className="text-3xl font-medium leading-[0.96] tracking-[-0.065em] sm:text-4xl lg:text-5xl xl:text-[68px]">
              Digital work shaped around clarity and trust.
            </h1>

            <div className="lg:justify-self-end lg:pb-2">
              <p className="max-w-xl text-base leading-8 text-[#405464] sm:text-lg">
                We create considered digital experiences and the dependable infrastructure behind them—helping legal practices show up clearly, communicate professionally, and grow with confidence.
              </p>
              <a
                href="#projects"
                className="group mt-8 inline-flex items-center gap-4 text-sm font-semibold"
              >
                Explore selected work
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0c2133]/25 transition-colors duration-300 group-hover:bg-[#0c2133] group-hover:text-white">
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-[1376px]">
          <SectionLabel>Client work</SectionLabel>
          <h2 className="mt-7 text-4xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-5xl">Delivered with our clients.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {clientWork.map((project, index) => (
              <ScrollReveal key={project.slug} delay={(index % 3) * 70} className="h-full">
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-[1376px]">
          <SectionLabel>Our products</SectionLabel>
          <h2 className="mt-7 text-4xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-5xl">Platforms built by Cyntonisca.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {products.map((project, index) => (
              <ScrollReveal key={project.slug} delay={(index % 3) * 70} className="h-full">
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 pt-8 sm:px-10 sm:pb-28 lg:px-16 lg:pb-36 xl:px-20">
        <ScrollReveal className="mx-auto grid max-w-[1376px] gap-10 border-t border-[#0c2133]/15 pt-12 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionLabel>Have a project in mind?</SectionLabel>
            <h2 className="mt-7 text-4xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              Let&apos;s create a digital presence that earns attention.
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="max-w-lg text-base leading-8 text-[#536675]">
              Whether you need a new website or the domain and email systems behind it, we can bring every part into one clear, dependable experience.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 border-b border-[#0c2133] pb-1.5 text-sm font-semibold"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
