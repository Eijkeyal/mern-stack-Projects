import { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";
import ProfessionalCard from "../components/ProfessionalCard";
import ProfessionalForm from "../components/ProfessionalForm";
import { API_BASE } from "../api";

// Workshop 7: the database is the source of truth. `professionals` is a copy of
// what the server has, fetched on mount and re-fetched after every change.


const API_URL = `${API_BASE}/professionals`;
const EMPTY_FORM = { name: "", title: "", email: "", description: "" };

function ProfessionalsPage() {
  const [professionals, setProfessionals] = useState([]);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Outside the effect on purpose: delete, add and edit all call it again.
  async function loadProfessionals() {
    try {
      const res = await axios.get(API_URL);
      setProfessionals(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Could not load. Is the server running?");
    } finally {
      setLoading(false);
    }
  }

  // [] = run once, on mount. Leave it off and it loops forever.
  useEffect(() => {
    loadProfessionals();
  }, []);

  // Derived, not stored — a stored copy goes stale as soon as the list changes.
  const visible = professionals.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()),
  );

  const editing = professionals.find((p) => p._id === editingId);

  async function handleSubmit(values) {
    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, values);
    } else {
      await axios.post(API_URL, values);
    }

    setEditingId(null);
    loadProfessionals();
  }

  function handleEdit(professional) {
    setEditingId(professional._id);
  }

  function handleCancel() {
    setEditingId(null);
  }

  async function handleDelete(id) {
    const professional = professionals.find((p) => p._id === id);

    if (!window.confirm(`Delete ${professional.name}?`)) {
      return;
    }

    await axios.delete(`${API_URL}/${id}`);

    if (editingId === id) {
      setEditingId(null);
    }

    // Change it on the server, then re-read the list. Add and edit do the same.
    loadProfessionals();
  }

  // Below every hook, because hooks must run in the same order on every render.
  if (loading) {
    return <p className="state-message">Loading…</p>;
  }

  if (error) {
    return <p className="form-error">{error}</p>;
  }

  return (
    <div className="main-page">
      <h1 className="page-title">Search Professionals</h1>

      <div className="page-body">
        <input
          className="search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          aria-label="Search professionals by name"
        />

        {/* Changing the key hands React a different component, so the form
            remounts already filled in. That's why no effect is needed here. */}
        <ProfessionalForm
          key={editingId === null ? "new" : editingId}
          initialValues={editing ? editing : EMPTY_FORM}
          isEditing={editingId !== null}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />

        {visible.length === 0 ? (
          <p className="state-message">No professionals found</p>
        ) : (
          <div className="professional-cards-container">
            {visible.map((professional) => (
              // key = identity, so each card's expanded state follows the right
              // person. The array index here causes the classic wrong-card bug.
              <ProfessionalCard
                key={professional._id}
                professional={professional}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfessionalsPage;
