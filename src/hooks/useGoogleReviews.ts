import { useQuery } from "@tanstack/react-query";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { logger } from "@/lib/logger";

export interface GoogleReview {
  author: string;
  rating: number;
  text: string;
  time: string;
  photo?: string;
}

interface GoogleReviewsResponse {
  reviews: GoogleReview[];
  ok?: boolean;
  status?: string;
  error?: string;
  hint?: string;
  retryAfterSeconds?: number;
}

const CACHE_KEY = 'cc_google_reviews_cache';
const CACHE_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours
const RETRY_KEY = 'cc_google_reviews_retry_after';
const RETRY_DELAY_MS = 60 * 1000;
let retryAfter = 0;

// Curated fallback reviews for graceful degradation
const FALLBACK_REVIEWS: GoogleReview[] = [
  {
    author: "Maria G.",
    rating: 5,
    text: "Kasandra made our home buying journey so smooth. She truly cares about her clients and the community.",
    time: "2 months ago",
  },
  {
    author: "Roberto S.",
    rating: 5,
    text: "Professional, knowledgeable, and always available to answer questions. Best realtor in Tucson!",
    time: "3 months ago",
  },
  {
    author: "Jennifer L.",
    rating: 5,
    text: "Kasandra went above and beyond to help us find our dream home. Her dedication is unmatched.",
    time: "1 month ago",
  },
  {
    author: "Carlos M.",
    rating: 5,
    text: "Excelente servicio. Kasandra nos ayudó a entender cada paso del proceso. ¡Muy recomendada!",
    time: "2 months ago",
  },
  {
    author: "Patricia H.",
    rating: 5,
    text: "We sold our home in record time thanks to Kasandra's expertise and marketing strategy.",
    time: "4 months ago",
  },
];

interface CachedReviews {
  reviews: GoogleReview[];
  cachedAt: number;
}

function readCachedReviews(): GoogleReview[] | undefined {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const { reviews, cachedAt }: CachedReviews = JSON.parse(cached);
      if (Number.isFinite(cachedAt) && Date.now() - cachedAt >= 0 &&
          Date.now() - cachedAt < CACHE_TTL_MS && Array.isArray(reviews) && reviews.length > 0 &&
          reviews.every(review => typeof review?.author === 'string' && typeof review?.text === 'string' &&
            typeof review?.time === 'string' && Number.isFinite(review?.rating))) {
        return reviews;
      }
    }
  } catch {
    // Corrupt or unavailable storage must not prevent the static fallback.
  }
}

function nextRetryAt(): number {
  try {
    const persisted = Number(localStorage.getItem(RETRY_KEY));
    return Math.max(retryAfter, Number.isFinite(persisted) ? persisted : 0);
  } catch {
    return retryAfter;
  }
}

function deferRetry(seconds?: number) {
  const delay = typeof seconds === 'number' && Number.isFinite(seconds) && seconds > 0
    ? seconds * 1000 : RETRY_DELAY_MS;
  retryAfter = Date.now() + delay;
  try {
    localStorage.setItem(RETRY_KEY, String(retryAfter));
  } catch {
    // The in-memory deadline still prevents immediate retries.
  }
}

async function fetchGoogleReviews(): Promise<GoogleReviewsResult> {
  // Reuse a successful live response across page reloads before spending API quota.
  const cached = readCachedReviews();
  if (cached) return { reviews: cached, source: 'cache' };
  if (Date.now() < nextRetryAt()) return { reviews: FALLBACK_REVIEWS, source: 'fallback' };

  try {
    const { data, error } = await supabase.functions.invoke<GoogleReviewsResponse>(
      "fetch-google-reviews"
    );

    if (!error && data?.ok && data.reviews && data.reviews.length > 0) {
      // Cache successful response
      const cacheData: CachedReviews = {
        reviews: data.reviews,
        cachedAt: Date.now(),
      };
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
      } catch (e) {
        logger.warn('[GoogleReviews] Failed to cache reviews:', e);
      }
      return { reviews: data.reviews, source: 'live' };
    }

    let retrySeconds = data?.retryAfterSeconds;
    if (error instanceof FunctionsHttpError) {
      // Preserve compatibility with older deployments returning HTTP 429.
      const header = Number(error.context.headers.get('Retry-After'));
      if (Number.isFinite(header) && header > 0) retrySeconds = header;
    }
    deferRetry(retrySeconds);
    if (data?.error) {
      logger.warn('[GoogleReviews] API returned error:', data.status, data.error);
    }
  } catch (e) {
    deferRetry();
    logger.warn('[GoogleReviews] API call failed:', e);
  }

  // Static fallback is never cached as a verified Google response.
  if (import.meta.env.DEV) logger.log('[GoogleReviews] Using fallback reviews');
  return { reviews: FALLBACK_REVIEWS, source: 'fallback' };
}

export type ReviewsSource = 'live' | 'cache' | 'fallback';

export interface GoogleReviewsResult {
  reviews: GoogleReview[];
  source: ReviewsSource;
}

export const useGoogleReviews = () => {
  return useQuery({
    queryKey: ["google-reviews"],
    queryFn: async (): Promise<GoogleReviewsResult> => {
      return fetchGoogleReviews();
    },
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: CACHE_TTL_MS,
    retry: false, // Optional data resolves through cache/fallback instead of retry storms.
    refetchOnWindowFocus: false,
  });
};
