import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ className, ...props }) => (
      <h2
        className={cn(
          "mt-12 mb-4 text-2xl text-foreground first:mt-0 sm:text-3xl",
          className
        )}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3
        className={cn("mt-8 mb-3 text-xl text-foreground sm:text-2xl", className)}
        {...props}
      />
    ),
    p: ({ className, ...props }) => (
      <p
        className={cn("mb-5 text-base leading-relaxed text-foreground/90", className)}
        {...props}
      />
    ),
    a: ({ className, ...props }) => (
      <a
        className={cn(
          "font-medium text-accent underline-offset-4 transition-colors hover:underline",
          className
        )}
        {...props}
      />
    ),
    ul: ({ className, ...props }) => (
      <ul
        className={cn("mb-5 list-disc space-y-2 pl-6 text-foreground/90", className)}
        {...props}
      />
    ),
    ol: ({ className, ...props }) => (
      <ol
        className={cn("mb-5 list-decimal space-y-2 pl-6 text-foreground/90", className)}
        {...props}
      />
    ),
    li: ({ className, ...props }) => (
      <li className={cn("leading-relaxed", className)} {...props} />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        className={cn(
          "my-8 border-l-2 border-accent/40 pl-5 text-muted-foreground italic",
          className
        )}
        {...props}
      />
    ),
    hr: ({ className, ...props }) => (
      <hr className={cn("my-10 border-border/70", className)} {...props} />
    ),
    code: ({ className, children, ...props }) => {
      const isFencedBlock = Boolean(className?.includes("language-"));

      if (isFencedBlock) {
        return (
          <code className={cn("bg-transparent p-0 text-inherit", className)} {...props}>
            {children}
          </code>
        );
      }

      return (
        <code
          className={cn(
            "rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground",
            className
          )}
          {...props}
        >
          {children}
        </code>
      );
    },
    pre: ({ className, ...props }) => (
      <pre
        className={cn(
          "my-6 overflow-x-auto rounded-xl border border-border/70 bg-muted/50 p-4 font-mono text-sm leading-relaxed text-foreground",
          className
        )}
        {...props}
      />
    ),
    img: (props) => (
      <Image
        sizes="(max-width: 768px) 100vw, 50vw"
        className="my-8 h-auto w-full rounded-xl border border-border/60"
        {...(props as ImageProps)}
        alt={props.alt ?? ""}
      />
    ),
    ...components,
  };
}
