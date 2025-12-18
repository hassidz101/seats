# Event Seat Map – Fullstack Assignment

This project is a take-home assignment that includes a frontend React app and a backend Express API.
The goal was to build an interactive seat selection UI and a performant backend with caching, rate limiting and async handling.

The project is split into two folders:

frontend/
backend/

Both can be run seperately.

---

## Frontend (React + TypeScript)

The frontend shows an interactive seating map using SVG.
Seats are loaded from a JSON file and rendered based on their absolute position.

### Main features
- Loads seat data from public/venue.json
- Renders seats using SVG
- Seats can be selected with mouse or keyboard
- Max 8 seats can be selected
- Selected seats are saved in localStorage
- Shows seat details when a seat is clicked
- Basic accessibility (aria labels, keyboard focus)
- Works on desktop and mobile
- Zoom in / zoom out controls for mobile users

### Tech used
- React 18
- TypeScript (strict mode)
- Vite

### Run frontend
```
cd frontend
pnpm install
pnpm dev
```

App runs on:
http://localhost:5173

---

## Backend (Express + TypeScript)

The backend is an API that serves user data and focuses on performance and correctness.

### Main features
- Express server with TypeScript
- In-memory LRU cache with 60s TTL
- Cache hit / miss tracking
- Background task to clean expired cache
- Async queue to simulate DB calls
- Handles concurrent requests for same user
- Rate limiting:
  - 10 requests per minute
  - 5 requests per 10 seconds (burst)
- Manual cache clear endpoint
- Cache status endpoint with avg response time

### Endpoints
- GET /users/:id
- POST /users
- DELETE /cache
- GET /cache-status

### Run backend
```
cd backend
pnpm install
pnpm ts-node-dev src/index.ts
```

API runs on:
http://localhost:3000

---

## Architecture notes

Frontend and backend are kept seperated on purpose.
The frontend only cares about rendering seats and handling UI state.
The backend focuses on caching, rate limiting and async processing.

SVG was chosen instead of Canvas to keep the code easier to read and debug, while still being performant enough.

---

## Trade offs / TODOs

- Seat rendering could be moved to Canvas for very large arenas
- Accessibility can be improved further for screen readers
- Styling is basic and focused more on function than looks
- No automated tests were added due to time limits

---

## Final notes

This project was built with correctness and clarity in mind, not over-engineering.
Most core requirements are fully implemented and remaining parts are documented clearly.

Thanks for reviewing.
