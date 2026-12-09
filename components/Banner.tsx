import Image from "next/image";
import bannerImage from "@/public/banner/banner.png";

export default function Banner() {
  return (
    <section aria-label="Banner" className="relative w-full overflow-hidden">
      <Image
        src={bannerImage}
        alt="linen by mathew editorial banner"
        preload
        placeholder="blur"
        sizes="100vw"
        className="h-auto w-full"
      />

      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="mx-auto flex h-full max-w-7xl items-end px-4 pb-6 sm:px-6 sm:pb-12 lg:px-8 lg:pb-46">
          <p className="max-w-sm text-xs leading-relaxed font-light tracking-wide text-white/90 sm:text-base">
            Pure European linen woven for breathable ease,
            <br className="hidden sm:inline" /> crafted to soften naturally with every wear.
          </p>
        </div>
      </div>
    </section>
  );
}
