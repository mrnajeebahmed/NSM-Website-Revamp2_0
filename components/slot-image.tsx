import Image from "next/image";
import type { Slot } from "@/lib/images";

export function SlotImage({
  image,
  priority = false,
  sizes,
  className = "",
}: {
  image: Slot;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
