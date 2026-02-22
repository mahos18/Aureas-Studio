import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './sections/Home'
import Products from './sections/Products'
import About from './sections/About'
import Culture from './sections/Culture'
import Footer from './sections/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Home/>
      <About/>
      {/* <Culture/> */}
      <Products/>
      <Footer/>
    </>
  )
}

export default App
