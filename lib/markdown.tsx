import Link from "next/link";
import type { ReactNode } from "react";

const SITE_HOSTS = new Set(["www.yourlongevityscore.com", "yourlongevityscore.com"]);

function siteHref(raw: string): { href: string; external: boolean } {
  if (raw.startsWith("/")) {
    return { href: raw || "/", external: false };
  }
  try {
    const url = new URL(raw);
    if (SITE_HOSTS.has(url.hostname)) {
      return { href: `${url.pathname}${url.search}${url.hash}` || "/", external: false };
    }
    return { href: raw, external: true };
  } catch {
    return { href: raw, external: false };
  }
}

const INLINE_PATTERN = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = new RegExp(INLINE_PATTERN.source, "g");
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${index}`;
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={key} className="font-semibold text-gray-900">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("*")) {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    } else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const { href, external } = siteHref(link[2]);
        if (external) {
          nodes.push(
            <a
              key={key}
              href={href}
              className="font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link[1]}
            </a>,
          );
        } else {
          nodes.push(
            <Link
              key={key}
              href={href}
              className="font-medium text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
            >
              {link[1]}
            </Link>,
          );
        }
      }
    }
    last = match.index + token.length;
    index += 1;
  }

  if (last < text.length) {
    nodes.push(text.slice(last));
  }
  return nodes;
}

function isDisclaimer(block: string): boolean {
  const trimmed = block.trim();
  return (
    trimmed.startsWith("*") &&
    trimmed.endsWith("*") &&
    !trimmed.startsWith("**") &&
    /disclaimer|educational purposes/i.test(trimmed)
  );
}

export function Markdown({ source }: { source: string }) {
  const blocks = source
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n{2,}/);

  return (
    <div className="text-lg leading-relaxed text-gray-700">
      {blocks.map((block, index) => {
        const key = `block-${index}`;
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={key} className="mt-8 mb-3 text-xl font-semibold text-gray-900">
              {renderInline(trimmed.slice(4), key)}
            </h3>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={key} className="mt-10 mb-4 text-2xl font-semibold tracking-tight text-gray-900">
              {renderInline(trimmed.slice(3), key)}
            </h2>
          );
        }

        const lines = trimmed.split("\n");
        if (lines.every((line) => /^[-*]\s+/.test(line))) {
          return (
            <ul key={key} className="mb-4 list-disc space-y-2 pl-6">
              {lines.map((line, lineIndex) => (
                <li key={`${key}-${lineIndex}`}>{renderInline(line.replace(/^[-*]\s+/, ""), `${key}-${lineIndex}`)}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((line) => /^\d+\.\s+/.test(line))) {
          return (
            <ol key={key} className="mb-4 list-decimal space-y-2 pl-6">
              {lines.map((line, lineIndex) => (
                <li key={`${key}-${lineIndex}`}>{renderInline(line.replace(/^\d+\.\s+/, ""), `${key}-${lineIndex}`)}</li>
              ))}
            </ol>
          );
        }

        if (isDisclaimer(trimmed)) {
          return (
            <aside key={key} className="my-10 rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm leading-relaxed text-amber-950">
              {renderInline(trimmed.slice(1, -1), key)}
            </aside>
          );
        }

        return (
          <p key={key} className="mb-4">
            {renderInline(lines.join(" "), key)}
          </p>
        );
      })}
    </div>
  );
}
