import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const TICKETS_KEY = "ticketapp_tickets";

function loadTickets() {
  return JSON.parse(localStorage.getItem(TICKETS_KEY) || "[]");
}

export default function Dashboard() {
  const [tickets, setTickets] = useState(loadTickets());

  useEffect(() => {
    const onStorage = () => setTickets(loadTickets());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "open").length;
  const inProgress = tickets.filter((t) => t.status === "in_progress").length;
  const closed = tickets.filter((t) => t.status === "closed").length;

  return (
    <section className="dashboard" aria-labelledby="dashboard-title">
      <h2 id="dashboard-title">Dashboard</h2>
      <div className="stats-grid" role="list">
        <div className="card stat" role="listitem">
          <h3>Total Tickets</h3>
          <p className="stat-value">{total}</p>
        </div>
        <div className="card stat" role="listitem">
          <h3>Open</h3>
          <p className="stat-value">{open}</p>
        </div>
        <div className="card stat" role="listitem">
          <h3>In Progress</h3>
          <p className="stat-value">{inProgress}</p>
        </div>
        <div className="card stat" role="listitem">
          <h3>Closed</h3>
          <p className="stat-value">{closed}</p>
        </div>
      </div>

      <div className="card">
        <h3>Quick Actions</h3>
        <p>
          <Link to="/tickets" className="btn btn-primary">Manage Tickets</Link>
        </p>
      </div>
    </section>
  );
}
