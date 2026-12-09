import Image, { type StaticImageData } from "next/image";
import centerFeatureImage from "@/public/fabric-card-section/FabricCardsSection-center-img.png";
import SignatureLogo from "@/components/SignatureLogo";
import linenShirtsImage from "@/public/linen-products/linen-shirt.jpg";
import linenKurtasImage from "@/public/linen-products/linen-kurtas.jpg";
import linenTrousersImage from "@/public/linen-products/linen-trousers.jpg";
import linenLivingImage from "@/public/linen-products/linen-living.jpg";
import cottonShirtsImage from "@/public/cotton-products/cotton-shirt.jpg";
import cottonKurtasImage from "@/public/cotton-products/cotton-kurtas.jpg";
import cottonTrousersImage from "@/public/cotton-products/cotton-trouser.jpg";
import cottonLivingImage from "@/public/cotton-products/cotton-living.jpg";

interface ProductCard {
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
}

const LINEN_CARDS: ProductCard[] = [
  {
    title: "Linen Shirts",
    description: "Relaxed pure Belgian linen button-downs tailored for warm days.",
    image: linenShirtsImage,
    alt: "Natural oatmeal pure Belgian linen shirt on a warm wooden hanger against a matte grey studio wall",
  },
  {
    title: "Linen Kurtas",
    description: "Mandarin-collar silhouettes with natural wooden buttons and airy drape.",
    image: linenKurtasImage,
    alt: "Ivory pure Belgian linen mandarin-collar kurta on a warm wooden hanger against a matte grey studio wall",
  },
  {
    title: "Linen Trousers",
    description: "Easy-going pleated and drawstring linen trousers for everyday ease.",
    image: linenTrousersImage,
    alt: "Sand-beige pure Belgian linen trousers on a warm wooden clip hanger against a matte grey studio wall",
  },
  {
    title: "Linen Living",
    description: "Stonewashed throws, pillowcases, and table linens for calm spaces.",
    image: linenLivingImage,
    alt: "Stonewashed oatmeal Belgian linen throw draped on a warm wooden hanger against a matte grey studio wall",
  },
];

const COTTON_CARDS: ProductCard[] = [
  {
    title: "Cotton Shirts",
    description: "Relaxed organic cotton button-downs tailored for everyday comfort.",
    image: cottonShirtsImage,
    alt: "Soft chambray-blue organic cotton shirt on a warm wooden hanger against a matte grey studio wall",
  },
  {
    title: "Cotton Kurtas",
    description: "Mandarin-collar silhouettes with smooth weave and breathable ease.",
    image: cottonKurtasImage,
    alt: "Deep indigo organic cotton mandarin-collar kurta on a warm wooden hanger against a matte grey studio wall",
  },
  {
    title: "Cotton Trousers",
    description: "Easy-going pleated and drawstring cotton trousers for daily wear.",
    image: cottonTrousersImage,
    alt: "Deep indigo organic cotton trousers on a warm wooden clip hanger against a matte grey studio wall",
  },
  {
    title: "Cotton Living",
    description: "Soft percale throws, pillowcases, and table linens for calm spaces.",
    image: cottonLivingImage,
    alt: "Cream organic percale cotton throw draped on a warm wooden hanger against a matte grey studio wall",
  },
];

function FabricCardRow({
  heading,
  cards,
}: {
  heading: string;
  cards: ProductCard[];
}) {
  return (
    <div>
      <div className="mb-6 border-b border-neutral-200 pb-4">
        <h3 className="font-serif text-2xl font-medium tracking-tight text-neutral-950 sm:text-3xl">
          {heading}
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <article key={card.title} className="group">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                placeholder="blur"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3.5">
              <h4 className="font-serif text-lg font-medium tracking-tight text-neutral-950">
                {card.title}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function FabricCardsSection() {
  return (
    <section
      aria-label="Linen and Cotton collections"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        <FabricCardRow heading="Linen" cards={LINEN_CARDS} />

        {/* Editorial feature between Linen and Cotton */}
        <div className="relative grid grid-cols-1 gap-8 py-8 md:grid-cols-2 md:items-stretch md:gap-12 sm:py-12">
          <div className="w-full overflow-hidden bg-neutral-100">
            <Image
              src={centerFeatureImage}
              alt="Model wearing ivory embroidered linen co-ord set by linen by mathew"
              placeholder="blur"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-auto w-full"
            />
          </div>

          {/* Floating signature centered above left image and right content */}
          <div className="mx-auto flex w-full max-w-md items-center justify-center md:pointer-events-none md:absolute md:top-1/2 md:left-1/2 md:z-20 md:mx-0 md:w-[28rem] md:max-w-none md:-translate-x-1/2 md:-translate-y-1/2 lg:w-[34rem]">
            <SignatureLogo className="h-auto w-full overflow-visible" />
          </div>

          <div className="relative z-10 flex flex-col justify-between gap-6">
            <h3 className="font-serif text-2xl font-medium tracking-tight text-neutral-950 sm:text-3xl">
              The Story of Linen
            </h3>
            <div className="max-w-lg space-y-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
              <p>
                Long before cotton or modern weaves existed, linen was spun from
                the slender stalks of the flax plant. Early communities harvested
                and retted flax by riverbanks more than thirty thousand years ago.
              </p>
              <p>
                Across ancient Egypt and Mediterranean looms, linen was prized as
                woven light—treasured by artisans for its cool touch in relentless
                heat, quiet luster, and remarkable natural strength.
              </p>
              <p>
                Through historic weaving towns in Flanders and Normandy, master
                artisans refined flax into a slow, seasonal craft. Rain, sun, and
                morning dew worked together to soften each stalk on open fields.
              </p>
              <p>
                For generations, families passed down handwoven linen as lasting
                heirlooms. Unlike delicate fabrics that wear thin, flax grows
                stronger when damp and softer with every single wash.
              </p>
              <p>
                Along India&apos;s humid coasts and sunlit plains, breathable natural
                fibers have always shaped how people dress and live. Linen&apos;s airy
                weave lets warmth escape effortlessly from dawn until dusk.
              </p>
              <p>
                At linen by mathew, we carry that quiet heritage forward—pairing
                pure European flax with Indian craftsmanship to create breathable
                pieces made to stay with you for decades.
              </p>
            </div>
          </div>
        </div>

        <FabricCardRow heading="Cotton" cards={COTTON_CARDS} />
      </div>
    </section>
  );
}

