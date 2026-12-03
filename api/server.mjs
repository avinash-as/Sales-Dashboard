import http from 'node:http';
import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync(new URL('./transactions.json', import.meta.url), 'utf8'));
const server = http.createServer((req,res) => {
 const url = new URL(req.url, 'http://127.0.0.1');
 const mode = url.searchParams.get('scenario') || 'normal';
 const send = (status, data) => { res.writeHead(status, {'Content-Type':'application/json','Cache-Control':'no-store'}); res.end(JSON.stringify(data)); };
 if (req.method !== 'GET') return send(405,{error:'Method not allowed'});
 if (!['/api/summary','/api/transactions'].includes(url.pathname)) return send(404,{error:'Not found'});
 if (mode === 'error') return send(503,{error:'Service temporarily unavailable'});
 if (!['normal','empty','slow'].includes(mode)) return send(400,{error:'Unknown scenario'});
 const data = mode === 'empty' ? [] : rows;
 const result = url.pathname === '/api/transactions' ? {transactions:data} : {
 gross_paid_inr:data.filter(x=>x.status==='Paid').reduce((sum,x)=>sum+x.amount_inr,0),
 transaction_count:data.length,paid_count:data.filter(x=>x.status==='Paid').length,pending_count:data.filter(x=>x.status==='Pending').length};
 setTimeout(()=>send(200,result), mode === 'slow' ? 1500 : 100);
});
server.listen(Number(process.env.PORT || 4175),'127.0.0.1',()=>console.log('Local reference API ready'));
