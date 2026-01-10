import { SignedIn, SignedOut, SignIn, SignInButton, SignOutButton, UserButton } from '@clerk/clerk-react'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'

function HomePage() {

  return (
    <div>
      <button
      className=' bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'
      onClick={()=> 
        toast.success("This is a success Toast")
      }
      >Click me</button>
      <SignedOut>
        <SignInButton mode="modal">
          <button>Login</button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <SignOutButton/>
      </SignedIn>
      <UserButton />
    </div>
  )
}

export default HomePage
