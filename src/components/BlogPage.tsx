import { ArrowLeft, ArrowRight, BookOpen, Search } from 'lucide-react';
import { useState } from 'react';
import { BLOG_POSTS } from '../data/portfolioData';
import { BlogPost } from '../types/portfolio';
import { KorvaiTreeDiagram, TalaStackDiagram } from './RhythmRecursionDiagram';

type BlogFilter = 'All' | 'AI & Security' | 'Systems & DSA' | 'Art & Code';

interface BlogPageProps {
  initialPostId?: string | null;
  onBackHome?: () => void;
}

export function BlogPage({ initialPostId = null, onBackHome }: BlogPageProps) {
  const [filter, setFilter] = useState<BlogFilter>('All');
  const [query, setQuery] = useState('');
  const [activePost, setActivePost] = useState<BlogPost | null>(() =>
    initialPostId ? BLOG_POSTS.find((p) => p.id === initialPostId) ?? null : null
  );

  const filtered = BLOG_POSTS.filter((post) => {
    const matchesCategory = filter === 'All' ? true : post.category === filter;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (activePost) {
    return (
      <article className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <button
          type="button"
          onClick={() => setActivePost(null)}
          className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted hover:text-ink cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1.5" />
          Back to All Articles
        </button>

        <header className="mt-8 border-b border-hairline pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
            <span className="font-semibold text-terracotta">{activePost.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activePost.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{activePost.readTime}</span>
            {activePost.status && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-sage">{activePost.status}</span>
              </>
            )}
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
            {activePost.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {activePost.excerpt}
          </p>
        </header>

        <div className="mt-8 space-y-10">
          {activePost.outlineSections.map((sec) => {
            const paragraphs = sec.body.split('\n\n').filter(Boolean);
            return (
              <section key={sec.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-ink">
                  {sec.heading}
                </h2>
                <div className="space-y-4">
                  {paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="max-w-[65ch] text-base leading-relaxed text-ink/90"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {sec.codeBlock && (
                  <div className="overflow-hidden rounded-xl border-2 border-ink bg-ink text-canvas shadow-[4px_4px_0px_#d95d24]">
                    <div className="flex items-center justify-between border-b border-canvas/15 bg-ink px-4 py-2 font-mono text-xs text-canvas/75">
                      <span>{sec.codeBlock.label ?? sec.codeBlock.language}</span>
                      <span className="uppercase tracking-wider text-marigold">
                        {sec.codeBlock.language}
                      </span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-canvas">
                      <code>{sec.codeBlock.code}</code>
                    </pre>
                  </div>
                )}

                {sec.table && (
                  <div className="overflow-x-auto rounded-xl border-2 border-ink bg-paper shadow-[3px_3px_0px_#1c1815]">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b-2 border-ink bg-marigold/30 font-mono text-xs uppercase tracking-wider text-ink">
                          {sec.table.headers.map((head) => (
                            <th key={head} className="px-4 py-3 font-bold">
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hairline">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="transition-colors hover:bg-canvas/70"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 align-top leading-relaxed ${
                                  cIdx === 0
                                    ? 'font-semibold text-ink'
                                    : 'text-ink/85'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sec.subsections && (
                  <div className="space-y-6 pt-2">
                    {sec.subsections.map((sub) => (
                      <div key={sub.heading} className="space-y-3">
                        <h3 className="font-display text-lg font-bold text-ink">
                          {sub.heading}
                        </h3>
                        {sub.body
                          .split('\n\n')
                          .filter(Boolean)
                          .map((subPara, spIdx) => (
                            <p
                              key={spIdx}
                              className="max-w-[65ch] text-base leading-relaxed text-ink/90"
                            >
                              {subPara}
                            </p>
                          ))}
                        {sub.points && (
                          <ul className="space-y-2 pt-1 text-base leading-relaxed text-ink/90">
                            {sub.points.map((pt, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-1 text-xs font-bold text-terracotta"
                                >
                                  ▸
                                </span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {sec.storyNote && (
                  <div className="rounded-xl border border-ink bg-marigold/15 p-5">
                    <div className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
                      {sec.storyNote.label}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {sec.storyNote.text}
                    </p>
                  </div>
                )}

                {sec.diagram === 'korvai-tree' && <KorvaiTreeDiagram />}
                {sec.diagram === 'tala-stack' && <TalaStackDiagram />}

                {sec.points && (
                  <ul className="space-y-2 pt-1 text-base leading-relaxed text-ink/90">
                    {sec.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1 text-xs font-bold text-terracotta"
                        >
                          ▸
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>

        {activePost.draftPrompt && (
          <div className="mt-10 rounded-xl border border-hairline bg-paper p-5 text-sm text-ink-muted">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Draft Expansion Prompt:{' '}
            </span>
            {activePost.draftPrompt}
          </div>
        )}

        {/* End-of-article navigation so readers don't have to scroll back to the top */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-8">
          <button
            type="button"
            onClick={() => {
              setActivePost(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-2 rounded-lg border-2 border-ink bg-marigold px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink shadow-[3px_3px_0px_#1c1815] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#1c1815,0_0_20px_rgba(242,183,5,0.45)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1.5" />
            Return to Other Articles
          </button>

          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-lg border border-ink bg-paper px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink hover:bg-canvas cursor-pointer"
            >
              Back to Portfolio
            </button>
          )}
        </div>
      </article>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      {onBackHome && (
        <button
          type="button"
          onClick={onBackHome}
          className="group mb-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted hover:text-ink cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1.5" />
          Back to Portfolio
        </button>
      )}
      <div className="border-b border-hairline pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cobalt">
          Writing &amp; Engineering Notes
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          Blog
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          Essays and structured outlines on AI security, algorithm patterns, and balancing
          computer science with classical Bharatanatyam.
        </p>

        {/* Responsive Search + Category Filters */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter blog posts by topic"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-hairline bg-paper p-1 self-start"
          >
            {(['All', 'AI & Security', 'Systems & DSA', 'Art & Code'] as BlogFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === cat
                      ? 'bg-ink text-canvas'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {cat === 'All' ? 'All Essays' : cat}
                </button>
              )
            )}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog posts"
              className="w-full rounded-lg border border-hairline bg-paper py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Responsive Article List */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-hairline bg-paper p-8 text-center">
          <p className="font-display text-lg font-semibold text-ink">
            No matching articles found
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Try clearing your search or switching topic filters.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col justify-between rounded-xl border-2 border-ink bg-paper p-6 shadow-[4px_4px_0px_#1c1815] transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0px_#1c1815,0_0_26px_rgba(242,183,5,0.45)]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                  <span className="font-semibold text-terracotta">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-hairline pt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                  <BookOpen className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-terracotta" />
                  {post.outlineSections.some((sec) => Boolean(sec.diagram))
                    ? 'Full Essay + Diagrams'
                    : post.status === 'Full Essay'
                      ? 'Full Essay'
                      : `${post.outlineSections.length} outline sections`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActivePost(post);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group/read inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink hover:text-terracotta cursor-pointer"
                >
                  {post.status === 'Full Essay' ? 'Read Essay' : 'Read Outline'}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/read:translate-x-1.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
