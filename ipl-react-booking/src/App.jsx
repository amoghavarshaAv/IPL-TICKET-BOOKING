import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";
import "./App.css";

export default function App() {
  const [matches, setMatches] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [selectedTeam, setSelectedTeam] = useState("ALL");
  const [selectedMatchId, setSelectedMatchId] = useState("");
  const [tickets, setTickets] = useState(1);
  const [userName, setUserName] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    async function fetchInitialData() {
      setLoading(true);

      const { data: matchesData, error: matchesError } = await supabase
        .from("matches")
        .select("*")
        .order("id", { ascending: true });

      if (matchesError) {
        console.error("Error fetching matches:", matchesError.message);
      } else {
        setMatches(matchesData || []);
      }

      const { data: bookingsData, error: bookingsError } = await supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });

      if (bookingsError) {
        console.error("Error fetching bookings:", bookingsError.message);
      } else {
        setBookings(bookingsData || []);
      }

      setLoading(false);
    }

    fetchInitialData();

    const channel = supabase
      .channel("ipl-live-db")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "matches" },
        (payload) => {
          setMatches((prev) =>
            prev.map((m) => (m.id === payload.new.id ? payload.new : m))
          );
        }
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "bookings" },
        (payload) => {
          setBookings((prev) => {
            if (prev.some((b) => b.id === payload.new.id)) return prev;
            return [payload.new, ...prev];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const uniqueTeams = Array.from(
    new Set(matches.flatMap((m) => [m.team1, m.team2]).filter(Boolean))
  );

  const filteredMatches =
    selectedTeam === "ALL"
      ? matches
      : matches.filter(
          (m) => m.team1 === selectedTeam || m.team2 === selectedTeam
        );

  const activeMatch = matches.find(
    (m) => String(m.id) === String(selectedMatchId)
  );

  const unitPrice = activeMatch ? Number(activeMatch.price) : 0;
  const totalPrice = unitPrice * Number(tickets || 0);

  async function handleBookingSubmit(e) {
    e.preventDefault();
    setStatusMessage("");

    if (!activeMatch) {
      setStatusMessage("Please select a match first.");
      return;
    }

    const qty = Number(tickets);
    if (qty < 1 || qty > activeMatch.available_seats) {
      setStatusMessage(
        `Only ${activeMatch.available_seats} seats available for this match.`
      );
      return;
    }

    setSubmitting(true);
    const matchTitle = `${activeMatch.team1} vs ${activeMatch.team2}`;

    const { data: insertedBooking, error: insertError } = await supabase
      .from("bookings")
      .insert([
        {
          match_id: activeMatch.id,
          user_name: userName.trim(),
          match_title: matchTitle,
          tickets: qty,
          total_price: totalPrice
        }
      ])
      .select()
      .single();

    if (insertError) {
      setSubmitting(false);
      setStatusMessage(`Booking failed: ${insertError.message}`);
      return;
    }

    const newAvailableSeats = activeMatch.available_seats - qty;
    const { error: updateError } = await supabase
      .from("matches")
      .update({ available_seats: newAvailableSeats })
      .eq("id", activeMatch.id);

    if (updateError) {
      setSubmitting(false);
      setStatusMessage(
        `Booking saved, but seat count update failed: ${updateError.message}`
      );
      return;
    }

    if (insertedBooking) {
      setBookings((prev) =>
        prev.some((b) => b.id === insertedBooking.id)
          ? prev
          : [insertedBooking, ...prev]
      );
    }

    setUserName("");
    setTickets(1);
    setSubmitting(false);
    setStatusMessage(`Confirmed ${qty} ticket(s) for ${matchTitle}!`);
  }

  return (
    <div className="app">
      <Navbar brandName="IPL 2027" />
      <Hero />

      <section id="matches" className="panel">
        <div className="matches-header">
          <h2>Live Match Schedule</h2>

          <div className="filter-box">
            <label htmlFor="team-filter">Filter by Team:</label>
            <select
              id="team-filter"
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
            >
              <option value="ALL">All Teams</option>
              {uniqueTeams.map((team) => (
                <option key={team} value={team}>
                  {team}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <p>Loading matches from Supabase...</p>
        ) : (
          <div className="matches-grid">
            {filteredMatches.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                onSelectMatch={(m) => setSelectedMatchId(String(m.id))}
              />
            ))}
          </div>
        )}
      </section>

      <section id="book-ticket" className="panel">
        <h2>Book Match Tickets</h2>

        <div className="booking-layout">
          <form className="booking-form" onSubmit={handleBookingSubmit}>
            <label>
              Select Match
              <select
                value={selectedMatchId}
                onChange={(e) => setSelectedMatchId(e.target.value)}
                required
              >
                <option value="">-- Choose a Match --</option>
                {matches.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.team1} vs {m.team2} — ₹{m.price} ({m.available_seats} seats left)
                  </option>
                ))}
              </select>
            </label>

            <label>
              Number of Tickets
              <input
                type="number"
                min="1"
                max={activeMatch ? activeMatch.available_seats : 10}
                value={tickets}
                onChange={(e) => setTickets(e.target.value)}
                required
              />
            </label>

            <label>
              Attendee Name
              <input
                type="text"
                placeholder="Enter your full name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
              />
            </label>

            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Booking..." : "Confirm Booking"}
            </button>

            {statusMessage && <p className="status-msg">{statusMessage}</p>}
          </form>

          <aside className="booking-summary">
            <h3>Live Booking Summary</h3>
            <p>
              <strong>Match:</strong>{" "}
              {activeMatch ? `${activeMatch.team1} vs ${activeMatch.team2}` : "Not selected"}
            </p>
            <p><strong>Venue:</strong> {activeMatch ? activeMatch.venue : "-"}</p>
            <p><strong>Date:</strong> {activeMatch ? activeMatch.date : "-"}</p>
            <p><strong>Price per Ticket:</strong> ₹{unitPrice}</p>
            <p><strong>Tickets:</strong> {tickets}</p>
            <hr />
            <p className="summary-total"><strong>Total Price:</strong> ₹{totalPrice}</p>
          </aside>
        </div>
      </section>

      <section id="my-bookings" className="panel">
        <h2>My Ticket Bookings (Supabase)</h2>
        {bookings.length === 0 ? (
          <p>No bookings recorded yet.</p>
        ) : (
          <div className="table-wrap">
            <table className="bookings-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Attendee</th>
                  <th>Match</th>
                  <th>Tickets</th>
                  <th>Total Price</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td>#{b.id}</td>
                    <td>{b.user_name}</td>
                    <td>{b.match_title}</td>
                    <td>{b.tickets}</td>
                    <td>₹{b.total_price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}