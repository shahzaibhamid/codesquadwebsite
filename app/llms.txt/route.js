import { discoverySections, discoveryText } from '../../lib/discovery';

export const revalidate = 300;

export async function GET() {
  return new Response(discoveryText(await discoverySections()), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
