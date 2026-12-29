# Assignment 4 – Railway Ticket Booking GraphQL API

Install and run:

```bash
npm install
npm start
```

Open GraphiQL at `http://localhost:3004/graphql`.

Sample query:
```graphql
{
  searchTrains(source: "Delhi", destination: "Jaipur") {
    id trainNumber name availableSeats
  }
}
```

Sample booking mutation:
```graphql
mutation {
  bookTicket(input: {
    trainId: "T1",
    passengerId: "P1",
    seatClass: SLEEPER
  }) {
    pnr status seatClass
    train { name availableSeats }
    passenger { name }
  }
}
```

Sample PNR query:
```graphql
{
  bookingByPNR(pnr: "100001") {
    pnr status
    train { name source destination }
    passenger { name age }
  }
}
```

Sample cancellation:
```graphql
mutation {
  cancelTicket(pnr: "100001") { pnr status train { availableSeats } }
}
```

Seed passengers: `P1` and `P2`. Seed trains: `T1`, `T2`, `T3`. Data is in memory.
