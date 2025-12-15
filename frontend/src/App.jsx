import { useState } from 'react'
import './App.css'
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton } from '@clerk/clerk-react'

/**
 * Top-level React component that renders the app header and authentication UI.
 *
 * Renders a welcome heading, a sign-in button (opens a modal) when the user is signed out,
 * a sign-out button when the user is signed in, and a persistent user menu button.
 *
 * @returns {JSX.Element} The rendered App component containing authentication controls and a heading.
 */
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>Welcome to the app </h1>

     <SignedOut>
     <SignInButton mode="modal" >
      <button>
        Login
      </button>
     </SignInButton>
     </SignedOut>

     <SignedIn>
      <SignOutButton />
     </SignedIn>
     <UserButton/>
     </>
  )
}

export default App