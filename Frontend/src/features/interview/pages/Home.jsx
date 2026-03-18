import React, { useState, useRef, useEffect } from 'react'
import "../styles/home.scss"
import "../../../styles/spinner.scss"
import { useInterview } from '../hooks/useInterview.js'
import { useLocation, useNavigate } from 'react-router'
import Navbar from '../../../components/Navbar.jsx';
import toast from "react-hot-toast";


const useTheme = () => {
    const location = useLocation();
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


const Home = () => {
    const { loading, generateReport, reports } = useInterview()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [fileAttached, setFileAttached] = useState(false)
    const resumeInputRef = useRef()
    const navigate = useNavigate()
    const { theme, toggle } = useTheme()

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[0]
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        navigate(`/interview/${data._id}`)
    }

    const handleFileChange = () => {
        setFileAttached(!!resumeInputRef.current.files[0])
    }

    if (loading) {
        return (
            <>
                <Navbar theme={theme} toggleTheme={toggle} />
                <div className="home-loading-screen">
                    <div className="loading-wrap fade">
                        <p className="loading-eyebrow">Analysing</p>
                        <h2 className="loading-title">Building your report…</h2>
                        <div className="l-bar"><div className="l-fill" /></div>
                        <div className="l-steps">
                            <div className="l-step done">
                                <span className="l-icon">✓</span> Resume parsed
                            </div>
                            <div className="l-step active">
                                <span className="l-icon">◉</span> Matching job requirements
                            </div>
                            <div className="l-step">
                                <span className="l-icon">○</span> Generating questions
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar theme={theme} toggleTheme={toggle} />

            <div className="home-page">
                <aside className="home-sidebar">
                    <button className="new-report-btn">+ New report</button>
                    <p className="sidebar-label">History</p>

                    {reports.length === 0 && (
                        <p style={{ fontSize: '12px', color: 'var(--text-faint)', padding: '0 8px' }}>
                            No reports yet.
                        </p>
                    )}

                    <div className="recent-reports">
                        <div className="reports-list">
                            {reports.map((report, i) => (
                                <button
                                    key={report._id}
                                    className={`report-item ${i === 0 ? 'active' : ''}`}
                                    onClick={() => navigate(`/interview/${report._id}`)}
                                >
                                    <div
                                        className="report-item__dot"
                                        style={{
                                            background: report.matchScore >= 80
                                                ? 'var(--green)'
                                                : report.matchScore >= 60
                                                    ? 'var(--accent)'
                                                    : 'var(--red)'
                                        }}
                                    />
                                    <div className="report-item__info">
                                        <span className="report-item__title">
                                            {report.title || 'Untitled Position'}
                                        </span>
                                        <span className="report-item__meta">
                                            {new Date(report.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <span
                                        className="match-score"
                                        style={{
                                            color: report.matchScore >= 80
                                                ? 'var(--green)'
                                                : report.matchScore >= 60
                                                    ? 'var(--accent)'
                                                    : 'var(--red)'
                                        }}
                                    >
                                        {report.matchScore}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>


                <div className="home-main fade">

                    {/* Header */}
                    <div className="page-header">
                        <p className="main-eyebrow">New report</p>
                        <h1>Tell us about<br />the <em>opportunity.</em></h1>
                        <p>Upload your resume, paste the job description, and let AI do the rest.</p>
                    </div>

                    {/* Form */}
                    <div className="interview-card">
                        <div className="interview-card__body">

                            {/* Step 1 — Job Description */}
                            <div className="form-block">
                                <div className="form-block-label">
                                    <div className="fbl-num">1</div>
                                    <span className="fbl-title">Target Job Description</span>
                                    <span className="badge badge--required">Required</span>
                                </div>
                                <textarea
                                    className="form-ta"
                                    onChange={(e) => setJobDescription(e.target.value)}
                                    placeholder={`Paste the full job description here…\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design…'`}
                                    maxLength={5000}
                                    rows={6}
                                />
                                <span style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '11px',
                                    color: 'var(--text-faint)'
                                }}>
                                    {jobDescription.length} / 5000 chars
                                </span>
                            </div>

                            {/* Step 2 — Resume */}
                            <div className="form-block">
                                <div className="form-block-label">
                                    <div className="fbl-num">2</div>
                                    <span className="fbl-title">Upload Resume</span>
                                    <span className="badge badge--best">Best Results</span>
                                </div>
                                <label
                                    className={`drop-zone ${fileAttached ? 'filled' : ''}`}
                                    htmlFor="resume"
                                >
                                    <span className="dz-icon">
                                        {fileAttached ? '✓' : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="16 16 12 12 8 16" />
                                                <line x1="12" y1="12" x2="12" y2="21" />
                                                <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                                            </svg>
                                        )}
                                    </span>
                                    {fileAttached
                                        ? <p className="dz-main ok">{resumeInputRef.current?.files[0]?.name}</p>
                                        : <>
                                            <p className="dz-main">Click to upload</p>
                                            <p className="dz-hint">PDF·Max 3MB</p>
                                        </>
                                    }
                                    <input
                                        ref={resumeInputRef}
                                        onChange={handleFileChange}
                                        hidden type="file" id="resume"
                                        name="resume" accept=".pdf,.docx"
                                    />
                                </label>
                            </div>

                            {/* OR */}
                            <div className="or-divider"><span>OR</span></div>

                            {/* Self Description */}
                            <div className="form-block">
                                <div className="form-block-label">
                                    <div className="fbl-num">3</div>
                                    <span className="fbl-title">Quick Self-Description</span>
                                    <span className="fbl-sub">if no resume</span>
                                </div>
                                <textarea
                                    className="form-ta"
                                    onChange={(e) => setSelfDescription(e.target.value)}
                                    placeholder="Briefly describe your experience, key skills, and years of experience…"
                                    rows={3}
                                />
                            </div>

                            {/* Info box */}
                            <div className="info-box">
                                <span className="info-box__icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-info-icon lucide-info"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                                </span>

                                {/* <p>Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a strong personalized plan, <strong>though providing both is highly recommended.</strong></p> */}
                                <p><strong>Either a Resume or a Self Description is required to generate a strong personalized plan, though providing both is highly recommended.</strong></p>
                            </div>

                        </div>

                        {/* Footer */}
                        <div className="interview-card__footer">
                            <span className="footer-info">AI-Powered · Approx 30s</span>
                            <button className="generate-btn" onClick={handleGenerateReport}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                                </svg>
                                Generate My Interview Strategy
                            </button>
                        </div>
                    </div>

                    {/* Page footer
                    <footer className="page-footer">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Help Center</a>
                    </footer> */}
                </div>
            </div>
        </>
    )
}

export default Home