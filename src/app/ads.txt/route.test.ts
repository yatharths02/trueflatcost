import { afterEach, describe, expect, it, vi } from 'vitest';
import { GET } from '@/app/ads.txt/route';

describe('ads.txt route', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('publishes the ads.txt seller record for a configured publisher', async () => {
    vi.stubEnv('NEXT_PUBLIC_ADSENSE_CLIENT', 'ca-pub-1234567890123456');

    const response = GET();

    expect(response.status).toBe(200);
    expect(await response.text()).toBe('google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n');
  });

  it('does not publish an invalid or placeholder publisher ID', () => {
    vi.stubEnv('NEXT_PUBLIC_ADSENSE_CLIENT', 'ca-pub-0000000000000000');

    expect(GET().status).toBe(404);
  });
});
