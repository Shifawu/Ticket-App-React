// src/components/TicketManager.jsx
import React, { useEffect, useState } from "react";
import { useToast } from "../context/ToastContext";

const TICKETS_KEY = "ticketapp_tickets";
const STATUS_OPTIONS = ["open", "in_progress", "closed"];

function loadTickets() {
  return JSON.parse(localStorage.getItem(TICKETS_KEY) || "[]");
}
function saveTickets(arr) {
  localStorage.setItem(TICKETS_KEY, JSON.stringify(arr));
  window.dispatchEvent(new Event("storage"));
}

export default function TicketManager() {
  const { showToast } = useToast();
  const [tickets, setTickets] = useState(loadTickets());
  const [form, setForm] = useState({ title: "", status: "open", description: "", priority: "" });
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    const onStorage = () => setTickets(loadTickets());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!STATUS_OPTIONS.includes(form.status)) e.status = "Status must be one of: open, in_progress, closed";
    if (form.description && form.description.length > 1000) e.description = "Description is too long";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleCreate(e) {
    e.preventDefault();
    if (!validate()) return;
    const newTicket = {
      id: Date.now(),
      title: form.title,
      status: form.status,
      description: form.description,
      priority: form.priority || "normal",
      createdAt: new Date().toISOString(),
    };
    const next = [newTicket, ...tickets];
    saveTickets(next);
    setTickets(next);
    setForm({ title: "", status: "open", description: "", priority: "" });
    showToast("Ticket created", "success");
  }

  function handleEdit(id) {
    const t = tickets.find((x) => x.id === id);
    if (!t) return;
    setEditingId(id);
    setForm({ title: t.title, status: t.status, description: t.description || "", priority: t.priority || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleUpdate(e) {
    e.preventDefault();
    if (!validate()) return;
    const next = tickets.map((t) => (t.id === editingId ? { ...t, ...form } : t));
    saveTickets(next);
    setTickets(next);
    setEditingId(null);
    setForm({ title: "", status: "open", description: "", priority: "" });
    showToast("Ticket updated", "success");
  }

  function handleDelete(id) {
    const next = tickets.filter((t) => t.id !== id);
    saveTickets(next);
    setTickets(next);
    setConfirmDelete(null);
    showToast("Ticket deleted", "success");
  }

  function statusClass(s) {
    if (s === "open") return "tag tag-open";
    if (s === "in_progress") return "tag tag-progress";
    return "tag tag-closed";
  }

  return (
    <section className="tickets container" aria-labelledby="tickets-title">
      <h2 id="tickets-title">Tickets</h2>

      {/* form card with spacing below */}
      <div className="card" style={{ marginBottom: "28px" }}>
        <h3>{editingId ? "Edit Ticket" : "Create Ticket"}</h3>
        <form onSubmit={editingId ? handleUpdate : handleCreate} noValidate>
          <label>
            <span>Title</span>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "title-error" : undefined}
            />
            {errors.title && <div className="field-error" id="title-error">{errors.title}</div>}
          </label>

          <label>
            <span>Status</span>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              aria-invalid={!!errors.status}
              aria-describedby={errors.status ? "status-error" : undefined}
            >
              {STATUS_OPTIONS.map((s) => (<option key={s} value={s}>{s}</option>))}
            </select>
            {errors.status && <div className="field-error" id="status-error">{errors.status}</div>}
          </label>

          <label>
            <span>Description (optional)</span>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            {errors.description && <div className="field-error">{errors.description}</div>}
          </label>

          <label>
            <span>Priority (optional)</span>
            <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              <option value="">Select priority</option>
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
            </select>
          </label>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">{editingId ? "Update" : "Create"}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ title: "", status: "open", description: "", priority: "" }); }} className="btn btn-ghost">Cancel</button>}
          </div>
        </form>
      </div>

      {/* existing tickets card */}
      <div className="card tickets-list">
        <h3>Existing Tickets</h3>
        {tickets.length === 0 && <p>No tickets yet — create one!</p>}
        <div className="tickets-grid" style={{ marginTop: "12px" }}>
          {tickets.map((t) => (
            <article key={t.id} className="ticket-card card" aria-labelledby={`title-${t.id}`}>
              <div className="ticket-head">
                <h4 id={`title-${t.id}`}>{t.title}</h4>
                <span className={statusClass(t.status)}>{t.status.replace("_", " ")}</span>
              </div>
              <p className="muted">{t.description || <em>No description</em>}</p>
              <div className="ticket-meta">
                <small>Priority: {t.priority || "normal"}</small>
                <small>Created: {new Date(t.createdAt).toLocaleString()}</small>
              </div>
              <div className="ticket-actions">
                <button className="btn btn-ghost" onClick={() => handleEdit(t.id)}>Edit</button>
                <button className="btn btn-danger" onClick={() => setConfirmDelete(t.id)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* delete confirm modal */}
      {confirmDelete && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal-card card">
            <p>Are you sure you want to delete this ticket?</p>
            <div className="form-actions">
              <button onClick={() => handleDelete(confirmDelete)} className="btn btn-danger">Yes, delete</button>
              <button onClick={() => setConfirmDelete(null)} className="btn btn-ghost">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
