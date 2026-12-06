import variants from "../../data/imageVariants.json";
import { cn } from "../../lib/cn";

export function Figure({
  image,
  className,
  frameClassName,
  imgClassName,
  sizes = "100vw",
  priority = false,
  parallax = false,
  zoom = false,
  caption = true,
  credit = true,
  overlay,
}) {
  const meta = variants[image.key];
  if (!meta) return null;

  const srcSet = meta.widths
    .map((width) => `/images/opt/${image.key}-${width}.webp ${width}w`)
    .join(", ");
  const fallback = `/images/opt/${image.key}-${meta.widths.at(-1)}.webp`;

  return (
    <figure className={cn("relative", className)}>
      <div
        className={cn(
          "relative overflow-hidden bg-graphite",
          frameClassName,
        )}
      >
        <div
          className={cn(
            "absolute inset-x-0 -top-[6%] h-[112%]",
            (parallax || zoom) && "will-change-transform",
          )}
          data-parallax={parallax ? "" : undefined}
          data-zoom={zoom ? "" : undefined}
        >
          <picture>
            <source type="image/webp" srcSet={srcSet} sizes={sizes} />
            <img
              src={fallback}
              alt={image.alt}
              width={meta.width}
              height={meta.height}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              decoding="async"
              className={cn(
                "h-full w-full object-cover",
                image.position,
                imgClassName,
              )}
            />
          </picture>
        </div>
        {overlay}
      </div>

      {(caption || credit) && (
        <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-mist/80">
          {caption ? <span className="max-w-[72%]">{image.caption}</span> : null}
          {credit ? (
            <span className="text-mist/70">
              {image.credit} · {image.license}
            </span>
          ) : null}
        </figcaption>
      )}
    </figure>
  );
}
