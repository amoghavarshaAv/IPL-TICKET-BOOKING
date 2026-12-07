import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";
import "./App.css";

const MATCHES_DATA = [
  {
    id: 1,
    matchNumber: "Match 1",
    teams: "RCB vs CSK",
    teamCodes: ["RCB", "CSK"],
    dateTime: "10 April 2027 | 7:30 PM",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    prices: { General: 800, Premium: 1500, VIP: 3000 }
  },
  {
    id: 2,
    matchNumber: "Match 2",
    teams: "MI vs KKR",
    teamCodes: ["MI", "KKR"],
    dateTime: "12 April 2027 | 7:30 PM",
    venue: "Wankhede Stadium, Mumbai",
    prices: { General: 900, Premium: 1800, VIP: 3500 }
  },
  {
    id: 3,
    matchNumber: "Match 3",
    teams: "CSK vs SRH",
    teamCodes: ["CSK", "SRH"],
    dateTime: "15 April 2027 | 3:30 PM",
    venue: "MA Chidambaram Stadium, Chennai",
    prices: { General: 700, Premium: 1400, VIP: 2800 }
  },
  {
    id: 4,
    matchNumber: "Match 4",
    teams: "RCB vs MI",
    teamCodes: ["RCB", "MI"],
    dateTime: "18 April 2027 | 7:30 PM",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    prices: { General: 950, Premium: 2000, VIP: 4000 }
  }
];

export default function App() {
  const [selectedTeam, setSelectedTeam] = useState("ALL");
  const [selectedMatch, setSelectedMatch] = useState("");

  const filteredMatches =
    selectedTeam === "ALL"
      ? MATCHES_DATA
      : MATCHES_DATA.filter((m) => m.teamCodes.includes(selectedTeam));

  return (
    <div className="app">
      <Navbar brandName="IPL 2027" />

      <Hero />

      <section id="matches" className="panel">
        <div className="matches-header">
          <h2>Match Schedule</h2>

          <div className="filter-box">
            <label htmlFor="team-filter">Filter by Team:</label>
            <select
              id="team-filter"
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
            >
              <option value="ALL">All Teams</option>
              <option value="RCB">RCB</option>
              <option value="CSK">CSK</option>
              <option value="MI">MI</option>
              <option value="KKR">KKR</option>
              <option value="SRH">SRH</option>
            </select>
          </div>
        </div>

        <div className="matches-grid">
          {filteredMatches.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
              onSelectMatch={(teams) => setSelectedMatch(teams)}
            />
          ))}
        </div>
      </section>

      <section id="book-ticket" className="panel">
        <h2>Selected Match for Booking</h2>
        <p>
          <strong>Current Selection:</strong> {selectedMatch || "None selected yet"}
        </p>
      </section>
    </div>
  );
}