import Image from "next/image";
import bannerImage from "@/public/images/banner.jpg";

export default function Banner() {
  return (
    <section aria-label="Banner" className="relative h-[calc(100dvh-4rem)] w-full overflow-hidden">
      <Image
        src={bannerImage}
        alt="Natural Belgian linen fabrics draped on a sunlit limestone surface"
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-center"
      />
    </section>
  );
}
