function ProfessionalForm() {
  return (
    <div className="professional-form">
      <h2>Add Professional</h2>

      <form>
        <input type="text" placeholder="Name" />
        <input type="text" placeholder="Title" />
        <input type="email" placeholder="Email" />
        <textarea placeholder="Description"></textarea>

        <button type="submit">Add Professional</button>
      </form>
    </div>
  );
}

export default ProfessionalForm;