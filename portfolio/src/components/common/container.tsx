import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentProps<"div"> & {
  as?: "div" | "section" | "header" | "footer" | "main";
  narrow?: boolean;
};

export function Container({
  as: Component = "div",
  narrow = false,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-6 sm:px-8",
        narrow ? "max-w-prose" : "max-w-content",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
