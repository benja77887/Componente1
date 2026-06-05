import { useState } from 'react'
function Hero() {
  const [mostrar, setMostrar] = useState(false)
  return (
    <section className="Hero">
      <h1>Jordy Josué Ramírez Bailón</h1>
      <p>Estudiante de Desarrollo Web</p>
      <p>Universidad Estatal de Milagro (UNEMI)</p>
      <button onClick={() => setMostrar(!mostrar)}>
        {mostrar ? 'Cerrar Link' : 'Link'}
      </button>

      {mostrar && (
        <a 
        href ="https://www.unemi.edu.ec/ " target="_blank">  
        Ver Universidad 
        </a>
      )}
    </section>
  )
}

export default Hero