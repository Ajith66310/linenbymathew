import Image from "next/image";
import bannerImage from "@/public/banner/banner.png";

export default function Banner() {
  return (
    <section aria-label="Banner" className="relative h-[100dvh] w-full overflow-hidden">
      <Image
        src={bannerImage}
        alt="linen by mathew editorial banner"
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-top"
      />
    </section>
  );
}
