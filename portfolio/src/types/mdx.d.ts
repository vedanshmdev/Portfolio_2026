import type { MDXProps } from "mdx/types";

declare module "@content/articles/*.mdx" {
  export default function MDXContent(props: MDXProps): JSX.Element;
}
