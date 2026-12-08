
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Code2,
  Rocket,
  Sparkles,
  Workflow,
} from "lucide-react";

const slides = [
  {
    image: "/img/sliding1.webp",
    title: "Artificial Intelligence",
    description:
      "Discover intelligent AI solutions that help businesses work smarter, improve efficiency, and unlock new possibilities.",
    icon: BrainCircuit,
    label: "Intelligent Innovation",
  },
  {
    image: "/img/sliding2.webp",
    title: "Modern Software Development",
    description:
      "We build modern, scalable, and reliable software experiences designed around real business needs.",
    icon: Code2,
    label: "Technology That Works",
  },
  {
    image: "/img/sliding3.webp",
    title: "Digital Transformation",
    description:
      "Transform ideas and business processes into connected digital experiences that support sustainable growth.",
    icon: Rocket,
    label: "Move Your Business Forward",
  },
  {
    image: "/img/sliding4.webp",
    title: "Smart Automation",
    description:
      "Simplify repetitive tasks, connect workflows, and improve productivity through intelligent automation.",
    icon: Workflow,
    label: "Smarter Workflows",
  },
  {
    image: "/img/sliding5.webp",
    title: "Future-Ready Technology",
    description:
      "Explore innovative digital solutions built to adapt, evolve, and support the opportunities of tomorrow.",
    icon: Sparkles,
    label: "Explore What's Possible",
  },
];

export default function SlidingImage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveIndex(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="bg-[#fffefa] px-4 py-20 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">
            <Sparkles size={16} />
            Discover Innovation
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Explore the World of
            <span className="block bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
              ZYNOVA AI Solutions
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Discover our technology, intelligent solutions, and
            innovative approach to building the digital future.
          </p>
        </div>

        {/* Slider */}
        <div
          className="group relative overflow-hidden rounded-3xl bg-slate-950 shadow-2xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
            }}
          >
            {slides.map((slide, index) => {
              const Icon = slide.icon;

              return (
                <div
                  key={slide.image}
                  className="relative h-[380px] min-w-full sm:h-[500px] lg:h-[580px]"
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover"
                  />

                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Slide content */}
                  <div className="absolute inset-0 flex items-end p-7 opacity-0 transition-all duration-500 group-hover:opacity-100 sm:p-12 lg:p-16">
                    <div className="max-w-2xl translate-y-8 text-white transition-transform duration-500 group-hover:translate-y-0">

                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-lg backdrop-blur-md">
                        <Icon size={30} />
                      </div>

                      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-300">
                        {slide.label}
                      </p>

                      <h3 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                        {slide.title}
                      </h3>

                      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
                        {slide.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Previous button */}
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white opacity-0 backdrop-blur-md transition-all hover:bg-red-600 group-hover:opacity-100 sm:left-7 sm:h-12 sm:w-12"
          >
            <ArrowLeft size={22} />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white opacity-0 backdrop-blur-md transition-all hover:bg-red-600 group-hover:opacity-100 sm:right-7 sm:h-12 sm:w-12"
          >
            <ArrowRight size={22} />
          </button>

          {/* Slide number */}
          <div className="absolute right-6 top-6 rounded-full border border-white/30 bg-black/30 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </div>
        </div>

        {/* Navigation dots */}
        <div className="mt-7 flex items-center justify-center gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-3 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-10 bg-red-600"
                  : "w-3 bg-slate-300 hover:bg-red-400"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
