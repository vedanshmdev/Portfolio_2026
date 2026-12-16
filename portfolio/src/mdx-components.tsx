import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ className, ...props }) => (
      <h2
        className={cn(
          "mt-14 mb-4 border-t border-border pt-6 text-2xl font-medium tracking-tight text-foreground first:mt-0",
          className
        )}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3
        className={cn("mt-10 mb-3 text-lg font-medium tracking-tight text-foreground", className)}
        {...props}
      />
    ),
    p: ({ className, ...props }) => (
      <p
        className={cn("mb-5 text-[1.0625rem] leading-[1.75] text-foreground/85", className)}
        {...props}
      />
    ),
    a: ({ className, ...props }) => (
      <a
        className={cn(
          "font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent",
          className
        )}
        {...props}
      />
    ),
    ul: ({ className, ...props }) => (
      <ul
        className={cn("mb-5 list-disc space-y-2 pl-6 text-[1.0625rem] text-foreground/85 marker:text-subtle", className)}
        {...props}
      />
    ),
    ol: ({ className, ...props }) => (
      <ol
        className={cn("mb-5 list-decimal space-y-2 pl-6 text-[1.0625rem] text-foreground/85 marker:text-subtle", className)}
        {...props}
      />
    ),
    li: ({ className, ...props }) => (
      <li className={cn("leading-relaxed", className)} {...props} />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        className={cn(
          "my-8 border-l-2 border-border-strong pl-5 text-muted-foreground",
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
            "rounded-sm border border-border bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground",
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
          "my-7 overflow-x-auto rounded-sm border border-border bg-muted/60 p-4 font-mono text-[0.8125rem] leading-relaxed text-foreground",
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
