import Image from "next/image";

interface FeatureItem {
  title: string;
  description: string;
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
  iconClassName?: string;
}

const FEATURES: FeatureItem[] = [
  {
    title: "Two-Year Warranty",
    description:
      "Experience lasting quality with our pieces, backed by a 2-year warranty for your peace of mind.",
    iconSrc: "/whychooseus/2-year-warranty.svg",
    iconWidth: 84,
    iconHeight: 72,
    iconClassName: "h-[72px] w-auto object-contain",
  },
  {
    title: "Free Shipping",
    description:
      "Every time you spend $150 or more, we provide complimentary delivery right to your doorstep.",
    iconSrc: "/whychooseus/free-shipping.svg",
    iconWidth: 96,
    iconHeight: 96,
  },
  {
    title: "Great Customer Support",
    description:
      "Feel free to contact us anytime at hello@linenbymathew.com. We are always here to help you.",
    iconSrc: "/whychooseus/customer-support.svg",
    iconWidth: 96,
    iconHeight: 96,
  },
  {
    title: "Certified Linen",
    description:
      "Made from European Flax and OEKO-TEX Standard 100 certified linen for safe, responsibly produced textiles.",
    iconSrc: "/whychooseus/certified-linen.svg",
    iconWidth: 96,
    iconHeight: 96,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      aria-labelledby="why-heading"
      className="w-full bg-white pt-6 pb-16 sm:pt-8 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="why-heading"
          className="text-center font-serif text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl"
        >
          Why Linen by Mathew?
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center">
              <div className="flex h-24 items-end justify-center pb-1">
                <Image
                  src={feature.iconSrc}
                  alt=""
                  width={feature.iconWidth}
                  height={feature.iconHeight}
                  className={feature.iconClassName ?? "h-24 w-auto object-contain"}
                />
              </div>
              <h3 className="mt-4 font-serif text-xl font-medium tracking-tight text-neutral-950">
                {feature.title}
              </h3>
              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-neutral-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
