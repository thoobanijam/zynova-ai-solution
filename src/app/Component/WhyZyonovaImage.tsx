
import React from "react";
import Image from "next/image";
import {
  Lightbulb,
  Target,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const whyChooseUs = [
  {
    id: 1,
    icon: Lightbulb,
    image: "/img/whyzynova1.webp",
    title: "Technology That Makes a Difference",
    description:
      "We believe technology should make everyday work easier, not more complicated. We build practical digital solutions that help businesses save time, work smarter, and focus on what matters most.",
  },
  {
    id: 2,
    icon: Target,
    image: "/img/whyzynova2.webp",
    title: "Solutions Built Around Your Business",
    description:
      "Every business has its own challenges and goals. That's why we take time to understand how you work before creating solutions that fit your needs, your team, and your future plans.",
  },
  {
    id: 3,
    icon: TrendingUp,
    image: "/img/whyzyonava3.webp",
    title: "A Team That Cares About the Details",
    description:
      "Good software is about more than just writing code. We pay attention to performance, design, usability, and the small details that make a product reliable and enjoyable to use.",
  },
  {
    id: 4,
    icon: ShieldCheck,
    image: "/img/whyzynova4.webp",
    title: "Growing With You",
    description:
      "Your business won't stay the same, and your technology shouldn't either. We create flexible solutions that can adapt as your business grows, helping you move forward with confidence.",
  },
];

const WhyZyonovaImage = () => {
  return (
    <section className="relative isolate overflow-hidden bg-slate-50 py-14 sm:py-16 md:py-20 lg:py-24 xl:py-28">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-56 w-56 rounded-full bg-blue-100/60 blur-3xl sm:h-72 sm:w-72" />

      <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-56 w-56 rounded-full bg-purple-100/60 blur-3xl sm:h-72 sm:w-72" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 md:mb-16">

          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold tracking-wider text-blue-700 sm:px-5 sm:text-sm">
            WHY ZYNOVA
          </span>

          <h2 className="mt-5 text-2xl font-bold leading-tight text-slate-900 sm:mt-6 sm:text-3xl md:text-4xl lg:text-5xl">
            Why Businesses Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Zynova
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
            Choosing the right technology partner matters. We focus on
            understanding your business, building things that work in
            the real world, and creating solutions you can depend on
            as you move forward.
          </p>

        </div>

        {/* Always 2 Cards Per Row */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-6 lg:gap-8">

          {whyChooseUs.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:rounded-2xl"
              >

                {/* Image */}
                <div className="relative h-32 w-full overflow-hidden sm:h-48 md:h-56 lg:h-64 xl:h-72">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 639px) 50vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 to-transparent" />

                  {/* Icon */}
                  <div className="absolute left-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg border border-white/50 bg-white/95 text-blue-700 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white sm:left-4 sm:top-4 sm:h-11 sm:w-11 sm:rounded-xl">
                    <Icon size={20} strokeWidth={2} />
                  </div>

                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-3 sm:p-5 md:p-6 lg:p-8">

                  <div className="mb-3 h-1 w-10 shrink-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-20 sm:mb-4 sm:w-12" />

                  <h3 className="mb-2 text-sm font-bold leading-snug text-slate-900 sm:mb-3 sm:text-lg md:text-xl lg:text-2xl">
                    {item.title}
                  </h3>

                  <p className="text-xs leading-5 text-slate-600 sm:text-sm sm:leading-7 md:text-base">
                    {item.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom Content */}
        <div className="mt-10 text-center sm:mt-12 md:mt-16">

          <p className="text-base font-semibold leading-relaxed text-slate-700 sm:text-lg">
            Your ideas deserve technology that moves them forward.
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
            Let's build something meaningful together.
          </p>

        </div>

      </div>
    </section>
  );
};

export default WhyZyonovaImage;
