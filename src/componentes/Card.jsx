function Card({ titulo, descripcion }) {
  return (
    <div className="Card">
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
    </div>
  )
}

export default Card