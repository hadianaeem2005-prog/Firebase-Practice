import React from 'react'
import { useContext } from 'react'
import { AuthContext } from './AuthContext'
import { Navigate } from 'react-router-dom'


const AuthHOC = ({children}) => {
    const {user,loading}=useContext(AuthContext);

    if(loading) return <div>Loading.......</div>

    if(user) return children;
    return <Navigate to="/login"/>
}

export default AuthHOC
