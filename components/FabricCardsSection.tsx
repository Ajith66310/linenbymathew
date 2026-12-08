import Image, { type StaticImageData } from "next/image";
import centerFeatureImage from "@/public/fabric-card-section/FabricCardsSection-center-img.png";
import SignatureLogo from "@/components/SignatureLogo";
import linenShirtsImage from "@/public/images/linen-shirts.jpg";
import linenKurtasImage from "@/public/images/linen-kurtas.jpg";
import linenTrousersImage from "@/public/images/linen-trousers.jpg";
import linenLivingImage from "@/public/images/linen-living.jpg";
import cottonImage from "@/public/images/cotton.jpg";
import cottonLayersImage from "@/public/images/cotton-layers.jpg";
import cottonWeaveImage from "@/public/images/cotton-weave.jpg";
import cottonLivingImage from "@/public/images/cotton-living.jpg";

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
    alt: "Tailored natural oatmeal linen shirt on a light oak hanger",
  },
  {
    title: "Linen Kurtas",
    description: "Mandarin-collar silhouettes with natural wooden buttons and airy drape.",
    image: linenKurtasImage,
    alt: "Folded ivory pure linen kurta on a sunlit limestone plinth",
  },
  {
    title: "Linen Trousers",
    description: "Easy-going pleated and drawstring linen trousers for everyday ease.",
    image: linenTrousersImage,
    alt: "Sand-beige pure linen drawstring trousers draped over a white plinth",
  },
  {
    title: "Linen Living",
    description: "Stonewashed throws, pillowcases, and table linens for calm spaces.",
    image: linenLivingImage,
    alt: "Folded stonewashed linen throws, napkins, and dried flax stems",
  },
];

const COTTON_CARDS: ProductCard[] = [
  {
    title: "Organic Cotton Drape",
    description: "Breathable, light-catching cotton essentials crafted for daily comfort.",
    image: cottonImage,
    alt: "Softly draped natural cream organic cotton fabric in morning light",
  },
  {
    title: "Cotton Layered Weaves",
    description: "Fine combed cotton layers with a gentle handfeel against the skin.",
    image: cottonLayersImage,
    alt: "Close-up of layered cream organic cotton folds",
  },
  {
    title: "Matte Cotton Shirtings",
    description: "Crisp, smooth-textured organic cotton woven for all-season wear.",
    image: cottonWeaveImage,
    alt: "Macro detail of fine matte organic cotton weave",
  },
  {
    title: "Cotton Home & Table",
    description: "Neatly finished organic cotton table napkins and everyday home textiles.",
    image: cottonLivingImage,
    alt: "Folded cream and sand cotton table and home textiles",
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
        <div className="grid grid-cols-1 gap-8 py-8 md:grid-cols-2 md:items-stretch md:gap-12 sm:py-12">
          <div className="w-full overflow-hidden bg-neutral-100">
            <Image
              src={centerFeatureImage}
              alt="Model wearing ivory embroidered linen co-ord set by linen by mathew"
              placeholder="blur"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-auto w-full"
            />
          </div>

          <div className="relative z-10 flex flex-col justify-between gap-8 py-2">
            <div className="my-auto flex w-full max-w-lg items-center justify-start py-4 md:-ml-36 md:py-0 lg:-ml-48 lg:max-w-2xl xl:-ml-56">
              <SignatureLogo className="h-auto w-full overflow-visible" />
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base">
              Crafted between European flax fields and Indian looms, every piece
              balances breathable structure with an effortless, lived-in softness.
              Whether tailored in pure linen or fine organic cotton, our
              collections are made for calm, everyday living across every season.
            </p>
          </div>
        </div>

        <FabricCardRow heading="Cotton" cards={COTTON_CARDS} />
      </div>
    </section>
  );
}

