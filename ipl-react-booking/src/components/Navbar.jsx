import { useState } from "react";

export default function Navbar({ brandName = "IPL 2027" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="logo">{brandName}</div>

      <button
        type="button"
        className="hamburger"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        &#9776;
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <a href="#matches" onClick={() => setMenuOpen(false)}>Matches</a>
        <a href="#book-ticket" onClick={() => setMenuOpen(false)}>Book Ticket</a>
        <a href="#my-bookings" onClick={() => setMenuOpen(false)}>My Bookings</a>
        <a href="#guidelines" onClick={() => setMenuOpen(false)}>Guidelines</a>
      </nav>
    </header>
  );
}