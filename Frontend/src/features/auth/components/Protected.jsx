import React from 'react'
import { useAuth } from '../hook/useAuth'
import { Navigate } from 'react-router'
import "../../../styles/spinner.scss";

const Protected = ({children}) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (<main><div className="spinner-container">
            <div className="loading-spinner" role="status">
            </div>
        </div></main>)
    }

    if(!user){
        return <Navigate to={"/login"}/>
    }

    return children
}

export default Protected