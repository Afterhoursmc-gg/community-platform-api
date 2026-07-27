const members = new Map([
  ['u_1001', { id: 'u_1001', username: 'H0RII', roles: ['owner'], joinedAt: '2026-01-04' }],
  ['u_1002', { id: 'u_1002', username: 'Mira', roles: ['staff'], joinedAt: '2026-02-11' }]
]);

const announcements = [
  { id: 'a_001', title: 'Maintenance window', body: 'Planned maintenance on Friday at 20:00 UTC.', pinned: true },
  { id: 'a_002', title: 'New support hours', body: 'Support is now available every weekday.', pinned: false }
];

export function listMembers() {
  return [...members.values()].sort((a, b) => a.username.localeCompare(b.username));
}

export function getMember(id) {
  return members.get(id) ?? null;
}

export function createMember(input) {
  if (!input?.username || input.username.length < 2) {
    throw new Error('username is required');
  }
  const id = `u_${Math.random().toString(36).slice(2, 8)}`;
  const member = { id, username: input.username, roles: input.roles ?? ['member'], joinedAt: new Date().toISOString().slice(0, 10) };
  members.set(id, member);
  return member;
}

export function listAnnouncements() {
  return announcements.slice().sort((a, b) => Number(b.pinned) - Number(a.pinned));
}
