import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  enterTarget,
  initialState,
  reduce,
  runSearch,
  type Option,
  type PagefindLike,
  type ResultData,
  type SearchEvent,
  type State,
} from '../src/components/search-state.ts';

const opt = (href: string): Option => ({ href, title: href, excerpt: '', kind: 'page' });
const apn = [opt('/hardware/grillo-slide/sim-and-apn'), opt('/support/faq'), opt('/hardware/grillo-slide')];

const run = (...events: SearchEvent[]) => events.reduce(reduce, initialState);
const withApnResults = () => {
  const typed = run({ type: 'input', query: 'APN' });
  return reduce(typed, { type: 'results', gen: typed.gen, options: apn, message: '' });
};

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => (resolve = r));
  return { promise, resolve };
}

// A store like the component's: runSearch reads and writes it between awaits.
function store(start: State) {
  let state = start;
  const shown: State[] = [];
  return {
    get: () => state,
    dispatch: (e: SearchEvent) => {
      state = reduce(state, e);
      if (e.type === 'results') shown.push(state);
    },
    shown,
  };
}

const page = (url: string, title: string): ResultData => ({ url, excerpt: '', meta: { title }, sub_results: [] });

test('changing the query drops the old options and selection at once', () => {
  let s = reduce(withApnResults(), { type: 'move', delta: 1 });
  assert.equal(enterTarget(s)?.href, '/hardware/grillo-slide/sim-and-apn');
  s = reduce(s, { type: 'input', query: 'firmware' });
  assert.deepEqual(s.options, []);
  assert.equal(s.active, -1);
  assert.equal(enterTarget(s), undefined, 'Enter before the new results arrive must not open an APN page');
});

test('clearing the query closes the list, and arrows cannot bring old results back', () => {
  let s = reduce(withApnResults(), { type: 'input', query: '' });
  assert.equal(s.open, false);
  assert.deepEqual(s.options, []);
  s = reduce(s, { type: 'move', delta: 1 });
  s = reduce(s, { type: 'move', delta: -1 });
  assert.equal(s.open, false);
  assert.equal(enterTarget(s), undefined);
});

test('results for an older query are ignored', () => {
  const first = run({ type: 'input', query: 'APN' });
  const second = reduce(first, { type: 'input', query: 'firmware' });
  const after = reduce(second, { type: 'results', gen: first.gen, options: apn, message: '' });
  assert.deepEqual(after, second);
});

test('dismissing while results are pending keeps the list closed when they arrive', () => {
  const typed = run({ type: 'input', query: 'APN' });
  const dismissed = reduce(typed, { type: 'dismiss' });
  const after = reduce(dismissed, { type: 'results', gen: typed.gen, options: apn, message: '' });
  assert.equal(after.open, false);
  assert.deepEqual(after.options, []);
});

test('ArrowUp from no selection opens the list and selects the last option', () => {
  const s = reduce(withApnResults(), { type: 'move', delta: -1 });
  assert.equal(s.open, true);
  assert.equal(s.active, apn.length - 1);
});

test('ArrowUp after Escape reopens the closed list on its last option', () => {
  let s = reduce(withApnResults(), { type: 'move', delta: 1 });
  s = reduce(s, { type: 'dismiss' });
  assert.equal(s.open, false);
  assert.equal(s.active, -1);
  s = reduce(s, { type: 'move', delta: -1 });
  assert.equal(s.open, true);
  assert.equal(s.active, apn.length - 1);
  assert.equal(enterTarget(s)?.href, apn.at(-1)!.href);
});

test('ArrowDown from no selection selects the first option; arrows wrap', () => {
  let s = reduce(withApnResults(), { type: 'move', delta: 1 });
  assert.equal(s.active, 0);
  s = reduce(s, { type: 'move', delta: -1 });
  assert.equal(s.active, apn.length - 1);
  s = reduce(s, { type: 'move', delta: 1 });
  assert.equal(s.active, 0);
});

test('Enter has no target while the list is closed', () => {
  const s = reduce(reduce(withApnResults(), { type: 'move', delta: 1 }), { type: 'dismiss' });
  assert.equal(enterTarget(s), undefined);
});

test('runSearch: dismissal during the search stage stops the results from showing', async () => {
  const search = deferred<Awaited<ReturnType<PagefindLike['debouncedSearch']>>>();
  const pf: PagefindLike = { debouncedSearch: () => search.promise };
  const s = store(run({ type: 'input', query: 'APN' }));
  const pending = runSearch(s.get, s.dispatch, pf, 'APN');
  s.dispatch({ type: 'dismiss' });
  search.resolve({ results: [{ data: async () => page('/support/faq.html', 'FAQ') }] });
  await pending;
  assert.equal(s.shown.length, 0);
  assert.equal(s.get().open, false);
});

test('runSearch: dismissal during the data stage stops the results from showing', async () => {
  const data = deferred<ResultData>();
  const s = store(run({ type: 'input', query: 'APN' }));
  let searched!: () => void;
  const searchDone = new Promise<void>((r) => (searched = r));
  const pf: PagefindLike = {
    debouncedSearch: async () => {
      queueMicrotask(searched);
      return { results: [{ data: () => data.promise }] };
    },
  };
  const pending = runSearch(s.get, s.dispatch, pf, 'APN');
  await searchDone;
  s.dispatch({ type: 'dismiss' });
  data.resolve(page('/support/faq.html', 'FAQ'));
  await pending;
  assert.equal(s.shown.length, 0);
  assert.equal(s.get().open, false);
});

test('runSearch: a query replaced while loading never shows its results', async () => {
  const search = deferred<Awaited<ReturnType<PagefindLike['debouncedSearch']>>>();
  const pf: PagefindLike = { debouncedSearch: () => search.promise };
  const s = store(run({ type: 'input', query: 'APN' }));
  const pending = runSearch(s.get, s.dispatch, pf, 'APN');
  s.dispatch({ type: 'input', query: 'firmware' });
  search.resolve({ results: [{ data: async () => page('/hardware/grillo-slide/sim-and-apn.html', 'APN') }] });
  await pending;
  assert.equal(s.shown.length, 0);
  assert.deepEqual(s.get().options, []);
});

test('runSearch: current results show with canonical URLs', async () => {
  const pf: PagefindLike = {
    debouncedSearch: async () => ({
      results: [{ data: async () => page('/hardware/grillo-slide/sim-and-apn.html', 'Fit the SIM and set the APN') }],
    }),
  };
  const s = store(run({ type: 'input', query: 'APN' }));
  await runSearch(s.get, s.dispatch, pf, 'APN');
  assert.equal(s.get().open, true);
  assert.deepEqual(s.get().options.map((o) => o.href), ['/hardware/grillo-slide/sim-and-apn']);
});

test('runSearch: no matches shows a message', async () => {
  const pf: PagefindLike = { debouncedSearch: async () => ({ results: [] }) };
  const s = store(run({ type: 'input', query: 'qqqq' }));
  await runSearch(s.get, s.dispatch, pf, 'qqqq');
  assert.equal(s.get().open, true);
  assert.equal(s.get().message, 'No results for “qqqq”.');
});
