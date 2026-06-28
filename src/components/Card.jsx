function Card({ value, isSelected, onClick }) {
  return (
    <div 
      className={`card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      {value}
    </div>
  );
}

export default Card;
