# Cheshire Transform UI (Angular)

A minimal Angular frontend that models a real-world pattern where the UI is built by a separate delivery team and integrates with a backend via clear API contracts.

This project implements a basic Flights → Booking flow with lazy-loaded feature routes and HTTP interceptors.

## Tech
- Angular (standalone components, lazy-loaded routes)
- TypeScript
- HttpClient interceptors (auth + correlation id)
- SSR-ready build output (optional)

## Getting started

### Prerequisites
- Node.js 18+ (recommended)
- Angular CLI installed (optional)

### Install
```bash
npm install



Run (dev)
ng serve


Open:

http://localhost:4200/flights

Build
ng build

How the app works

Go to Flights

Enter From / To / Date

Click Search

Click Book to open the booking form

Submit passenger details to generate a booking reference

Intended backend contract (CQRS style)

This UI is designed to integrate with a backend that separates reads (queries) from writes (commands):

Queries

GET /api/flights?from=MAN&to=CDG&date=2026-01-07

GET /api/bookings?userId=...

Commands

POST /api/bookings { flightId, passengerName, email }

POST /api/bookings/{id}/cancel

Project structure

src/app/core - cross-cutting concerns (auth, interceptors)

src/app/shared - shared UI and pages

src/app/features - feature areas (flights, bookings)

Next improvements

Replace stubbed data with FlightsApi + BookingsApi

Add loading/error states and retry handling

Add a simple auth flow + route guard

Add unit tests for pages and API clients