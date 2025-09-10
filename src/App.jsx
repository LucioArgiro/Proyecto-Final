import './App.css'
import { Acerca } from './assets/Components/Acerca'
import { Footer } from './assets/Components/Footer'
import { Hero } from './assets/Components/Hero'
import { Metricas } from './assets/Components/Metricas'
import { Soporte } from './assets/Components/Soporte'


function App() {

  return (
    <>
      <Hero />
      <Metricas />
      <Soporte />
      <Acerca />
      <Footer />
    </>
  )
}

export default App
