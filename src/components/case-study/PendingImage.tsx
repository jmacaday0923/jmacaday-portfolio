import path from "node:path";
import Image from "next/image";
import sharp from "sharp";
import type { PendingImage as PendingImageData } from "@/data/projects";
import { cn } from "@/lib/cn";

type Layout = "page" | "plain" | "phones";

type PendingImageProps = {
  image: PendingImageData;
  layout?: Layout;
  sizes: string;
  className?: string;
};

// Runs at build time. Reads the image's size, or returns null when the file
// has not been added to public/ yet.
async function readSize(src: string) {
  try {
    const { width, height } = await sharp(
      path.join(process.cwd(), "public", src),
    ).metadata();
    return width && height ? { width, height } : null;
  } catch {
    return null;
  }
}

const phoneParts = [
  { position: "50% 0%", alt: "top" },
  { position: "50% 50%", alt: "middle" },
  { position: "50% 100%", alt: "end" },
];

export async function PendingImage({
  image,
  layout = "plain",
  sizes,
  className,
}: PendingImageProps) {
  const size = await readSize(image.src);

  if (!size) {
    return (
      <div
        role="img"
        aria-label={`Placeholder for ${image.placeholder}`}
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed border-line-strong bg-card p-8 text-center",
          layout === "page" && "aspect-16/10",
          layout === "plain" && "aspect-4/3",
          layout === "phones" && "aspect-16/10 md:aspect-21/9",
          className,
        )}
      >
        <p className="font-mono text-xs tracking-label text-accent uppercase">
          Placeholder
        </p>
        <p className="text-[17px] font-medium">{image.placeholder}</p>
        <p className="font-mono text-xs text-faint">public{image.src}</p>
      </div>
    );
  }

  if (layout === "phones") {
    // One full-page mobile export, shown as three phone screens.
    return (
      <ul
        className={cn(
          "-mx-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-8 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0",
          className,
        )}
      >
        {phoneParts.map((part) => (
          <li
            key={part.alt}
            className="w-[72vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none"
          >
            <Image
              src={image.src}
              alt={`${image.alt}, ${part.alt} of the page`}
              width={size.width}
              height={size.height}
              sizes="(min-width: 768px) 33vw, 72vw"
              style={{ objectPosition: part.position }}
              className="aspect-390/844 w-full rounded-[28px] border border-line-card bg-raised object-cover"
            />
          </li>
        ))}
      </ul>
    );
  }

  const img = (
    <Image
      src={image.src}
      alt={image.alt}
      width={size.width}
      height={size.height}
      sizes={sizes}
      className={cn("h-auto w-full", layout === "plain" && "rounded-card")}
    />
  );

  if (layout === "plain") {
    return <div className={className}>{img}</div>;
  }

  // A tall full-page export scrolls inside its frame.
  return (
    <div
      role="region"
      aria-label={`${image.alt} (scrolls)`}
      tabIndex={0}
      className={cn(
        "max-h-[min(1100px,80vh)] overflow-y-auto overscroll-contain rounded-card border border-line-card bg-raised",
        className,
      )}
    >
      {img}
    </div>
  );
}
