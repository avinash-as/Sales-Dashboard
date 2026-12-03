import { serve } from '@hono/node/server';
import data from './transactions.json';

export default async function handler(req) {
  const { search, status, channel } = req.query;
  const filtered = data.filter(row => {
    if (status !== 'All' && row.status !== status) return false;
    if (channel !== 'All' && row.channel !== channel) return false;
    const term = search.toLowerCase().trim();
    return row.id.toLowerCase().includes(term) || row.service.toLowerCase().includes(term);
  });
  return new Response(JSON.stringify({ transactions: filtered }), { status: 200, headers: { 'Content-Type': 'application/json' });
}
