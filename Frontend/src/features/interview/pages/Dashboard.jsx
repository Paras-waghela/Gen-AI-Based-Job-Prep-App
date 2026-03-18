import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { useInterview } from '../hooks/useInterview.js'
import { useAuth } from '../../auth/hook/useAuth.js'
import Navbar from '../../../components/Navbar.jsx'
import toast from 'react-hot-toast'
import '../styles/dashboard.scss'

const scoreColor = (s) => s >= 80 ? 'var(--green)' : s >= 60 ? 'var(--accent)' : 'var(--red)'
const scoreBg = (s) => s >= 80 ? 'var(--green-lt)' : s >= 60 ? 'var(--accent-lt)' : 'var(--red-lt)'
const scoreLabel = (s) => s >= 80 ? 'Strong' : s >= 60 ? 'Good' : 'Weak'
const fmtDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

const StatCard = ({ label, value, sub, color }) => (
    <div className="stat-card">
        <p className="stat-label">{label}</p>
        <p className="stat-value" style={{ color }}>{value}</p>
        {sub && <p className="stat-sub">{sub}</p>}
    </div>
)

const ReportGridCard = ({ report, onDelete, onShare, onClick }) => {
    const score = report.matchScore
    return (
        <div className="rg-card" onClick={onClick}>
            <div className="rg-card__top">
                <div className="rg-score-pill" style={{ color: scoreColor(score), background: scoreBg(score) }}>
                    {score}% · {scoreLabel(score)}
                </div>
                <div className="rg-card__actions" onClick={e => e.stopPropagation()}>
                    <button className="icon-btn" title="Share" onClick={() => onShare(report._id)}>
                        <IconShare />
                    </button>
                    <button className="icon-btn icon-btn--danger" title="Delete" onClick={() => onDelete(report._id)}>
                        <IconTrash />
                    </button>
                </div>
            </div>
            <h3 className="rg-card__title">{report.title || 'Untitled Position'}</h3>
            <p className="rg-card__date">{fmtDate(report.createdAt)}</p>
            <div className="rg-card__bar-wrap">
                <div className="rg-card__bar" style={{ width: `${score}%`, background: scoreColor(score) }} />
            </div>
            <div className="rg-card__footer">
                <span className="rg-card__meta">
                    {report.technicalQuestions?.length ?? 0} tech · {report.behavioralQuestions?.length ?? 0} behavioral
                </span>
                <span className="rg-card__arrow">→</span>
            </div>
        </div>
    )
}

const ReportListRow = ({ report, onDelete, onShare, onClick }) => {
    const score = report.matchScore
    return (
        <div className="rl-row" onClick={onClick}>
            <div className="rl-row__score" style={{ color: scoreColor(score), background: scoreBg(score) }}>
                {score}%
            </div>
            <div className="rl-row__info">
                <span className="rl-row__title">{report.title || 'Untitled Position'}</span>
                <span className="rl-row__date">{fmtDate(report.createdAt)}</span>
            </div>
            <span className={`rl-row__badge rl-badge--${scoreLabel(report.matchScore).toLowerCase()}`}>
                {scoreLabel(score)}
            </span>
            <div className="rl-row__actions" onClick={e => e.stopPropagation()}>
                <button className="icon-btn" title="Share" onClick={() => onShare(report._id)}>
                    <IconShare />
                </button>
                <button className="icon-btn icon-btn--danger" title="Delete" onClick={() => onDelete(report._id)}>
                    <IconTrash />
                </button>
            </div>
        </div>
    )
}

const EmptyState = ({ onGenerate }) => (
    <div className="dash-empty">
        <div className="dash-empty__icon">📋</div>
        <h3 className="dash-empty__title">No reports yet</h3>
        <p className="dash-empty__sub">Generate your first interview prep report to see it here.</p>
        <button className="generate-btn" onClick={onGenerate}>
            Generate first report
        </button>
    </div>
)

const DeleteModal = ({ onConfirm, onCancel }) => (
    <div className="modal-backdrop" onClick={onCancel}>
        <div className="modal" onClick={e => e.stopPropagation()}>
            <h3 className="modal__title">Delete report?</h3>
            <p className="modal__body">This action cannot be undone. The report will be permanently removed.</p>
            <div className="modal__actions">
                <button className="button secondary-button" onClick={onCancel}>Cancel</button>
                <button className="button" style={{ background: 'var(--red)', color: '#fff', borderRadius: 'var(--r)', padding: '9px 18px', border: 'none', fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }} onClick={onConfirm}>
                    Delete
                </button>
            </div>
        </div>
    </div>
)

