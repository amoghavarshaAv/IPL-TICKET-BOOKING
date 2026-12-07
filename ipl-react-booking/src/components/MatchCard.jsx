export default function MatchCard({ match, onSelectMatch }) {
  const { id, matchNumber, teams, dateTime, venue, prices } = match;

  return (
    <article className="match-card" data-match-id={id}>
      <span className="match-badge">{matchNumber}</span>
      <h3>{teams}</h3>
      <p><strong>Date &amp; Time:</strong> {dateTime}</p>
      <p><strong>Venue:</strong> {venue}</p>
      <p>
        <strong>Prices:</strong> General ₹{prices.General} | Premium ₹{prices.Premium} | VIP ₹{prices.VIP}
      </p>
      <a
        href="#book-ticket"
        className="btn-primary"
        onClick={() => onSelectMatch(teams)}
      >
        Book
      </a>
    </article>
  );
}