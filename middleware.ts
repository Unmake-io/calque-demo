import { NextResponse, type NextRequest, type NextFetchEvent } from 'next/server';

// Calque (v2): counts the visits of AI crawlers (GPTBot, ClaudeBot, PerplexityBot…) to show which pages AI assistants
// read. Only requests whose user agent looks like a crawler are sent, in the background, to Calque; people's visits
// are never sent, and every request goes on untouched. Remove this file to stop. https://getcalque.com/docs/checks#ai-visits
const CALQUE = 'https://ingest.getcalque.com/v1/hit';
const KEY = 'cv_380b5a4b6fae1d4e68c79a69';
const BOT = /bot|crawl|spider|agent|gpt|claude|anthropic|perplexity|openai|bytespider|ccbot|meta-external|mistral|cohere|duckassist|amazonbot/i;

export function middleware(req: NextRequest, ev: NextFetchEvent) {
  const ua = req.headers.get('user-agent') || '';
  if (BOT.test(ua)) ev.waitUntil(fetch(CALQUE, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ k: KEY, p: req.nextUrl.pathname, ua, ip: (req.headers.get('x-forwarded-for') || '').split(',')[0], h: req.nextUrl.host, a: req.headers.get('accept') || '' }) }).catch(() => {}));
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next/|api/|.*\\.(?:png|jpe?g|gif|webp|avif|svg|ico|css|js|map|woff2?|ttf|mp4|webm|pdf)$).*)'] };
