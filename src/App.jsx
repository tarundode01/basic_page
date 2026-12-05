import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'

function App() {

  return (
    <>
      <h1 className='blue'>
        <Header />
        <Hero />
      </h1>
    </>
  )
}

export default App
