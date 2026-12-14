function ProfessionalCard({ professional }) {
  return (
    <div className="professional-card">
      <h2 className="professional-name">{professional.name}</h2>
      <h3 className="professional-title">{professional.title}</h3>
      <p className="professional-description">
        {professional.description}
      </p>
    </div>
  );
}

export default ProfessionalCard;