import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "next-sanity";
import { urlFor } from "@/sanity/lib/image";
import { SITE_URL } from "@/lib/constants";

// Links to our own pages stay in the same tab; everything else opens a new one.
function isExternal(href: string | undefined) {
  if (!href || href.startsWith("/") || href.startsWith("#")) return false;
  try {
    const url = new URL(href);
    // mailto:, tel: and similar hand off to another app, so they don't need a new tab.
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    return url.hostname.replace(/^www\./, "") !== new URL(SITE_URL).hostname.replace(/^www\./, "");
  } catch {
    return false;
  }
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-[40px] mb-[14px] text-[28px] leading-tight font-bold tracking-[-0.02em] text-ink">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-[32px] mb-[10px] text-[21px] leading-tight font-bold tracking-[-0.01em] text-ink">
        {children}
      </h3>
    ),
    normal: ({ children }) => (
      <p className="mb-[20px] max-w-[65ch] text-[17px] leading-[1.7] text-ink/85">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-[24px] max-w-[65ch] border-l-[3px] border-flame pl-[20px] text-[17px] leading-[1.7] text-ink/70 italic">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ value, children }) => (
      <a
        href={value?.href}
        {...(isExternal(value?.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="text-ink underline decoration-flame decoration-2 underline-offset-2 hover:text-flame-hover"
      >
        {children}
      </a>
    ),
    strong: ({ children }) => (
      <strong className="font-bold text-ink">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-[20px] max-w-[65ch] list-disc space-y-[6px] pl-[24px] text-[17px] leading-[1.7] text-ink/85">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-[20px] max-w-[65ch] list-decimal space-y-[6px] pl-[24px] text-[17px] leading-[1.7] text-ink/85">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  types: {
    image: ({ value }) => (
      <span className="my-[28px] block overflow-hidden rounded-[14px]">
        <Image
          src={urlFor(value).width(1200).url()}
          alt={value?.alt ?? ""}
          width={1200}
          height={800}
          className="h-auto w-full"
        />
      </span>
    ),
  },
};

export function PostBody({ value }: { value: PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />;
}
