import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { docsLinkProps } from "@/lib/docs-link";
import { getDocs, getHeadings, type Doc } from "@/lib/docs.mjs";
import { Markdown } from "./markdown";
export function DocPage({ doc }: { doc: Doc }) {
  const titleId = getHeadings(doc.body)[0]?.id;
  const all = getDocs();
  const index = all.findIndex((x) => x.slug === doc.slug);
  const previous = all[index - 1],
    next = all[index + 1];
  const href = (slug: string) =>
    slug === "introduction" ? "/docs/" : `/docs/${slug}/`;
  return (
    <div className="docs-main-grid">
      <main id="main" tabIndex={-1} className="doc-article">
        <header className="doc-header" id={titleId && doc.previousHeadingIds?.[titleId]}>
          <p className="doc-breadcrumb">
            DOCUMENTATION / {doc.section.toUpperCase()}
          </p>
          <h1 id={titleId}>{doc.title}</h1>
          <p className="doc-description">{doc.description}</p>
          <a {...docsLinkProps} className="doc-source" href={doc.sourceUrl}>
            {doc.kind === "adapted" ? "Adapted from toolkit" : "Toolkit source"}{" "}
            · {doc.sourceRevision.slice(0, 7)} <ArrowUpRight size={11} />
          </a>
        </header>
        <Markdown
          body={doc.body}
          sourcePath={doc.sourcePath}
          previousHeadingIds={doc.previousHeadingIds}
        />
        <nav className="doc-pagination" aria-label="Previous and next guide">
          {previous && (
            <Link {...docsLinkProps} href={href(previous.slug)}>
              <span>PREVIOUS</span>← {previous.title}
            </Link>
          )}
          {next && (
            <Link {...docsLinkProps} href={href(next.slug)}>
              <span>NEXT</span>
              {next.title} →
            </Link>
          )}
        </nav>
      </main>
      <aside className="docs-toc" aria-label="On this page">
        <h2>On this page</h2>
        {doc.toc
          .filter((x) => x.level > 1 && x.level < 4)
          .map((heading) => (
            <a
              {...docsLinkProps}
              key={heading.id}
              href={`#${heading.id}`}
              data-level={heading.level}
            >
              {heading.text}
            </a>
          ))}
        <a {...docsLinkProps} className="toc-source" href={doc.sourceUrl}>
          View toolkit source ↗
        </a>
        <a
          {...docsLinkProps}
          href="https://github.com/tylerhuntington/monarchy.build/issues"
        >
          Report a docs issue ↗
        </a>
      </aside>
    </div>
  );
}
