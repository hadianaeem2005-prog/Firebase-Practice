import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../utils/firebase';
import { database } from '../utils/firebase';
import { set, ref } from 'firebase/database';
 




const Register = () => {

const [email, setemail] = useState("");
const [password, setpassword] = useState("");
const [name, setname] = useState("");

  const handleRegister = async () => {
    try {
      const regist = await createUserWithEmailAndPassword(auth, email, password);
      const userfromregist = regist.user;
      const userREF = ref(database, "user/" + userfromregist.uid);
      await set(userREF, {
        name,
        email,
      })
      alert("User has been registered!Thank you");
      setemail("");
      setpassword("");
      setname("");

    } catch (error) {
      alert("Error while registeration: " + error.message)
    }
  }
  return (
    <div>
      <h3>Welcome to the page of Registeration</h3>
      <label htmlFor="email">Email:</label>
      <input value={email} onChange={(e) => setemail(e.target.value)} type="email" placeholder='enter your email' id='email' />
      <br /><br />
      <label htmlFor="password">Password:</label>
      <input value={password} onChange={(e) => setpassword(e.target.value)} type="password" placeholder='enter password' id='password' />
      <br /><br />
      <label htmlFor="name">Name:</label>
      <input value={name} onChange={(e) => setname(e.target.value)} type="text" placeholder='enter your name' id='name' />
      <br /><br />
      <button onClick={() => handleRegister()}>Register</button>
    </div>
  )
}

export default Register
