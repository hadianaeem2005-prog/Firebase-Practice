
import React from 'react';
//import { db } from '../utils/firebase.js';
//import { collection, getDocs,doc,updateDoc,deleteDoc } from 'firebase/firestore';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {database} from '../utils/firebase.js';
import { ref, get, remove, update ,onValue} from 'firebase/database';


const Get = () => {
    const [data, setdata] = useState([]);
    const [loading,setloading]=useState(false);
    const [deleting, setDeleting] = useState(false);
    const navigate=useNavigate();

    //          using realtime database to delete and update data
    //      how to fetch data
    const dataFromRealtimeDB = async () => {
        setloading(true);
        const realDB=ref(database,"user");
        onValue(realDB,(snapshot)=>{
        if(!snapshot.exists()){
            alert("Data does not exist!")
        }

        const arrForm=Object.entries(snapshot.val()).map(([id,user])=>({
            id,
            ...user
        }));
        setdata(arrForm);
        setloading(false);
        })}


    //     updating data using realtime 
    const updateAge=async(id)=>{
        const userref=ref(database,"user/"+id);
        try {
            await update(userref,{
                age:80
            })
            alert("user data has been updated!")
        } catch (error) {
            alert("something went wrong: "+error.message)
        }
    }


    //     deleting data from realtime database
    const ondelete=async(id)=>{
        setDeleting(true);
        const userdel=ref(database,"user/"+id);
        await remove(userdel);
        alert("user has been removed/deleted");
        setDeleting(false);
    }


useEffect(() => {
    dataFromRealtimeDB();
}, []);


{/*
//            using firestore to delete and update data

   //        deleting user
   const ondelete=async(id)=>{
    const userref=doc(db,"User",id);
    setDeleting(true);
    try {
        await deleteDoc(userref);
        alert("User has been deleted");
        navigate("/");
    } catch (error) {
        alert("something went wrong")
    }
    setDeleting(false);
   }
    //    updating password

    const updateAge=async(id)=>{
        const userRef=doc(db,"User",id);
        try {
            await updateDoc(userRef,{
                age:50
            })
            alert("updated successfully")
        } catch (error) {
            alert("something went wrong"+error.message)
        } 
    }


    //       gettin data from db
    const dataFromDB = async () => {
        const userdb = collection(db, "User");
        setloading(true);

        try {
            const accessData = await getDocs(userdb);
            const data = accessData.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));
            console.log("getting data");
            console.log(data);
            setdata(data);


        } catch (error) {
            console.log(error);
            alert("Something went wrong")
        }finally{
            setloading(false)
        }
    }

    useEffect(() => {
        dataFromDB();
    }, [])
 */}


    return (
        <>
            <p>Get Component</p>
            <div style={{color:"blue"}}>
                <p>Name</p>
                <p>Email</p>
                <p>Age</p>
            </div>
            {
                data.map((item) => {
                    return (
                        <div key={item.id} style={{color:"red",border:"2px solid green", width:"200px"}}>
                            <Link to={`/user/${item.id}`}>{item.name}</Link>
                            <p>{item.email}</p>
                            <p>{item.age}</p>
                            <button style={{color:"white",backgroundColor:"black",border:"1px solid blue",marginBottom:"10px",marginLeft:"10px"}} onClick={()=>updateAge(item.id)}>Update</button>
                            <button style={{color:"white",backgroundColor:"black",border:"1px solid blue",marginBottom:"10px",marginLeft:"10px"}} onClick={()=>ondelete(item.id)} disabled={deleting}>{deleting? "Deleting...": "Delete"}</button>
                        </div>
                    )
                })
            }
            {
                loading && <h1>Loading........</h1>
            }
        </>
    )
}

export default Get
