
import Image from "next/image";
import { ArrowUpRight, BrainCircuit, Sparkles } from "lucide-react";

const ImageNav = () => {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

          {/* FIRST IMAGE */}
          <div className="group relative h-[400px] cursor-pointer overflow-hidden rounded-2xl shadow-lg">

            <Image
              src="/img/it.jpg"
              alt="IT and Technology Solutions"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-blue-950/95 via-blue-900/50 to-transparent p-8 opacity-0 transition-all duration-500 group-hover:opacity-100">

              <div className="translate-y-8 transition-transform duration-500 group-hover:translate-y-0">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-md">
                  <BrainCircuit size={30} />
                </div>

                <h2 className="mb-3 text-3xl font-bold text-white">
                  IT & Technology Solutions
                </h2>

                <p className="mb-6 max-w-md text-sm leading-7 text-blue-100">
                  Transform your business with innovative technology,
                  intelligent software and powerful digital solutions.
                </p>

                <div className="flex items-center gap-2 font-semibold text-white">
                  Explore Solutions
                  <ArrowUpRight
                    size={20}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

              </div>
            </div>

            {/* Default Title */}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-6 transition-opacity duration-300 group-hover:opacity-0">
              <h2 className="text-2xl font-bold text-white">
                IT & Technology
              </h2>
            </div>

          </div>

          {/* SECOND IMAGE */}
          <div className="group relative h-[400px] cursor-pointer overflow-hidden rounded-2xl shadow-lg">

            <Image
              src="/img/top.webp"
              alt="AI and Digital Innovation"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-violet-950/95 via-violet-900/50 to-transparent p-8 opacity-0 transition-all duration-500 group-hover:opacity-100">

              <div className="translate-y-8 transition-transform duration-500 group-hover:translate-y-0">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-md">
                  <Sparkles size={30} />
                </div>

                <h2 className="mb-3 text-3xl font-bold text-white">
                  AI & Digital Innovation
                </h2>

                <p className="mb-6 max-w-md text-sm leading-7 text-violet-100">
                  Discover the future of intelligent automation,
                  AI-powered development and next-generation digital
                  transformation.
                </p>

                <div className="flex items-center gap-2 font-semibold text-white">
                  Discover More
                  <ArrowUpRight
                    size={20}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

              </div>
            </div>

            {/* Default Title */}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-6 transition-opacity duration-300 group-hover:opacity-0">
              <h2 className="text-2xl font-bold text-white">
                AI & Innovation
              </h2>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ImageNav;
