import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ImagenA from './assets/Fondo.jpg'
import Navbar from './componentes/Navbar'
import Hero from './componentes/Hero'
import Footer from './componentes/Footer'
import Card from './componentes/Card'
function App() {
  return (
    <div className="container">
<Navbar />
      <Hero />

      <section>
        <h2>Sobre mí</h2>
        <p>
          Yo juego futbol, practico basketball, y soy un futuro ingeniero
        </p>
      </section>
<h2>Deportes que practico</h2>
      <section>
        <div className="Card-grid">
        <Card titulo="Futbol" descripcion="⚽"/>
        <Card titulo="Baskeball" descripcion="🏀"/>
        <Card titulo="Volleyball" descripcion="🏐"/>
        </div>
      </section>
      <section>
        <h2>Contacto</h2>
        <p> Gmail: jramirezb9@unemi.edu.ec</p>
        <p> Contacto: 096 074 2779</p>
      </section>

      <footer>
        <p>Hecho por Jordy</p>
      </footer>

    </div>
  )
}

export default App