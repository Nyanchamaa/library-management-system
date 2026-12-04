# Week 5 transactional core setup

## Apply the database changes
From the `api` folder, with your PostgreSQL `DATABASE_URL` configured:

```bash
npx prisma migrate dev --name add_borrowing_and_bookings
npx prisma generate
npm run build
npm test -- --runInBand
```

The migration adds `BorrowStatus`, `BookingStatus`, `BorrowRequest`, `Space`, and `Booking`. The existing seed script now creates three sample spaces; run `npx prisma db seed` after migration. You can also add spaces manually, for example:

```sql
INSERT INTO "Space" (name, description, capacity) VALUES
('Study Room A', 'Quiet individual study room', 1),
('Group Room B', 'Group study room', 6);
```

## Endpoints
- `POST /borrow-requests` (JWT): `{ "bookIds": [1, 2], "dueDate": "2027-01-15T23:59:59.000Z" }`
- `GET /borrow-requests` (JWT + LIBRARIAN)
- `PATCH /borrow-requests/:id` (JWT + LIBRARIAN): `{ "status": "RETURNED", "returnDate": "2027-01-17T12:00:00.000Z" }`
- `GET /bookings/spaces` (available spaces for the booking dropdown)
- `POST /bookings` (JWT): `{ "spaceId": 1, "startTime": "2027-01-10T09:00:00.000Z", "endTime": "2027-01-10T10:00:00.000Z" }`
- `GET /bookings` (JWT + LIBRARIAN)

Fine rate defaults to 10 per late day. Set `FINE_RATE_PER_DAY` in the API environment to change it. The fine calculator rounds any partial overdue day up to one day.

## Important
The API expects the librarian role value to be `LIBRARIAN`. The booking conflict check is performed on the server immediately before creation; for high-concurrency production use, consider adding a PostgreSQL exclusion constraint to make overlapping reservations impossible even under simultaneous requests. The optional React admin screens are not included; the protected admin API routes are implemented.
