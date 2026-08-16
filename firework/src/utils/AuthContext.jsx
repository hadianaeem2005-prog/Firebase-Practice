import { createContext, useContext } from "react";
import { useState, useEffect } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";



export const AuthContext = createContext();

const AuthProviderCompo = ({ children }) => {
    const [user, setuser] = useState(null);
    const [loading, setloading] = useState(true);

    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
            setuser(currentUser);
            setloading(false);
        })
        return ()=>unsubscribe();
    },[])

    return (
        <AuthContext.Provider value={{user,loading}}>
            {children}
        </AuthContext.Provider>
    )

}

export default AuthProviderCompo;