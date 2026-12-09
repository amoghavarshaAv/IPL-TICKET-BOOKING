export default function MatchCard({ match, onSelectMatch }) {
  const { id, team1, team2, date, venue, price, available_seats } = match;
  const matchTitle = `${team1} vs ${team2}`;

  return (
    <article className="match-card" data-match-id={id}>
      <div className="match-card-top">
        <span className="match-badge">Match #{id}</span>
        <span className="seats-badge">
          {available_seats > 0 ? `${available_seats} seats left` : "Sold Out"}
        </span>
      </div>

      <h3>{matchTitle}</h3>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Venue:</strong> {venue}</p>
      <p><strong>Ticket Price:</strong> ₹{price}</p>

      <a
        href="#book-ticket"
        className="btn-primary"
        onClick={() => onSelectMatch(match)}
      >
        Book
      </a>
    </article>
  );
}