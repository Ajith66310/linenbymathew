import Image, { type StaticImageData } from "next/image";
import linenImage from "@/public/images/linen.jpg";
import cottonImage from "@/public/images/cotton.jpg";

interface FabricItem {
  title: string;
  subtitle: string;
  image: StaticImageData;
  alt: string;
}

const FABRICS: FabricItem[] = [
  {
    title: "Linen",
    subtitle:
      "Woven from 100% pure European flax, our linen carries a signature organic slub texture and effortless drape. Naturally thermoregulating and moisture-wicking, it keeps you cool in warm weather and grows softer and more supple with every wash.",
    image: linenImage,
    alt: "Folded natural Belgian linen fabric in warm oatmeal and flax tones",
  },
  {
    title: "Cotton",
    subtitle:
      "Crafted from fine long-staple organic cotton, this weave delivers a clean, smooth matte finish that feels gentle against the skin. Lightweight, durable, and naturally breathable, it is designed for effortless, all-season everyday comfort.",
    image: cottonImage,
    alt: "Softly layered organic cotton fabric in natural cream and off-white tones",
  },
];

export default function FabricShowcase() {
  return (
    <section
      id="collections"
      aria-labelledby="fabrics-heading"
      className="w-full bg-white pt-16 pb-0 sm:pt-24 sm:pb-0"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <h2
            id="fabrics-heading"
            className="font-serif text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl"
          >
            Linen &amp; Cotton
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Discover the quiet beauty of natural fibers crafted for timeless comfort. Each weave is thoughtfully selected for its breathability, organic texture, and enduring drape.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          {FABRICS.map((fabric) => (
            <article key={fabric.title} className="group">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <Image
                  src={fabric.image}
                  alt={fabric.alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5">
                <h3 className="font-serif text-2xl font-medium tracking-tight text-neutral-950">
                  {fabric.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {fabric.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