const Dashboard = () => {
    const navigate = useNavigate()
    const { reports, getReports, loading, deleteReportById } = useInterview()
    const { user } = useAuth()

    const [view, setView] = useState('grid')
    const [deleteId, setDeleteId] = useState(null)
    const [sortBy, setSortBy] = useState('newest')
    const [filterScore, setFilterScore] = useState('all')

    useEffect(() => { getReports() }, [])


    const handleShare = (id) => {
        const url = `${window.location.origin}/interview/${id}`
        navigator.clipboard.writeText(url)
            .then(() => toast.success('Link copied to clipboard!'))
            .catch(() => toast.error('Could not copy link'))
    }

    const handleDeleteConfirm = async () => {
        try {
            await deleteReportById(deleteId);
            await getReports();
            toast.success('Report deleted')
        } catch {
            toast.error('Failed to delete report')
        } finally {
            setDeleteId(null)
        }
    }

    const total = reports.length
    const avgScore = total ? Math.round(reports.reduce((a, r) => a + r.matchScore, 0) / total) : 0
    const best = total ? Math.max(...reports.map(r => r.matchScore)) : 0
    const strong = reports.filter(r => r.matchScore >= 80).length

    const filtered = reports
        .filter(r => {
            if (filterScore === 'strong') return r.matchScore >= 80
            if (filterScore === 'good') return r.matchScore >= 60 && r.matchScore < 80
            if (filterScore === 'weak') return r.matchScore < 60
            return true
        })
        .sort((a, b) =>
            sortBy === 'score'
                ? b.matchScore - a.matchScore
                : new Date(b.createdAt) - new Date(a.createdAt)
        )

    return (
        <>
            <Navbar />
            <div className="dash-page">
                <div className="dash-header">
                    <div>
                        <p className="dash-eyebrow">Dashboard</p>
                        <h1 className="dash-title">
                            Welcome back, <em>{user?.username}.</em>
                        </h1>
                        <p className="dash-sub">Track your interview preparation progress.</p>
                    </div>
                    <button className="generate-btn" onClick={() => navigate('/')}>
                        + New report
                    </button>
                </div>


                <div className="stats-row">
                    <StatCard label="Total Reports" value={total} sub="all time" />
                    <StatCard label="Average ATS Score" value={`${avgScore}%`} sub="across all reports" color={scoreColor(avgScore)} />
                    <StatCard label="Best Score" value={`${best}%`} sub="your highest match" color={scoreColor(best)} />
                    <StatCard label="Strong Matches" value={strong} sub="≥ 80% match score" color="var(--green)" />
                </div>


                <div className="dash-controls">
                    <div className="dash-filters">
                        {['all', 'strong', 'good', 'weak'].map(f => (
                            <button
                                key={f}
                                className={`filter-btn ${filterScore === f ? 'active' : ''}`}
                                onClick={() => setFilterScore(f)}
                            >
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className="dash-controls-right">
                        <select
                            className="sort-select"
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}
                        >
                            <option value="newest">Newest first</option>
                            <option value="score">Highest score</option>
                        </select>
                        <div className="view-toggle">
                            <button className={`view-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')} title="Grid view">
                                <IconGridView />
                            </button>
                            <button className={`view-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')} title="List view">
                                <IconListView />
                            </button>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="spinner-container"><div className="loading-spinner" /></div>
                ) : filtered.length === 0 ? (
                    <EmptyState onGenerate={() => navigate('/')} />
                ) : view === 'grid' ? (
                    <div className="reports-grid">
                        {filtered.map(r => (
                            <ReportGridCard
                                key={r._id}
                                report={r}
                                onDelete={setDeleteId}
                                onShare={handleShare}
                                onClick={() => navigate(`/interview/${r._id}`)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="reports-list-view">
                        <div className="rl-header">
                            <span>Score</span><span>Report</span>
                            <span>Match</span><span>Actions</span>
                        </div>
                        {filtered.map(r => (
                            <ReportListRow
                                key={r._id}
                                report={r}
                                onDelete={setDeleteId}
                                onShare={handleShare}
                                onClick={() => navigate(`/interview/${r._id}`)}
                            />
                        ))}
                    </div>
                )}
            </div>

            {deleteId && (
                <DeleteModal
                    onConfirm={handleDeleteConfirm}
                    onCancel={() => setDeleteId(null)}
                />
            )}


        </>
    )
}


const IconGridView = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
const IconListView = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>
const IconShare = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></svg>
const IconTrash = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>

export default Dashboard