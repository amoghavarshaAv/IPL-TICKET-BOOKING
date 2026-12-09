# IPL 2027 Ticket Booking Web Application

A full-stack **React + Vite** ticket booking web application for IPL 2027 backed by **Supabase (PostgreSQL)**. Users can browse live match schedules, filter fixtures by team, book match tickets with real-time price calculation, and view confirmed bookings persisted in Supabase with automatic seat inventory updates.

---

## Features

- **Live Match Schedule & Filtering:** Fetches upcoming fixtures from Supabase (`public.matches`), displaying teams, match date/time, venue, ticket price, and real-time `available_seats`, with dynamic filtering by team.
- **Interactive Ticket Booking & Live Summary:** Selecting a match updates a live booking summary card with per-ticket pricing, seat availability, and total cost calculation before confirmation.
- **PostgreSQL Persistence & Seat Management:** Submitting a booking inserts a record into `public.bookings` and decrements `available_seats` in `public.matches`.
- **Bookings Ledger:** Displays all recorded ticket bookings (`ID`, `Attendee`, `Match`, `Tickets`, `Total Price`) directly from Supabase.
- **Responsive UI:** Custom Deep Royal Blue (`#0b1d3a`) and Gold (`#f4c430`) theme with responsive CSS Grid/Flexbox layouts and mobile navigation.

---

## Tech Stack

- **Frontend:** React, Vite, JavaScript (ES6+), HTML5, CSS3
- **Backend / Database:** Supabase (`@supabase/supabase-js`), PostgreSQL
- **Version Control:** Git & GitHub ([`amoghavarshaAv/IPL-TICKET-BOOKING`](https://github.com/amoghavarshaAv/IPL-TICKET-BOOKING))

---

## Project Structure

```text
IPL-TICKET-BOOKING/
├── ipl-react-booking/           # React + Vite + Supabase application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Hero.jsx         # Hero banner & quick navigation actions
│   │   │   ├── MatchCard.jsx    # Individual match fixture & seat badge card
│   │   │   └── Navbar.jsx       # Fixed responsive navigation bar
│   │   ├── App.css              # Global theme variables & responsive layout styles
│   │   ├── App.jsx              # Main application state, Supabase queries & booking logic
│   │   ├── index.css            # Base styles
│   │   ├── main.jsx             # React entry point
│   │   └── supabase.js          # Supabase client initialization
│   ├── .env.local               # Local environment variables (gitignored)
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── index.html                   # Static prototype entry
├── booking.html                 # Static prototype booking page
├── styles.css                   # Static prototype styles
├── app.js                       # Static prototype script
└── README.md