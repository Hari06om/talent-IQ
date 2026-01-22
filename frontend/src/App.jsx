import { useState } from 'react'
import './App.css'
import {  useUser } from '@clerk/clerk-react'
import {  Navigate, Route, Routes } from 'react-router'
import { Toaster } from 'react-hot-toast'
import HomePage from './pages/HomePage'
import ProblemsPage from './pages/ProblemsPage'
import ProblemPage from './pages/ProblemPage'
import DashBoardPage from './pages/DashBoardPage'

function App() {
  const [count, setCount] = useState(0)
  const { isSignedIn, isLoaded } = useUser()

  if(!isLoaded){
    return null
  }
  return (
    <>









    <Routes>
     <Route path="/" element={!isSignedIn ? <HomePage /> : <Navigate to={"/dashboard"} />} />   
     <Route path="/dashboard" element={!isSignedIn ? <DashBoardPage /> : <Navigate to={"/"} />} />   
      <Route path="/problems" element={isSignedIn ? <ProblemsPage /> : <Navigate to={"/"} />} />     
      <Route path="/problem/:idx" element={isSignedIn ? <ProblemPage /> : <Navigate to={"/"} />} />     
     </Routes>
     <Toaster />
    </>
  )
}

export default App

// todo: react-query aka tanstack query , axios