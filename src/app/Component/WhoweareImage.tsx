
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function WhoweareImage() {
  return (
    <section className="overflow-hidden bg-white px-6 py-20 sm:px-10 lg:px-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* LEFT SIDE - IMAGE */}
        <div className="relative">
          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#f49393] blur-2xl" />

          <div className="relative overflow-hidden rounded-3xl border border-slate-100 shadow-xl bg-[#f4f8fc]">
            <Image
              src="/img/whoweareiamge.png"
              alt="Zynova AI Solutions team and technology"
              width={900}
              height={700}
              priority
  className="h-[350px] w-full object-contain sm:h-[450px] lg:h-[520px]"
            />
          </div>

          <div className="absolute -bottom-6 -right-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl sm:right-6">
            <p className="text-sm font-semibold text-slate-500">
              Our approach
            </p>
            <p className="mt-1 text-lg font-bold text-slate-900">
              Practical. Thoughtful. Reliable.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div className="pt-5 lg:pt-0">
          <span className="inline-block rounded-full bg-red-50 px-4 py-2 text-sm font-semibold tracking-wide text-red-700">
            WHO WE ARE
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Good technology starts with
            <span className="block text-red-600">
              understanding people.
            </span>
          </h2>

          <p className="mt-7 text-base leading-8 text-slate-600">
            Zynova AI Solutions is a technology company focused on helping
            businesses make better use of digital tools. We work on software,
            web applications, artificial intelligence, and automation with
            one simple idea in mind: technology should make everyday work
            easier and help businesses move forward.
          </p>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Every business has its own way of working. That is why we take
            time to understand the people, processes, and challenges behind
            each project before deciding how to build it. We believe in
            clear communication, sensible planning, and solutions that are
            useful long after they are launched.
          </p>

          <p className="mt-5 text-base leading-8 text-slate-600">
            Whether it is a new website, a custom application, or a more
            efficient business process, our aim is to create work that
            serves a real purpose.
          </p>

          {/* VALUES */}
          <div className="mt-8 space-y-4">
            {[
              "We listen before we recommend.",
              "We focus on solving real business problems.",
              "We value quality, clarity, and long-term thinking.",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-red-600"
                />
                <p className="text-sm leading-7 text-slate-700">
                  {item}
                </p>
              </div>
            ))}
          </div>

          
        </div>

      </div>
    </section>
  );
}
