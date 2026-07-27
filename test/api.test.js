import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/http.js';

function start() {
  const app = createApp();
  return new Promise(resolve => {
    app.listen(0, () => resolve({ app, baseUrl: `http://127.0.0.1:${app.address().port}` }));
  });
}

test('serves members and announcements', async () => {
  const { app, baseUrl } = await start();
  const members = await fetch(`${baseUrl}/members`).then(r => r.json());
  const announcements = await fetch(`${baseUrl}/announcements`).then(r => r.json());
  assert.equal(members.members.length >= 2, true);
  assert.equal(announcements.announcements[0].pinned, true);
  app.close();
});

test('creates a member', async () => {
  const { app, baseUrl } = await start();
  const res = await fetch(`${baseUrl}/members`, { method: 'POST', body: JSON.stringify({ username: 'Nova' }) });
  const body = await res.json();
  assert.equal(res.status, 201);
  assert.equal(body.member.username, 'Nova');
  app.close();
});
