import { useState } from 'react'
import './App.css'
// import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton } from '@clerk/clerk-react'
import {  Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'

function App() {
  const [count, setCount] = useState(0)

  return (
      <Routes>

     <Route path="/" element={<HomePage />} /> 
      <Route path="/about" element={<AboutPage />} />     

     </Routes>
  )
}

export default App
