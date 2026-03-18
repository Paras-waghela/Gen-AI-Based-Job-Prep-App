import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router'
import { useAuth } from '../features/auth/hook/useAuth.js'
import "./navbar.scss";

// Theme Hook
export const useTheme = () => {
    const [theme, setTheme] = useState(
        () => localStorage.getItem('theme') || 'light'
    )
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('theme', theme)
    }, [theme])
    const toggle = () => setTheme(t => t === 'light' ? 'dark' : 'light')
    return { theme, toggle }
}

const Navbar = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { user, handleLogout } = useAuth()
    const { theme, toggle } = useTheme()
    const [menuOpen, setMenuOpen] = useState(false)
    const menuRef = useRef()

    useEffect(() => {
        const fn = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target))
                setMenuOpen(false)
        }
        document.addEventListener('mousedown', fn)
        return () => document.removeEventListener('mousedown', fn)
    }, [])

    const isActive = (path) =>
        path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

    const onLogout = async () => {
        setMenuOpen(false)
        await handleLogout()
        navigate('/login')
    }

    const initials = user?.username ? user.username.slice(0, 1).toUpperCase() : 'U'

    return (
        <>
            <nav className="app-nav">
                <div className="nav-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                    <div className="nav-sq"><img src="/public/images/image.png" alt="" /></div>
                </div>

                <div className="nav-tabs">
                    <button className={`nav-tab ${isActive('/') ? 'active' : ''}`} onClick={() => navigate('/')}>Generate</button>
                    <button className={`nav-tab ${isActive('/dashboard') ? 'active' : ''}`} onClick={() => navigate('/dashboard')}>Dashboard</button>
                </div>

                <div className="nav-right">
                    <button className="theme-toggle" onClick={toggle} title="Toggle theme">
                        {theme === 'dark' ? (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sun-medium-icon lucide-sun-medium"><circle cx="12" cy="12" r="4" /><path d="M12 3v1" /><path d="M12 20v1" /><path d="M3 12h1" /><path d="M20 12h1" /><path d="m18.364 5.636-.707.707" /><path d="m6.343 17.657-.707.707" /><path d="m5.636 5.636.707.707" /><path d="m17.657 17.657.707.707" /></svg>) : (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-moon-icon lucide-moon"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg>)}
                    </button>

                    <div className="nav-user-menu" ref={menuRef}>
                        <button className="nav-user-trigger" onClick={() => setMenuOpen(o => !o)}>
                            <div className="nav-avatar">{initials}</div>
                            <span className="nav-username">{user?.username || 'Account'}</span>
                            <svg className={`nav-chevron ${menuOpen ? 'open' : ''}`} width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9" /></svg>
                        </button>

                        {menuOpen && (
                            <div className="nav-dropdown">
                                <div className="nav-dd-header">
                                    <div className="nav-dd-avatar">{initials}</div>
                                    <div>
                                        <p className="nav-dd-name">{user?.username}</p>
                                        <p className="nav-dd-email">{user?.email}</p>
                                    </div>
                                </div>
                                <div className="nav-dd-divider" />
                                <button className="nav-dd-item" onClick={() => { setMenuOpen(false); navigate('/profile') }}>
                                    <IconUser /> Profile
                                </button>
                                <button className="nav-dd-item" onClick={() => { setMenuOpen(false); navigate('/dashboard') }}>
                                    <IconGrid /> My Reports
                                </button>
                                <div className="nav-dd-divider" />
                                <button className="nav-dd-item nav-dd-item--danger" onClick={onLogout}>
                                    <IconLogout /> Sign out
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </nav>
        </>
    )
}

const IconUser = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
const IconGrid = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
const IconLogout = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>


export default Navbar