import React from 'react';
import { useState } from 'react';
//import {collection, addDoc} from 'firebase/firestore';
//import app, { db } from "../utils/firebase.js";
import { getAuth } from 'firebase/auth';
import { ref, set, push } from 'firebase/database';
import app, { database } from '../utils/firebase.js';

const Home = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("1. Form submit event triggered");

    if (name === "" || email === "" || age === "") {
      console.log("2. Validation stopped: empty fields");
      alert("Please fill all the fields");
      return;
    }

    {/* try {
        console.log("3. Creating Firestore collection reference...");
        const collectionUser = collection(db, "User");
        
        console.log("4. Sending addDoc request to Firebase...");
        const docRef = await addDoc(collectionUser, {
          name,
          email,
          age: Number(age),
          createdAt:new Date().toISOString()
        });
    
        console.log("5. Success! Document saved with ID:", docRef.id);
        alert("User added successfully!");
        
        setName("");
        setEmail("");
        setAge("");
      } catch (error) {
        console.error("6. Error caught during addDoc:", error);
        alert("Error while adding document: " + error.message);
      }
        */}

    const userref = ref(database, "user");
    const newuserref = push(userref);
    try {
      await set(newuserref, {
        name,
        email,
        age: Number(age),
        createdAt: new Date().toISOString()
      });

      alert("User added successfully!");

      setName("");
      setEmail("");
      setAge("");
    } catch (error) {
      console.error("6. Error caught during set:", error);
      alert("Error while adding document: " + error.message);
    }
  };

  return (
    <div>
      <p>Welcome to the path of learning firebase and React!</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button type="submit">Save</button>
        <button type="button" onClick={() => window.location.href = "/get"}>Get list</button>
        <button type="button" onClick={() => window.location.href = "/register"}>Register</button>
        <button type="button" onClick={() => window.location.href = "/login"}>login</button>
        <button type="button" onClick={() => window.location.href = "/signOut"}>LogOut</button>
        <button type="button" onClick={() => window.location.href = "/upload"}>Upload files/img</button>



      </form>
    </div>
  )
}

export default Home
