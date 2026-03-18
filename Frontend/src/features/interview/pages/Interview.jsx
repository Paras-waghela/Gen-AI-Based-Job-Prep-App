import React, { useState, useEffect } from 'react'
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate, useParams } from 'react-router'
import "../../../styles/spinner.scss"
import '../styles/interview.scss'
import Navbar from '../../../components/Navbar.jsx';

const NAV_ITEMS = [
    {
        id: 'technical', label: 'Technical Questions',
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
    },
    {
        id: 'behavioral', label: 'Behavioral Questions',
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
    },
    {
        id: 'roadmap', label: 'Road Map',
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>
    },
]

const useTheme = () => {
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

const QuestionCard = ({ item, index }) => {
    const [open, setOpen] = useState(false)
    return (
        <div className="q-card">
            <div className="q-card__header" onClick={() => setOpen(o => !o)}>
                <span className="q-card__index">{String(index + 1).padStart(2, '0')}</span>
                <p className="q-card__question">{item.question}</p>
                <span className={`q-card__chevron ${open ? 'q-card__chevron--open' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </span>
            </div>
            {open && (
                <div className="q-card__body">
                    <div className="q-card__section">
                        <span className="q-card__tag q-card__tag--intention">Intention</span>
                        <p>{item.intention}</p>
                    </div>
                    <div className="q-card__section">
                        <span className="q-card__tag q-card__tag--answer">Model Answer</span>
                        <p>{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className="roadmap-day">
        <div className="roadmap-day__header">
            <span className="roadmap-day__badge">Day {day.day}</span>
            <h3 className="roadmap-day__focus">{day.focus}</h3>
        </div>
        <ul className="roadmap-day__tasks">
            {day.tasks.map((task, i) => (
                <li key={i}>
                    <span className="roadmap-day__bullet" />
                    {task}
                </li>
            ))}
        </ul>
    </div>
)

const Interview = () => {
    const [activeNav, setActiveNav] = useState('technical')
    const { report, getReportById, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()
    const { theme, toggle } = useTheme()

    useEffect(() => {
        if (interviewId) getReportById(interviewId)
    }, [interviewId])

    if (loading || !report) {
        return (
            <>
                <Navbar theme={theme} toggleTheme={toggle} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 54px)' }}>
                    <div className="spinner-container">
                        <div className="loading-spinner" role="status" />
                        <span className="spinner-label">Loading…</span>
                    </div>
                </div>
            </>
        )
    }

    const scoreClass =
        report.matchScore >= 80 ? 'score--high' :
            report.matchScore >= 60 ? 'score--mid' : 'score--low'

    return (
        <>
            <Navbar theme={theme} toggleTheme={toggle} />

            <div className="interview-page">
                <div className="interview-layout">

                    <nav className="interview-nav">
                        <div>
                            <p className="interview-nav__label">Sections</p>
                            {NAV_ITEMS.map(item => (
                                <button
                                    key={item.id}
                                    className={`interview-nav__item ${activeNav === item.id ? 'interview-nav__item--active' : ''}`}
                                    onClick={() => setActiveNav(item.id)}
                                >
                                    <span className="interview-nav__icon">{item.icon}</span>
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        <button 
                            style={{ marginTop: 'auto' }}
                            className="button primary-button btn-full"
                            onClick={() => { getResumePdf(interviewId) }}
                        >
                            <svg height="13" style={{ marginRight: '6px' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956Z" />
                            </svg>
                            Download Resume
                        </button>
                    </nav>

                    <div className="interview-divider" />

                    <main className="interview-content">

                        {activeNav === 'technical' && (
                            <section>
                                <div className="content-header">
                                    <h2>Technical Questions</h2>
                                    <span className="content-header__count">
                                        {report.technicalQuestions.length} questions
                                    </span>
                                </div>
                                <div className="q-list">
                                    {report.technicalQuestions.map((q, i) => (
                                        <QuestionCard key={i} item={q} index={i} />
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeNav === 'behavioral' && (
                            <section>
                                <div className="content-header">
                                    <h2>Behavioral Questions</h2>
                                    <span className="content-header__count">
                                        {report.behavioralQuestions.length} questions
                                    </span>
                                </div>
                                <div className="q-list">
                                    {report.behavioralQuestions.map((q, i) => (
                                        <QuestionCard key={i} item={q} index={i} />
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeNav === 'roadmap' && (
                            <section>
                                <div className="content-header">
                                    <h2>Preparation Road Map</h2>
                                    <span className="content-header__count">
                                        {report.preparationPlan.length}-day plan
                                    </span>
                                </div>
                                <div className="roadmap-list">
                                    {report.preparationPlan.map(day => (
                                        <RoadMapDay key={day.day} day={day} />
                                    ))}
                                </div>
                            </section>
                        )}

                    </main>

                    <div className="interview-divider" />


                    <aside className="interview-sidebar">

                        <div className="match-score">
                            <p className="match-score__label">Match Score</p>
                            <div className={`match-score__ring ${scoreClass}`}>
                                <span className="match-score__value">{report.matchScore}</span>
                                <span className="match-score__pct">%</span>
                            </div>
                            <p className="match-score__sub">
                                {report.matchScore >= 80
                                    ? 'Strong match'
                                    : report.matchScore >= 60
                                        ? 'Good match'
                                        : 'Needs work'}
                            </p>
                        </div>

                        <div className="sidebar-divider" />

                        <div className="skill-gaps">
                            <p className="skill-gaps__label">Skill Gaps</p>
                            <div className="skill-gaps__list">
                                {report.skillGaps.map((gap, i) => (
                                    <span key={i} className={`skill-tag skill-tag--${gap.severity}`}>
                                        {gap.skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </aside>

                </div>
            </div>
        </>
    )
}

export default Interview