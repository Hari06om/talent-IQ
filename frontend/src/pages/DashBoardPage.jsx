import React from 'react'
import Navbar from "../components/Navbar.jsx";

function DashBoardPage() {
  return (
      <div className="h-screen bg-base-100 flex flex-col">
      <Navbar />
      <div className='text-xl '>
        <h2>
          DashBoard
        </h2>

      </div>
    </div>
  )
}

export default DashBoardPage
