import { useState } from "react";

const EMPTY_FORM = {
  name: "",
  title: "",
  email: "",
  description: "",
};

function ProfessionalForm({ onFormSubmitClicked }) {
  const [form, setForm] = useState(EMPTY_FORM);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousValue) => ({
      ...previousValue,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onFormSubmitClicked(form);

    setForm(EMPTY_FORM);
  }

  return (
    <form
      className="professional-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <h2>Add a Professional</h2>

      <div className="form-row">
        <label className="form-label" htmlFor="name">
          Name
        </label>

        <input
          id="name"
          name="name"
          className="form-input"
          value={form.name}
          onChange={handleChange}
        />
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
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="description">
          Description
        </label>

        <textarea
          id="description"
          name="description"
          className="form-input form-textarea"
          rows={4}
          value={form.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Add Professional
        </button>
      </div>
    </form>
  );
}

export default ProfessionalForm;