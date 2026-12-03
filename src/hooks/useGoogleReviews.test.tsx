import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { renderHook, waitFor, cleanup } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { unavailableReviewsResponse } from '../../supabase/functions/fetch-google-reviews/response';

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { functions: { invoke } } }));
import { useGoogleReviews } from './useGoogleReviews';

const reviews = [{ author: 'Test reviewer', rating: 5, text: 'Test review', time: 'Recently' }];
const clients: QueryClient[] = [];
function mountReviews() {
  const client = new QueryClient();
  clients.push(client);
  const wrapper = ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(() => useGoogleReviews(), { wrapper });
}

describe('optional Google reviews recovery', () => {
  beforeEach(() => {
    localStorage.clear();
    invoke.mockReset();
    // Each case advances beyond any module-local backoff from the preceding case.
    vi.setSystemTime(new Date(Date.now() + 120_000));
  });
  afterEach(() => {
    cleanup();
    clients.splice(0).forEach(client => client.clear());
  });

  it('reuses a successful response across fresh query clients without another API call', async () => {
    invoke.mockResolvedValue({ data: { ok: true, reviews }, error: null });
    const first = mountReviews();
    await waitFor(() => expect(first.result.current.data?.source).toBe('live'));
    first.unmount();
    const second = mountReviews();
    await waitFor(() => expect(second.result.current.data).toEqual({ reviews, source: 'cache' }));
    expect(invoke).toHaveBeenCalledTimes(1);
  });

  it('does not reuse a successful cache older than 24 hours', async () => {
    localStorage.setItem('cc_google_reviews_cache', JSON.stringify({ reviews, cachedAt: Date.now() - 86_400_000 }));
    invoke.mockResolvedValue({ data: { ok: true, reviews }, error: null });
    const hook = mountReviews();
    await waitFor(() => expect(hook.result.current.data?.source).toBe('live'));
    expect(invoke).toHaveBeenCalledTimes(1);
  });

  it('handles HTTP 429 with nonempty fallback and honors retry-after across remounts', async () => {
    invoke.mockResolvedValue({ data: null, error: new FunctionsHttpError(new Response('{}', {
      status: 429, headers: { 'Retry-After': '60' },
    })) });
    const first = mountReviews();
    await waitFor(() => expect(first.result.current.data?.source).toBe('fallback'));
    expect(first.result.current.data?.reviews.length).toBeGreaterThan(0);
    expect(first.result.current.isError).toBe(false);
    first.unmount();
    const second = mountReviews();
    await waitFor(() => expect(second.result.current.data?.source).toBe('fallback'));
    expect(invoke).toHaveBeenCalledTimes(1);
    second.unmount();
    vi.setSystemTime(new Date(Date.now() + 60_001));
    invoke.mockResolvedValue({ data: { ok: true, reviews }, error: null });
    const third = mountReviews();
    await waitFor(() => expect(third.result.current.data?.source).toBe('live'));
    expect(invoke).toHaveBeenCalledTimes(2);
  });

  it('degrades on invalid Google credentials without a retry storm or caching static data', async () => {
    invoke.mockResolvedValue({ data: { ok: false, status: 'SEARCH_ERROR', reviews: [] }, error: null });
    const hook = mountReviews();
    await waitFor(() => expect(hook.result.current.data?.source).toBe('fallback'));
    await hook.result.current.refetch();
    expect(invoke).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem('cc_google_reviews_cache')).toBeNull();
  });

  it('ignores corrupt cache and safely degrades on a network failure', async () => {
    localStorage.setItem('cc_google_reviews_cache', '{broken');
    invoke.mockRejectedValue(new Error('Network unavailable'));
    const hook = mountReviews();
    await waitFor(() => expect(hook.result.current.data?.source).toBe('fallback'));
    expect(hook.result.current.isError).toBe(false);
    expect(hook.result.current.data?.reviews.length).toBeGreaterThan(0);
  });

  it('returns explicit unavailable data and a 60-second backoff when the quota guard denies a refresh', async () => {
    const response = unavailableReviewsResponse({ 'Access-Control-Allow-Origin': 'https://example.test' });
    expect(response.status).toBe(200);
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe('https://example.test');
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    const data = await response.json();
    expect(data).toMatchObject({ ok: false, reviews: [], status: 'RATE_LIMITED', retryAfterSeconds: 60 });
    invoke.mockResolvedValue({ data, error: null });
    const hook = mountReviews();
    await waitFor(() => expect(hook.result.current.data?.source).toBe('fallback'));
    await hook.result.current.refetch();
    expect(invoke).toHaveBeenCalledTimes(1);
  });
});