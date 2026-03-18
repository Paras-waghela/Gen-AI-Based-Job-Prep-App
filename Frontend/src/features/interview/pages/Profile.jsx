import React, { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../../auth/hook/useAuth.js'
import { useInterview } from '../hooks/useInterview.js'
import Navbar from '../../../components/Navbar.jsx'
import '../styles/dashboard.scss'

const Profile = () => {
    const navigate = useNavigate()
    const { user, handleLogout } = useAuth()
    const { reports, getReports } = useInterview()

    useEffect(() => { getReports() }, [])

    const total = reports.length
    const avgScore = total ? Math.round(reports.reduce((a, r) => a + r.matchScore, 0) / total) : 0
    const best = total ? Math.max(...reports.map(r => r.matchScore)) : 0
    const strong = reports.filter(r => r.matchScore >= 80).length
    const initials = user?.username ? user.username.slice(0, 1).toUpperCase() : 'U'

    const onLogout = async () => {
        await handleLogout()
        navigate('/login')
    }

    return (
        <>
            <Navbar />
            <div className="dash-page">
                <div className="profile-wrap fade">


                    <div className="profile-hero">
                        <div className="profile-avatar">{initials}</div>
                        <div>
                            <h1 className="profile-name">{user?.username}</h1>
                            <p className="profile-email">{user?.email}</p>
                        </div>
                    </div>


                    <div className="profile-stats">
                        {[
                            { label: 'Reports', value: total },
                            { label: 'Avg ATS Score', value: `${avgScore}%` },
                            { label: 'Best Score', value: `${best}%` },
                            { label: 'Strong Matches', value: strong },
                        ].map(s => (
                            <div className="profile-stat" key={s.label}>
                                <span className="profile-stat__value">{s.value}</span>
                                <span className="profile-stat__label">{s.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="profile-divider" />


                    <section className="profile-section">
                        <p className="profile-section__title">Account</p>

                        <div className="profile-field">
                            <span className="profile-field__label">Username</span>
                            <span className="profile-field__value">{user?.username}</span>
                        </div>
                        <div className="profile-field">
                            <span className="profile-field__label">Email</span>
                            <span className="profile-field__value">{user?.email}</span>
                        </div>
                    </section>

                    <div className="profile-divider" />


                    <section className="profile-section">
                        <p className="profile-section__title">Actions</p>
                        <div className="profile-actions">
                            <button className="button secondary-button" onClick={() => navigate('/dashboard')}>
                                View my reports
                            </button>
                            <button className="button secondary-button" onClick={() => navigate('/')}>
                                Generate new report
                            </button>
                            <button
                                className="button"
                                style={{
                                    background: 'var(--red-lt)', color: 'var(--red)',
                                    border: '1px solid rgba(220,38,38,0.2)',
                                    borderRadius: 'var(--r)', padding: '9px 18px',
                                    fontFamily: 'var(--font-sans)', fontSize: '13px',
                                    fontWeight: 500, cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', gap: '7px'
                                }}
                                onClick={onLogout}
                            >
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                                Sign out
                            </button>
                        </div>
                    </section>

                </div>
            </div>
        </>
    )
}

export default Profile