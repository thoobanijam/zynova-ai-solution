
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Layers,
} from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/img/whyzynova2.webp",
    title: "Building Reliable Digital Foundations",
    description:
      "Strong technology starts with a reliable foundation. We help businesses create and maintain systems that support their daily operations and long-term goals.",
  },
  {
    id: 2,
    image: "/img/sliding1.webp",
    title: "Smarter Development and Deployment",
    description:
      "From development to deployment, we focus on making software delivery smoother, more consistent, and easier to manage.",
  },
  {
    id: 3,
    image: "/img/sliding3.webp",
    title: "Infrastructure That Works for You",
    description:
      "We work with modern infrastructure and cloud technologies to help businesses build systems that are dependable, flexible, and ready to grow.",
  },
  {
    id: 4,
    image: "/img/sliding5.webp",
    title: "Automation That Saves Time",
    description:
      "Repetitive tasks can slow teams down. Our approach to automation helps simplify workflows and gives teams more time to focus on meaningful work.",
  },
  {
    id: 5,
    image: "/img/whoweareiamge.png",
    title: "Moving Your Business Forward",
    description:
      "Technology should support where your business wants to go. We bring development, infrastructure, and practical solutions together to help you move forward.",
  },
];

const DevopsImage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  // Automatic horizontal sliding
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section className="relative overflow-hidden bg-slate-50 py-14 sm:py-16 md:py-20 lg:py-24">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold tracking-wider text-blue-700 sm:text-sm">
            <Layers size={16} />
            DEVOPS & INFRASTRUCTURE
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
            Building Better Systems with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Modern DevOps
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Reliable software needs more than good development.
            We focus on the tools, infrastructure, and processes
            that help businesses deliver technology with confidence.
          </p>

        </div>

        {/* Horizontal Image Slider */}
        <div className="relative mx-auto max-w-6xl">

          <div className="group relative overflow-hidden rounded-2xl bg-slate-900 shadow-xl">

            {/* Sliding Track */}
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >

              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className="relative h-[320px] min-w-full shrink-0 overflow-hidden sm:h-[420px] md:h-[500px] lg:h-[560px]"
                >

                  {/* Image */}
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, 1152px"
                    className="object-cover"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Slide Content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 md:p-12 lg:p-16">

                    <span className="mb-4 inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
                      DEVOPS SOLUTIONS
                    </span>

                    <h3 className="max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
                      {slide.title}
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base md:text-lg">
                      {slide.description}
                    </p>

                  </div>

                </div>
              ))}

            </div>

            {/* Previous Button */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-white hover:text-blue-700 sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-white hover:text-blue-700 sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight size={24} />
            </button>

            {/* Slide Counter */}
            <div className="absolute right-5 top-5 z-20 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md sm:right-8 sm:top-8">
              {String(currentSlide + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </div>

            {/* Play / Pause */}
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              className="absolute bottom-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-md transition-all hover:bg-white hover:text-blue-700 sm:bottom-8 sm:right-8"
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>

          </div>

          {/* Slide Indicators */}
          <div className="mt-7 flex items-center justify-center gap-3">

            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentSlide === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  currentSlide === index
                    ? "w-10 bg-blue-600"
                    : "w-2.5 bg-slate-300 hover:bg-blue-400"
                }`}
              />
            ))}

          </div>

          {/* Slide Information */}
          <div className="mt-5 text-center">
            <p className="text-sm font-medium text-slate-500">
              Explore our approach to modern development and infrastructure
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default DevopsImage;
