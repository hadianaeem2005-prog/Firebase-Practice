import React from 'react'
import { auth } from '../utils/firebase'
import { signOut } from 'firebase/auth'



const LogOut = () => {
   const onSignOut=async()=>{
    try {
        await signOut(auth);
        alert("User has been logged out")
    } catch (error) {
        alert("Something went wrong"+error.message)
    }
   }
  return (
    <div>
        <h2>Welcome to the page of Sign Out</h2>
      <button onClick={()=>onSignOut()}>Log Out</button>
    </div>
  )
}

export default LogOut
