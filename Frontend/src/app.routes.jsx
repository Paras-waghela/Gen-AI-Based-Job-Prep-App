import { createBrowserRouter, Outlet, Navigate } from 'react-router';

import Login from './features/auth/pages/Login.jsx';
import Register from './features/auth/pages/Register.jsx';
import Home from './features/interview/pages/Home.jsx';
import Interview from './features/interview/pages/Interview.jsx';
import Protected from './features/auth/components/Protected.jsx';
import Dashboard from './features/interview/pages/Dashboard.jsx';
import Profile from './features/interview/pages/Profile.jsx';
import Landing from '../src/page/Landing.jsx';

import { useAuth } from './features/auth/hook/useAuth.js'

const RootIndex = () => {
    const { user, loading } = useAuth()
    
    if (loading) return null
    
    if (user) return <Navigate to="/home" replace />
    
    return <Landing />
}

const RootLayout = () => <Outlet />

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            
            { index: true, element: <RootIndex /> },            
            { path: 'login', element: <Login /> },
            { path: 'register', element: <Register /> },
            { path: 'home', element: <Protected><Home /></Protected> },
            { path: 'interview/:interviewId', element: <Protected><Interview /></Protected> },
            { path: 'dashboard', element: <Protected><Dashboard /></Protected> },
            { path: 'profile', element: <Protected><Profile /></Protected> },
            { path: '*', element: <Navigate to="/" replace /> },
        ]
    }
])