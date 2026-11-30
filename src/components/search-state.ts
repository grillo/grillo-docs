// State of the header search: a combobox whose options come from an async Pagefind search.
// `gen` counts query edits and dismissals. Results carry the generation they were started in,
// and are dropped if anything happened since, so a stale search can never show or be opened.

export type Option = { href: string; title: string; excerpt: string; kind: 'page' | 'section' };

export type State = {
  query: string;
  gen: number;
  open: boolean;
  pending: boolean;
  options: Option[];
  active: number;
  message: string;
};

export type SearchEvent =
  | { type: 'input'; query: string }
  | { type: 'results'; gen: number; options: Option[]; message: string }
  | { type: 'dismiss' }
  | { type: 'focus' }
  | { type: 'move'; delta: 1 | -1 }
  | { type: 'hover'; index: number };

export const initialState: State = {
  query: '',
  gen: 0,
  open: false,
  pending: false,
  options: [],
  active: -1,
  message: '',
};

export function reduce(s: State, e: SearchEvent): State {
  switch (e.type) {
    case 'input': {
      const query = e.query.trim();
      return {
        query,
        gen: s.gen + 1,
        open: query !== '',
        pending: query !== '',
        options: [],
        active: -1,
        message: query ? 'Searching…' : '',
      };
    }
    case 'results':
      if (e.gen !== s.gen) return s;
      return { ...s, pending: false, open: true, options: e.options, active: -1, message: e.message };
    case 'dismiss':
      // A dismissed pending search is abandoned: its results arrive with an old generation.
      return {
        ...s,
        gen: s.gen + 1,
        open: false,
        pending: false,
        active: -1,
        message: s.pending ? '' : s.message,
      };
    case 'focus':
      return s.query && !s.pending && (s.options.length || s.message) ? { ...s, open: true } : s;
    case 'move': {
      const n = s.options.length;
      if (s.pending || n === 0) return s;
      const from = s.open ? s.active : -1;
      const active = from < 0 ? (e.delta > 0 ? 0 : n - 1) : (from + e.delta + n) % n;
      return { ...s, open: true, active };
    }
    case 'hover':
      return s.open && e.index >= 0 && e.index < s.options.length ? { ...s, active: e.index } : s;
  }
}

/** The option Enter opens: the selected one, else the first, and only from an open, settled list. */
export function enterTarget(s: State): Option | undefined {
  if (!s.open || s.pending) return undefined;
  return s.options[s.active >= 0 ? s.active : 0];
}

export type SubResult = { title: string; url: string; excerpt: string };
export type ResultData = { url: string; excerpt: string; meta: { title?: string }; sub_results: SubResult[] };
export type PagefindLike = {
  debouncedSearch: (
    q: string,
    o?: object,
    ms?: number,
  ) => Promise<{ results: { data: () => Promise<ResultData> }[] } | null>;
};

const MAX_PAGES = 8;
const MAX_SECTIONS = 3;

// Pages are built as hardware/grillo-pulse.html, so Pagefind returns .html URLs; show the canonical one.
export const canonical = (href: string) => href.replace(/(?:\/index)?\.html(?=#|$)/, '') || '/';

export function toOptions(pages: ResultData[]): Option[] {
  return pages.flatMap((page) => {
    const url = canonical(page.url);
    const sections = page.sub_results
      .filter((s) => canonical(s.url) !== url && !s.url.endsWith('#_top'))
      .slice(0, MAX_SECTIONS);
    return [
      { href: url, title: page.meta.title ?? url, excerpt: sections.length ? '' : page.excerpt, kind: 'page' as const },
      ...sections.map((s) => ({ href: canonical(s.url), title: s.title, excerpt: s.excerpt, kind: 'section' as const })),
    ];
  });
}

/** Search for `query` and dispatch its results, unless the query changed or the list was dismissed meanwhile. */
export async function runSearch(
  get: () => State,
  dispatch: (e: SearchEvent) => void,
  pagefind: PagefindLike | Promise<PagefindLike>,
  query: string,
  noResults = 'No results for “{query}”.',
): Promise<void> {
  const gen = get().gen;
  const current = () => get().gen === gen;
  const pf = await pagefind;
  if (!current()) return;
  const found = await pf.debouncedSearch(query, {}, 150);
  if (found === null || !current()) return;
  const pages = await Promise.all(found.results.slice(0, MAX_PAGES).map((r) => r.data()));
  if (!current()) return;
  dispatch({ type: 'results', gen, options: toOptions(pages), message: pages.length ? '' : noResults.replace('{query}', () => query) });
}
