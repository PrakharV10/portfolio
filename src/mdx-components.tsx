import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-10 font-display text-2xl font-bold sm:text-[28px]" {...props} />,
  h3: (props) => <h3 className="mt-8 font-display text-xl font-bold" {...props} />,
  p: (props) => <p className="mt-4 text-base leading-[1.75] text-[#33373e] sm:text-[17px]" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-[1.7] text-[#33373e] sm:text-[17px]" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-[1.7] text-[#33373e] sm:text-[17px]" {...props} />,
  a: (props) => <a className="font-medium text-accent underline underline-offset-4 hover:text-accent-dark" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  code: (props) => <code className="rounded bg-soft px-1.5 py-0.5 font-mono text-[0.9em]" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
