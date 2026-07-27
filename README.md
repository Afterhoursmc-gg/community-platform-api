# Community platform API

A small Node.js API for community member profiles, roles and announcements.

This is a public sample project. It shows the structure I use for lightweight backend services without exposing any private production code.

## Features

- health endpoint
- member list and lookup
- member creation with validation
- pinned announcements
- zero framework dependency
- Node test suite

## Run

```bash
npm test
npm start
```

The API listens on port `3000` by default.

## Endpoints

```txt
GET  /health
GET  /members
POST /members
GET  /members/:id
GET  /announcements
```

## Example

```bash
curl http://localhost:3000/members
```

## Notes

The sample uses an in-memory store so it is easy to read and run. In production I usually wire this style of API to PostgreSQL, MySQL or SQLite depending on the project.
