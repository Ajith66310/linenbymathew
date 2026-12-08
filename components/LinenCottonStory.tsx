import Image from "next/image";
import linenImage from "@/public/images/linen.jpg";
import cottonImage from "@/public/images/cotton.jpg";

export default function LinenCottonStory() {
  return (
    <section
      aria-labelledby="linen-cotton-story-heading"
      className="w-full bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Left: Linen image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 lg:aspect-square">
            <Image
              src={linenImage}
              alt="Natural Belgian linen fabric showing organic slub weave"
              fill
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-center"
            />
          </div>

          {/* Center: Gold square box with story of linen and cotton */}
          <div className="flex flex-col items-center justify-center border-2 border-[#C5A059] bg-white p-8 text-center sm:p-10 lg:aspect-square">
            <h2
              id="linen-cotton-story-heading"
              className="font-serif text-2xl font-medium tracking-tight text-neutral-950 sm:text-3xl"
            >
              Linen &amp; Cotton
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Linen begins in cool European flax fields, spun for its airy slub
              texture, strength, and natural cooling breathability. Cotton
              brings a softer counterweight—long-staple organic fibers combed for
              a calm matte finish. Together, they form textiles made to soften
              with time and breathe effortlessly through every Indian season.
            </p>
          </div>

          {/* Right: Cotton image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 lg:aspect-square">
            <Image
              src={cottonImage}
              alt="Fine organic cotton fabric in soft morning light"
              fill
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
