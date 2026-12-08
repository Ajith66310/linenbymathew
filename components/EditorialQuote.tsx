import Image from "next/image";
import quotePortrait from "@/public/quote/bille.jpg";

export interface EditorialQuoteProps {
  topQuote?: string;
  bottomQuote?: string;
}

export default function EditorialQuote({
  topQuote = "“Linen has always been an effortless part of how I express myself. It's such an honest reflection of calm, unhurried living.",
  bottomQuote = "In my day-to-day, I reach for airy, relaxed linen. For longer evenings, I love tailored structure—and working with both styles feels completely natural.”",
}: EditorialQuoteProps) {
  return (
    <section
      aria-label="Linen editorial quote"
      className="w-full bg-white py-16 sm:py-24"
    >
      <figure className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <blockquote className="max-w-2xl space-y-8 sm:space-y-10">
          <p className="text-base leading-relaxed text-neutral-900 sm:text-lg">
            {topQuote}
          </p>

          <div className="mx-auto w-full max-w-md overflow-hidden bg-neutral-100 sm:max-w-lg">
            <Image
              src={quotePortrait}
              alt="Model wearing natural linen"
              placeholder="blur"
              sizes="(max-width: 640px) 100vw, 512px"
              className="h-auto w-full"
            />
          </div>

          <p className="text-base leading-relaxed text-neutral-900 sm:text-lg">
            {bottomQuote}
          </p>
        </blockquote>
      </figure>
    </section>
  );
}
