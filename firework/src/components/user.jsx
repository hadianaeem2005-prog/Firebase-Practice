{/*
import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { collection,doc, getDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';

const User = () => {
    const { id } = useParams();
    const [ok, setok] = useState(null);

    //          fetching data based on id
    const fetchUserData = async () => {
        const userReff = doc(db, "User", id)
        try {
            const userdata = await getDoc(userReff);
            if (userdata.exists()) {
                setok(userdata.data())
            }
            else {
                alert("No document is found matching with the id")
            }
        } catch (error) {
            alert("something went wrong while searching id with the document ")
        }
    }

    useEffect(() => {
        fetchUserData();
    }, [])
    return (
        <div>
            <h1>User's id</h1>
            <p>User's ID:{id}</p>
            <p>Name:{ok?.name}</p>
            <p>Age:{ok?.age}</p>
            <p>Email:{ok?.email}</p>
        </div>
    )
}

export default User
*/}