import type { EONETResponse } from '../types';

const EONET_BASE_URL = 'https://eonet.gsfc.nasa.gov/api/v3';

// NASA has thousands of events, so we only ask for the most recent ones.
// 200 is roughly 140 KB; the full set is over 3 MB and takes many seconds to load.
export const EVENT_LIMIT = 200;

export async function fetchWildfires(
  status: 'open' | 'closed' | 'all' = 'open',
  signal?: AbortSignal
): Promise<EONETResponse> {
  const params = new URLSearchParams({
    category: 'wildfires',
    status,
    limit: String(EVENT_LIMIT),
  });

  const response = await fetch(`${EONET_BASE_URL}/events?${params}`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch wildfires: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
