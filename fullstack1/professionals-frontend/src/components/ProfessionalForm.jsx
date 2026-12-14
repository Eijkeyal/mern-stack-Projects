import { useState } from "react";

/**
 * A controlled form that serves two modes: adding a new professional and editing
 * an existing one. It owns only the typing (`form`) and the error messages
 * (`errors`) — it never touches the list. When the user submits, it hands the
 * values up to App through the `onSubmit` callback and lets App decide what to do.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation is plain JavaScript, written OUTSIDE the component: no hooks, no
// React, nothing to mock. Give it a form object, get back an object of messages —
// empty means valid. It can be reasoned about (and tested) entirely on its own.
function validate(form) {
  const errors = {};

  // .trim() first, so a field holding only spaces still counts as empty.
  // Two separate messages: "required" when it's blank, "too short" when they've
  // typed something but not enough. These rules deliberately match the backend's
  // schema — if the two disagree, the form accepts input the server then rejects.
  if (form.name.trim() === "") {
    errors.name = "Name is required";
  } else if (form.name.trim().length < 3) {
    errors.name = "Name must be at least 3 characters";
  }

  if (form.title.trim().length < 3) {
    errors.title = "Title must be at least 3 characters";
  }

  // Length checks aren't the only kind of rule — a regex describes a shape.
  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (form.description.trim().length < 20) {
    errors.description = "Please write at least 20 characters";
  }

  return errors;
}

function ProfessionalForm({ initialValues, isEditing, onSubmit, onCancel }) {
  // useState(initialValues) reads that prop ONCE, when this component mounts.
  // Later changes to the prop are ignored — which is exactly why App changes the
  // `key` when you click Edit: a new key means a new component, freshly filled in.
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});

  // One handler for all four inputs. It works because each <input> has a `name`
  // that matches a key in the form object.
  function handleChange(e) {
    // [e.target.name] is a computed property name: the VALUE of e.target.name
    // becomes the key. Typing in the email box updates only `email`, and the
    // spread copies the other three fields across unchanged.
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    // Without this the browser does its default form submit: the page reloads and
    // every piece of React state is wiped.
    e.preventDefault();

    // Check, store, then bail out if anything is wrong — so we never send bad data up.
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSubmit(form);

    // Clears the inputs after adding one. In edit mode this line does nothing
    // visible, because App unmounts this form as soon as editingId goes back to null.
    setForm(initialValues);
    setErrors({});
  }

  return (
    // onSubmit goes on the <form>, not onClick on the button — that way the Enter
    // key works too. noValidate turns off the browser's own popups so our messages show.
    <form className="professional-form" onSubmit={handleSubmit} noValidate>
      {/* Same form, two modes — the heading and the button text follow `isEditing`. */}
      <h2 className="form-title">
        {isEditing ? "Edit professional" : "Add a professional"}
      </h2>

      <div className="form-row">
        {/* htmlFor matches the input's id, so clicking the label focuses the field. */}
        <label className="form-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          // `name` must match the key in the form object for handleChange to work.
          name="name"
          className="form-input"
          value={form.name}
          onChange={handleChange}
        />
        {/* Errors only exist after a submit attempt, so nothing shouts at the user
            while they're still typing the first field. */}
        {errors.name ? <span className="form-error">{errors.name}</span> : null}
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          className="form-input"
          value={form.title}
          onChange={handleChange}
        />
        {errors.title ? (
          <span className="form-error">{errors.title}</span>
        ) : null}
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-input"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email ? (
          <span className="form-error">{errors.email}</span>
        ) : null}
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="description">
          Description
        </label>
        {/* In React a textarea takes its content through `value`, like any input —
            not as text between the tags the way plain HTML does it. */}
        <textarea
          id="description"
          name="description"
          className="form-input form-textarea"
          rows={4}
          value={form.description}
          onChange={handleChange}
        />
        {errors.description ? (
          <span className="form-error">{errors.description}</span>
        ) : null}
      </div>

      <div className="form-actions">
        {/* type="submit" fires the form's onSubmit above. */}
        <button type="submit" className="btn btn-primary">
          {isEditing ? "Save Changes" : "Add Professional"}
        </button>

        {/* type="button" is required here: inside a <form>, a button with no type
            defaults to "submit" and this would try to save instead of cancel.
            Cancel only appears when there's an edit to back out of. */}
        {isEditing ? (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default ProfessionalForm;
