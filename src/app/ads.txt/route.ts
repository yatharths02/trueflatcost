export function GET() {
  const match = /^ca-pub-(\d{16})$/.exec(
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || '',
  );

  if (!match || match[1] === '0000000000000000') {
    return new Response('AdSense publisher is not configured.\n', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  return new Response(`google.com, pub-${match[1]}, DIRECT, f08c47fec0942fa0\n`, {
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
