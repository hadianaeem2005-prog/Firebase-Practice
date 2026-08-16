import React from 'react'
import { auth } from '../utils/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { googleProvider } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';


const Login = () => {
    const navigation=useNavigate();

    const [email, setemail] = useState("");
    const [password, setpassword] = useState(null);
    const handleLogin = async () => {
        try {
            const login = await signInWithEmailAndPassword(auth, email, password);
            console.log(login);
            alert("User has been logged in!Thank you")
            navigation("/get")
        } catch (error) {
            alert("Error while logged in: " + error.message)
        }
    };


    const handleGoogleLogin = async () => {
        try {
            const userData=await signInWithPopup(auth,googleProvider);
            console.log(userData);
            alert("User has been logged in through google account")
            
        } catch (error) {
            alert(error.message)
        }
    }
    return (
        <div>
            <h3>Welcome to the page of login</h3>
            <label htmlFor="email">Email:</label>
            <input onChange={(e) => setemail(e.target.value)} type="email" placeholder='enter your email' id='email' />
            <br /><br />
            <label htmlFor="password">Password:</label>
            <input onChange={(e) => setpassword(e.target.value)} type="password" placeholder='enter password' id='password' />
            <br /><br />
            <button onClick={() => handleLogin()}>Login</button>
            <button onClick={() => handleGoogleLogin()}>Google</button>

        </div>
    )
}

export default Login
