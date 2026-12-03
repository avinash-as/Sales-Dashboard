import data from './transactions.json';

export default async function handler(req) {
  const gross_paid = data.filter(x => x.status === 'Paid').reduce((sum, x) => sum + x.amount_inr, 0);
  const result = {
    gross_paid_inr: gross_paid,
    transaction_count: data.length,
    paid_count: data.filter(x => x.status === 'Paid').length,
    pending_count: data.filter(x => x.status === 'Pending').length
  };
  return new Response(JSON.stringify(result), { status: 200, headers: { 'Content-Type': 'application/json' });
}
