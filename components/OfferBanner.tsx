import Image from "next/image";
import Link from "next/link";
import offerBannerImage from "@/public/images/offer-banner.jpg";

export default function OfferBanner() {
  return (
    <section
      aria-labelledby="offer-banner-heading"
      className="w-full bg-white pb-16 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative min-h-[380px] overflow-hidden bg-neutral-100 sm:min-h-[440px] lg:min-h-[500px]">
          <Image
            src={offerBannerImage}
            alt="Model wearing natural ivory linen shirt and wide-leg linen trousers"
            fill
            placeholder="blur"
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-top sm:object-center"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#f6f1e9]/95 via-[#f6f1e9]/75 to-transparent sm:via-[#f6f1e9]/50"
          />

          <div className="relative z-10 flex min-h-[380px] max-w-xl flex-col justify-center px-6 py-12 sm:min-h-[440px] sm:px-12 lg:min-h-[500px] lg:px-16">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-600">
              First Order Offer
            </p>
            <h2
              id="offer-banner-heading"
              className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl"
            >
              10% Off Your First Linen Piece
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-700 sm:text-base">
              Experience breathable European flax and organic cotton tailored for
              the Indian climate. Use code{" "}
              <span className="font-medium tracking-wider text-neutral-950">
                LINEN10
              </span>{" "}
              on your first order.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="#collections"
                className="rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
              >
                Shop Collections
              </Link>
              <Link
                href="#contact"
                className="rounded-full border border-neutral-900/25 bg-white/80 px-6 py-2.5 text-sm font-medium text-neutral-900 backdrop-blur transition-colors hover:border-neutral-900/50 hover:bg-white"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

