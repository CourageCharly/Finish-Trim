import Image from "next/image";
import { cn } from "@/lib";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  zoom?: boolean;
  fillParent?: boolean;
};

export default function Photo({
  src,
  alt,
  sizes,
  className,
  imageClassName,
  priority,
  zoom,
  fillParent,
}: Props) {
  return (
    <div
      className={cn(
        "overflow-hidden bg-sand",
        fillParent ? "absolute inset-0" : "relative",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("object-cover", zoom && "photo-zoom", imageClassName)}
      />
    </div>
  );
}
