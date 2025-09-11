import './App.css'
import { Acerca } from './assets/Components/Acerca'
import { Donacion } from './assets/Components/Donaciones'
import { Footer } from './assets/Components/Footer'
import { Hero } from './assets/Components/Hero'
import { Metricas } from './assets/Components/Metricas'
import { Soporte } from './assets/Components/Soporte'
import { Teams } from './assets/Components/Team'
import { Testimonios } from './assets/Components/Testimonios'



function App() {

  return (
    <>
      <Hero />
      <Metricas />
      <Soporte />
      <Acerca />
      <Teams />
      <Testimonios />
      <Donacion/>
      <Footer />
    </>
  )
}

export default App
