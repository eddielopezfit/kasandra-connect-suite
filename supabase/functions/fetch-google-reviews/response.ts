/** Optional review data must degrade without turning the page into an error. */
export function unavailableReviewsResponse(corsHeaders: Record<string, string>): Response {
  return new Response(
    JSON.stringify({
      ok: false,
      reviews: [],
      status: 'RATE_LIMITED',
      error: 'Review refresh temporarily unavailable.',
      retryAfterSeconds: 60,
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } },
  );
}