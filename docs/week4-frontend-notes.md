# Week 4 frontend implementation notes

The client now includes a reducer-based reading list stored in browser localStorage, login and registration forms, token-based route protection, a space-booking form, and a navbar reading-list count.

## Existing API integration

- `POST /auth/register` expects `{ name, email, password }` and returns `access_token` plus `user`.
- `POST /auth/login` expects `{ email, password }` and returns `access_token` plus `user`.
- The JWT is stored in `localStorage` as `access_token`.

## Backend work still required for live booking persistence

The Week 3 NestJS backend currently has no `POST /spaces/bookings` route or space/booking Prisma model. The booking form submits to that route with the bearer token, so it will display the API error until that backend endpoint is implemented. The Week 4 requirements provided here only specify the frontend booking form fields and protected route.

## Guest reading list

The reading list is persisted in localStorage and is retained when a guest logs in. The backend currently has no endpoint or database model for saving/merging reading lists to a user account, so cross-device account-level syncing is not implemented.
