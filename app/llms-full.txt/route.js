import { parse } from 'node-html-parser';
import { discoverySections, discoveryText } from '../../lib/discovery';

export const revalidate = 300;

function bodyText(html) {
  const root = parse(html);
  for (const element of root.querySelectorAll('style, script, svg, noscript, template')) element.remove();
  return root.structuredText;
}

export async function GET() {
  return new Response(discoveryText(await discoverySections(), bodyText), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
