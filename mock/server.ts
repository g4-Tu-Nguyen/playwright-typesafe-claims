// mock/server.ts
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';

type Row = {
  id: string;
  memberId: string;
  type: string;
  amount: number;
  status: string;
  createdAt: string;
};
const db = new Map<string, Row>();

createServer(async (req, res) => {
  const send = (code: number, body?: unknown) =>
    res
      .writeHead(code, { 'content-type': 'application/json' })
      .end(body === undefined ? '' : JSON.stringify(body));
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');
  const id = pathname.split('/')[3] ?? '';

  if (pathname === '/claims') {
    const rows = [...db.values()].map(
      (c) =>
        `<tr data-testid="claim-${c.id}"><td>${c.memberId}</td><td>${c.type}</td><td>${c.amount}</td><td>${c.status}</td></tr>`,
    );
    return res
      .writeHead(200, { 'content-type': 'text/html' })
      .end(
        `<h1>Claims</h1><table><thead><tr><th>Member</th><th>Type</th><th>Amount</th><th>Status</th></tr></thead><tbody>${rows.join('')}</tbody></table>`,
      );
  }
  if (pathname === '/api/claims' && req.method === 'POST') {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    const input = JSON.parse(raw);
    if (!(input.amount > 0))
      return send(422, { code: 'INVALID_AMOUNT', message: 'amount must be > 0' });
    const claim: Row = {
      memberId: input.memberId,
      type: input.type,
      amount: input.amount,
      id: randomUUID(),
      status: 'SUBMITTED',
      createdAt: new Date().toISOString(),
    };
    db.set(claim.id, claim);
    return send(201, claim);
  }
  if (pathname.startsWith('/api/claims/') && req.method === 'GET') {
    const claim = db.get(id);
    return claim ? send(200, claim) : send(404, { code: 'NOT_FOUND', message: id });
  }
  if (pathname.startsWith('/api/claims/') && req.method === 'DELETE')
    return send(db.delete(id) ? 204 : 404);
  return send(404, { code: 'NOT_FOUND', message: pathname });
}).listen(4000);
