import { useEffect, useState } from "react";
import "./App.css";
import ProfessionalCard from "./components/ProfessionalCard";
import ProfessionalForm from "./components/ProfessionalForm";
import axios from "axios";

/**
 * App owns the data, so App owns the state — that's "lifting state up" (Step 4).
 *
 * Three pieces of state live here (professionals, query, editingId) and two more
 * values are CALCULATED during render (visible, editing) instead of being stored.
 *
 * Right now every change happens in memory only: refresh the page and you're back
 * to the seed list. That's what connecting the backend will fix.
 */

// The hardcoded starting data. Each object needs its own `_id` — that's what makes
// React (and our handlers) able to tell one professional from another.
// We call it `_id` rather than `id` because that's the name MongoDB gives it, so
// this data already has the same shape the API will send us.
// LATER (backend): this array goes away; the list will be fetched from the API instead.

// The shape of a blank form — used whenever we're adding rather than editing.
// Defined outside the component so it's one fixed object, not a new one per render.
const EMPTY_FORM = { name: "", title: "", email: "", description: "" };
const API_URL = "http://localhost:5000/api/professionals";

function App() {
  const [professionals, setProfessionals] = useState([]); // the list itself
  const [query, setQuery] = useState(""); // what's typed in the search box
  const [editingId, setEditingId] = useState(null); // null = adding, an id = editing that one
  const [loading, setLoading] = useState(true); // loading state
  const [error, setError] = useState(null); // error state



  useEffect(() => {
     async function loadProfessionals() {
    try {
      const res = await axios.get(API_URL);
      setProfessionals(res.data);
      setError(null); // Clear any previous errors
    } catch (error) {
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }
    loadProfessionals();
  }, []);

  // DERIVED, not stored. We recalculate the filtered list on every render instead
  // of keeping it in its own useState — a stored copy goes stale the moment the
  // real list changes (delete something while a search is active and you'd still
  // see it). Rule: if you can calculate it from state you already have, don't store it.
  const visible = professionals.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()),
  );

  // Also derived: editingId tells us WHICH one, so we look the object up here.
  // undefined when we're in "add" mode, because nothing matches null.
  const editing = professionals.find((p) => p._id === editingId);

  // One submit handler, two paths — the form doesn't know or care which mode it's in.
  // It just hands us the values and we decide what to do with them.
  function handleSubmit(values) {
    if (editingId) {
      // UPDATE with .map(): return a changed copy for the one we're editing and
      // the original object for everyone else. Never edit the existing object.
      setProfessionals((prev) =>
        prev.map((p) => (p._id === editingId ? { ...p, ...values } : p)),
      );
    } else {
      // CREATE with spread: a brand new array with the new item on the end.
      // LATER (backend): MongoDB generates the _id, so we won't make one here.
      setProfessionals((prev) => [
        ...prev,
        { ...values, _id: crypto.randomUUID() },
      ]);
    }
    setEditingId(null); // back to "add" mode either way
  }

  // Note this stores only the id, not the whole professional. The object itself is
  // looked up during render (see `editing` above) so it can never go out of date.
  function handleEdit(professional) {
    setEditingId(professional._id);
  }

  function handleCancel() {
    setEditingId(null);
  }

  function handleDelete(id) {
    const professional = professionals.find((p) => p._id === id);

    if (!window.confirm(`Delete ${professional.name}?`)) {
      return;
    }

    // DELETE with .filter(): keep everything whose id doesn't match.
    // (Spread to create, .map() to update, .filter() to delete — that trio is the
    // whole immutability toolkit. None of them change the original array.)
    setProfessionals((prev) => prev.filter((p) => p._id !== id));

    // If we just deleted the professional currently open in the form, leave edit
    // mode — otherwise the form would be editing something that no longer exists.
    if (editingId === id) {
      setEditingId(null);
    }
  }
  if (loading) {
    return <p>Loading professionals...</p>;
  }
  if (error) {
    return <p>Error loading professionals: {error}</p>;
  }

  return (
    <div className="main-page">
      <h1 className="page-title">Search Professionals</h1>

      <div className="page-body">
        {/* A controlled input: React state is the source of truth, not the DOM.
            `value` displays the state, `onChange` updates it. Remove either half
            and the box stops working. */}
        <input
          className="search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          aria-label="Search professionals by name"
        />

        {/* The `key` here is doing real work, not silencing a warning.
            ProfessionalForm reads `initialValues` only when it mounts, so changing
            the key hands React a DIFFERENT component — it throws the old form away
            and builds a fresh one already filled with this professional's data.
            That's why no effect is needed to sync the form when you click Edit. */}
        <ProfessionalForm
          key={editingId === null ? "new" : editingId}
          initialValues={editing ? editing : EMPTY_FORM}
          isEditing={editingId !== null}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />

        {/* Empty state. Note it checks `visible`, not `professionals`: searching for
            something with no matches should say so, even when the list isn't empty. */}
        {visible.length === 0 ? (
          <p className="state-message">No professionals found</p>
        ) : (
          <div className="professional-cards-container">
            {visible.map((professional) => (
              // key = identity: it tells React which card is which, so each card's
              // own state (expanded/collapsed) follows the right person when the
              // list changes. Using the array index here is what causes the classic
              // "wrong card stays expanded after a delete" bug.
              <ProfessionalCard
                key={professional._id}
                professional={professional}
                // Data flows down as props, events flow back up as callbacks.
                // The card can't touch the list — it just reports what happened.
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

export default App;