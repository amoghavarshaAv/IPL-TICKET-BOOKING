export default function Hero({
  title = "Experience The Stadium Energy Live!",
  subtitle = "Book your tickets now for the biggest match-day atmosphere in the stadium.",
  onBookClick
}) {
  return (
    <section id="banner" className="hero">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="hero-actions">
        <a href="#matches" className="btn-primary">View Schedule</a>
        <a href="#book-ticket" className="btn-secondary" onClick={onBookClick}>
          Book Ticket
        </a>
      </div>
    </section>
  );
}