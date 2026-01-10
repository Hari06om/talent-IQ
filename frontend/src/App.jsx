import { useState } from 'react'
import './App.css'
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton, useUser } from '@clerk/clerk-react'
import {  Navigate, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'
import ProblemPage from './pages/problemPage'
import { Toaster } from 'react-hot-toast'

function App() {
  const [count, setCount] = useState(0)

  const { isSignedIn } = useUser()

  return (
    <>

    <Routes>
     <Route path="/" element={<HomePage />} />   
      <Route path="/problem" element={isSignedIn ? <ProblemPage /> : <Navigate to={"/"} />} />     
     </Routes>
     <Toaster />
    </>
  )
}

export default App

// todo: react-query aka tanstack query , axios