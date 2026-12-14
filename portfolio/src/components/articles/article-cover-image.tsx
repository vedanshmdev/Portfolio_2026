import Image from "next/image";

type ArticleCoverImageProps = {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
};

export function ArticleCoverImage({
  src,
  alt,
  caption,
  priority = false,
}: ArticleCoverImageProps) {
  return (
    <figure className="my-10">
      <div className="overflow-hidden rounded-2xl border border-border/60 bg-muted/30">
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={630}
          priority={priority}
          className="h-auto w-full"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
