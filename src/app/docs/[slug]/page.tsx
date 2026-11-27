import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowLeft, IconArrowRight, IconPencil } from "@tabler/icons-react";

import { DocMarkdown } from "@/components/docs/doc-markdown";
import { DocsNav, DocsToc, MobileDocsNav } from "@/components/docs/docs-nav";
import { SiteFooter, SiteHeader } from "@/components/site/site-header";
import { docs, docsNav, getDoc } from "@/lib/docs";

const EDIT_BASE = "https://github.com/anzonathan/Anthill-Website/edit/main/content/docs/";

export const dynamicParams = false;

export function generateStaticParams() {
  return docs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/docs/[slug]">): Promise<Metadata> {
  const doc = getDoc((await params).slug);
  return doc ? { title: `${doc.title} · Docs`, description: doc.description } : {};
}

export default async function DocPage({ params }: PageProps<"/docs/[slug]">) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();

  const i = docs.indexOf(doc);
  const prev = docs[i - 1];
  const next = docs[i + 1];

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SiteHeader />
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-10 px-4 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8 xl:grid-cols-[240px_minmax(0,1fr)_200px]">
        <aside className="hidden lg:block">
          <div className="sticky top-16 max-h-[calc(100svh-4rem)] overflow-y-auto py-8 pr-2">
            <DocsNav groups={docsNav} current={doc.slug} />
          </div>
        </aside>

        <main className="min-w-0 py-8 lg:py-10">
          <MobileDocsNav groups={docsNav} current={doc.slug} crumb={`${doc.category} / ${doc.title}`} />
          <article className="max-w-3xl">
            <p className="eyebrow text-primary">{doc.category}</p>
            <h1 className="mt-2 text-4xl leading-none font-bold tracking-[-0.05em] md:text-5xl">{doc.title}</h1>
            {doc.description && <p className="mt-4 text-lg text-muted-foreground">{doc.description}</p>}
            <div className="mt-8">
              <DocMarkdown>{doc.body}</DocMarkdown>
            </div>

            <div className="mt-12 border-t pt-6">
              <a
                href={EDIT_BASE + doc.file}
                target="_blank"
                rel="noreferrer"
                className="eyebrow inline-flex items-center gap-2 text-muted-foreground hover:text-primary"
              >
                <IconPencil className="size-4" /> Edit this page
              </a>
            </div>
            <nav aria-label="Pagination" className="mt-6 grid gap-4 sm:grid-cols-2">
              {prev ? (
                <Link href={`/docs/${prev.slug}`} className="group border p-4 transition-shadow hover:shadow-brand">
                  <span className="eyebrow flex items-center gap-1 text-muted-foreground">
                    <IconArrowLeft className="size-3.5" /> Previous
                  </span>
                  <span className="mt-1 block font-semibold group-hover:text-primary">{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={`/docs/${next.slug}`} className="group border p-4 text-right transition-shadow hover:shadow-brand">
                  <span className="eyebrow flex items-center justify-end gap-1 text-muted-foreground">
                    Next <IconArrowRight className="size-3.5" />
                  </span>
                  <span className="mt-1 block font-semibold group-hover:text-primary">{next.title}</span>
                </Link>
              )}
            </nav>
          </article>
        </main>

        <aside className="hidden xl:block">
          <div className="sticky top-16 py-10">
            <DocsToc headings={doc.headings} />
          </div>
        </aside>
      </div>
      <SiteFooter />
    </div>
  );
}
