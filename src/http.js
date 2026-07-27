import { createServer } from 'node:http';
import { createMember, getMember, listAnnouncements, listMembers } from './store.js';

async function readJson(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  return body ? JSON.parse(body) : {};
}

function send(res, status, payload) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

export function createApp() {
  return createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    try {
      if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { ok: true });
      if (req.method === 'GET' && url.pathname === '/members') return send(res, 200, { members: listMembers() });
      if (req.method === 'POST' && url.pathname === '/members') return send(res, 201, { member: createMember(await readJson(req)) });
      if (req.method === 'GET' && url.pathname.startsWith('/members/')) {
        const member = getMember(url.pathname.split('/').pop());
        return member ? send(res, 200, { member }) : send(res, 404, { error: 'member not found' });
      }
      if (req.method === 'GET' && url.pathname === '/announcements') return send(res, 200, { announcements: listAnnouncements() });
      return send(res, 404, { error: 'route not found' });
    } catch (error) {
      return send(res, 400, { error: error.message });
    }
  });
}
