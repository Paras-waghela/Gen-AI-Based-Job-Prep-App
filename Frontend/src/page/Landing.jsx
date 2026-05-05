import React, { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { ScanSearch, Cpu, Map, Target, FileUp, Library } from 'lucide-react'
import './landing.scss'

// ── Scroll reveal ──────────────────────────────────────────
const useReveal = () => {
    useEffect(() => {
        const els = document.querySelectorAll('.reveal')
        const io = new IntersectionObserver(
            (entries) => entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('revealed')
                    io.unobserve(e.target)
                }
            }),
            { threshold: 0.12 }
        )
        els.forEach(el => io.observe(el))
        return () => io.disconnect()
    }, [])
}

const Landing = () => {
    const navigate = useNavigate()
    useReveal()

    return (
        <>
            {/* ── Navbar ── */}
            <nav className="lp-nav">
                <div className="lp-nav__brand">
                    <img className="lp-nav__name" src="/public/images/image.png" alt="logo" />
                    {/* <div className="lp-nav__sq">JP</div>
                    <span className="lp-nav__name">JobPrepAI</span> */}
                </div>
                <div className="lp-nav__links">
                    <a href="#features">Features</a>
                    <a href="#how">How it works</a>
                    <a href="#testimonials">Reviews</a>
                </div>
                <div className="lp-nav__right">
                    <button className="lp-btn-ghost" onClick={() => navigate('/login')}>Sign in</button>
                    <button className="lp-btn-accent" onClick={() => navigate('/register')}>Get started free</button>
                </div>
            </nav>

            {/* ── Hero ── */}
            <section className="lp-hero">
                <div className="lp-hero__bg-grid" />
                <div className="lp-hero__glow" />

                <div className="lp-hero__content">
                    <div className="lp-hero__badge">
                        <span className="lp-badge-dot" />
                        AI-powered interview preparation
                    </div>
                    <h1 className="lp-hero__h1">
                        Get hired for your<br />
                        <em>dream job</em> faster.
                    </h1>
                    <p className="lp-hero__sub">
                        Upload your resume, paste the job description JobPrepAI builds
                        a personalized interview strategy with likely questions, skill gap
                        analysis, and a day-by-day prep roadmap.
                    </p>
                    <div className="lp-hero__ctas">
                        <button className="lp-btn-accent lp-btn-lg" onClick={() => navigate('/register')}>
                            Start for free
                        </button>
                        <button className="lp-btn-outline lp-btn-lg" onClick={() => navigate('/login')}>
                            Sign in
                        </button>
                    </div>
                    <p className="lp-hero__trust">No credit card required</p>
                </div>

                {/* Floating preview card */}
                <div className="lp-hero__preview">
                    <div className="lp-preview-card">
                        <div className="lp-preview__top">
                            <div>
                                <p className="lp-preview__eyebrow">Report · Senior Frontend Engineer</p>
                                <p className="lp-preview__company">Google</p>
                            </div>
                            <div className="lp-preview__score">
                                <span className="lp-preview__score-num">93</span>
                                <span className="lp-preview__score-pct">%</span>
                            </div>
                        </div>

                        <div className="lp-preview__label">Skill alignment</div>
                        {[
                            ['React / JSX', 95, '#16a34a'],
                            ['TypeScript', 80, '#16a34a'],
                            ['Node.js', 65, '#2563eb'],
                            ['GraphQL', 28, '#dc2626'],
                        ].map(([name, pct, color]) => (
                            <div className="lp-preview__bar-row" key={name}>
                                <span className="lp-preview__bar-name">{name}</span>
                                <div className="lp-preview__bar-track">
                                    <div className="lp-preview__bar-fill"
                                        style={{ width: `${pct}%`, background: color }} />
                                </div>
                                <span className="lp-preview__bar-pct">{pct}%</span>
                            </div>
                        ))}

                        <div className="lp-preview__divider" />

                        <div className="lp-preview__label">Likely questions</div>
                        {[
                            'How have you optimised React performance in production?',
                            'Walk me through your approach to state management.',
                        ].map((q, i) => (
                            <div className="lp-preview__q" key={i}>
                                <span className="lp-preview__q-num">0{i + 1}</span>
                                <span className="lp-preview__q-text">{q}</span>
                            </div>
                        ))}

                        <div className="lp-preview__tags">
                            <span className="lp-tag lp-tag--green">Strong match</span>
                            <span className="lp-tag lp-tag--amber">Study GraphQL</span>
                            <span className="lp-tag lp-tag--blue">8 questions</span>
                        </div>
                    </div>

                    <div className="lp-float-card lp-float-card--1">
                        <span className="lp-float__icon">✓</span>
                        Selected
                    </div>
                    <div className="lp-float-card lp-float-card--2">
                        <span className="lp-float__icon lp-float__icon--accent">★</span>
                        93% ATS Match
                    </div>
                </div>
            </section>

            {/* ── Stats ── */}
            <section className="lp-stats">
                {[
                    ['12,000+', 'Interviews prepared'],
                    ['89%', 'Average ATS score'],
                    ['50,000+', 'Questions generated'],
                    ['4.9 / 5', 'User satisfaction'],
                ].map(([num, label]) => (
                    <div className="lp-stat" key={label}>
                        <span className="lp-stat__num">{num}</span>
                        <span className="lp-stat__label">{label}</span>
                    </div>
                ))}
            </section>

            {/* ── Features Bento ── */}
            <section className="lp-section" id="features">
                <div className="lp-section__head reveal">
                    <p className="lp-eyebrow">Features</p>
                    <h2 className="lp-h2">Everything you need to<br /><em>walk in confident.</em></h2>
                </div>

                <div className="bento-grid reveal">

                    {/* Card 1 — ATS Score (wide, 2 cols) */}
                    <div className="bento-card bento-card--wide bento-card--accent">
                        <div className="bento-card__content">
                            <span className="bento-card__tag">Core feature</span>
                            <div className="bento-card__header">
                                <ScanSearch className="bento-card__icon" />
                                <h3 className="bento-card__title">Deep ATS Analysis</h3>
                            </div>
                            <p className="bento-card__desc">
                                Instantly see how well your resume matches the job description.
                                We highlight keyword gaps and break down your match score.
                            </p>
                        </div>
                        {/* Visual — score ring + bars */}
                        <div className="bento-ats-visual">
                            <div className="bento-ats-ring">
                                <svg viewBox="0 0 80 80" width="80" height="80">
                                    <circle cx="40" cy="40" r="34" fill="none"
                                        stroke="var(--bg-muted)" strokeWidth="6" />
                                    <circle cx="40" cy="40" r="34" fill="none"
                                        stroke="var(--accent)" strokeWidth="6"
                                        strokeDasharray="230" strokeDashoffset="47"
                                        strokeLinecap="round"
                                        transform="rotate(-90 40 40)" />
                                </svg>
                                <span className="bento-ats-ring__num">93<small>%</small></span>
                            </div>
                            <div className="bento-ats-bars">
                                {[['React', 95], ['TypeScript', 80], ['GraphQL', 28]].map(([k, v]) => (
                                    <div className="bento-mini-bar" key={k}>
                                        <span>{k}</span>
                                        <div className="bento-mini-bar__track">
                                            <div className="bento-mini-bar__fill"
                                                style={{
                                                    width: `${v}%`,
                                                    background: v > 60
                                                        ? 'var(--green)'
                                                        : 'var(--red)'
                                                }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Card 2 — AI Questions (tall, 2 rows) */}
                    <div className="bento-card bento-card--tall">
                        <div className="bento-card__header">
                            <Cpu className="bento-card__icon" />
                            <h3 className="bento-card__title">Targeted Question Bank</h3>
                        </div>
                        <p className="bento-card__desc">
                            Train on the exact questions you'll likely face technical,
                            behavioral, and architecture complete with model answers.
                        </p>
                        <div className="bento-questions">
                            {[
                                { num: '01', q: 'How have you optimised React performance in production?', tag: 'Technical' },
                                { num: '02', q: 'Walk me through your state management approach at scale.', tag: 'Architecture' },
                                { num: '03', q: 'Describe a time you shipped under pressure.', tag: 'Behavioural' },
                            ].map(({ num, q, tag }) => (
                                <div className="bento-q" key={num}>
                                    <span className="bento-q__num">{num}</span>
                                    <div>
                                        <p className="bento-q__text">{q}</p>
                                        <span className="bento-q__tag">{tag}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Card 3 — Prep Roadmap */}
                    <div className="bento-card">
                        <div className="bento-card__header">
                            <Map className="bento-card__icon" />
                            <h3 className="bento-card__title">Personalized Roadmap</h3>
                        </div>
                        <p className="bento-card__desc">
                            A highly-structured day-by-day study plan built around your exact skill gaps.
                        </p>
                        <div className="bento-timeline">
                            {[
                                ['Day 1', 'GraphQL basics — queries & mutations'],
                                ['Day 2', 'Jest + React Testing Library patterns'],
                                ['Day 3', 'STAR stories for team projects'],
                            ].map(([day, task]) => (
                                <div className="bento-tl-row" key={day}>
                                    <div className="bento-tl-dot" />
                                    <div>
                                        <span className="bento-tl-day">{day}</span>
                                        <span className="bento-tl-task">{task}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Card 4 — Skill Gap */}
                    <div className="bento-card">
                        <div className="bento-card__header">
                            <Target className="bento-card__icon" />
                            <h3 className="bento-card__title">Skill Gap Identification</h3>
                        </div>
                        <p className="bento-card__desc">
                            Pinpoint missing requirements before your recruiter does, mapped by urgency.
                        </p>
                        <div className="bento-gaps">
                            {[
                                ['GraphQL', 'high'],
                                ['Jest / RTL', 'medium'],
                                ['Webpack', 'medium'],
                                ['TypeScript', 'low'],
                            ].map(([skill, sev]) => (
                                <span key={skill} className={`bento-gap-tag bento-gap-tag--${sev}`}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Card 5 — PDF Upload */}
                    <div className="bento-card">
                        <div className="bento-card__header">
                            <FileUp className="bento-card__icon" />
                            <h3 className="bento-card__title">Frictionless Import</h3>
                        </div>
                        <p className="bento-card__desc">
                            Drop your PDF. Our AI parses your experience contextually in seconds.
                        </p>
                        <div className="bento-upload">
                            <div className="bento-upload__zone">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                                    stroke="var(--accent)" strokeWidth="2"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="16 16 12 12 8 16" />
                                    <line x1="12" y1="12" x2="12" y2="21" />
                                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                                </svg>
                                <span>resume.pdf</span>
                            </div>
                            <div className="bento-upload__tag">✓ Parsed in 1.2s</div>
                        </div>
                    </div>

                    {/* Card 6 — Unlimited Reports (wide) */}
                    <div className="bento-card bento-card--wide bento-card--muted">
                        <div className="bento-card__content">
                            <div className="bento-card__header">
                                <Library className="bento-card__icon" />
                                <h3 className="bento-card__title">Unlimited Workspaces</h3>
                            </div>
                            <p className="bento-card__desc">
                                Preparing for multiple roles? Generate as many deep reports as you need
                                all saved securely in your dashboard.
                            </p>
                        </div>
                        <div className="bento-report-stack">
                            {['Google · Senior Frontend', 'Stripe · Full-stack Eng', 'Shopify · React Dev'].map((t, i) => (
                                <div key={t} className="bento-report-item"
                                    style={{ opacity: 1 - i * 0.22, transform: `translateY(${i * 6}px)` }}>
                                    <span className="bento-report-item__dot"
                                        style={{ background: i === 0 ? 'var(--green)' : i === 1 ? 'var(--accent)' : 'var(--amber)' }} />
                                    <span className="bento-report-item__title">{t}</span>
                                    <span className="bento-report-item__score">
                                        {['97%', '74%', '91%'][i]}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* ── How it works ── */}
            <section className="lp-section" id="how">
                <div className="lp-section__head reveal">
                    <p className="lp-eyebrow">How it works</p>
                    <h2 className="lp-h2">From upload to<br /><em>interview ready</em> in seconds.</h2>
                </div>
                <div className="lp-steps">
                    {[
                        { num: '01', title: 'Upload your resume', desc: "Drop your PDF resume and paste the full job description. That's all the input we need." },
                        { num: '02', title: 'AI analyses the match', desc: 'Our model calculates your ATS score, identifies gaps, and generates tailored questions.' },
                        { num: '03', title: 'Walk in prepared', desc: 'Get your full report score, questions, skill gaps, and a personalised study roadmap in under 30 seconds.' },
                    ].map(s => (
                        <div className="lp-step reveal" key={s.num}>
                            <div className="lp-step__num">{s.num}</div>
                            <div className="lp-step__line" />
                            <h3 className="lp-step__title">{s.title}</h3>
                            <p className="lp-step__desc">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Testimonials ── */}
            <section className="lp-section" id="testimonials">
                <div className="lp-section__head reveal">
                    <p className="lp-eyebrow">Reviews</p>
                    <h2 className="lp-h2">Trusted by developers<br /><em>getting hired.</em></h2>
                </div>
                <div className="lp-testimonials">
                    {[
                        { quote: 'The questions it generated were almost identical to what I was actually asked. Got the offer.', name: 'Priya S.', role: 'Frontend Engineer · Google', score: '92%' },
                        { quote: 'My callback rate doubled. The ATS score feature shows exactly what to fix for each role.', name: 'Marcus T.', role: 'Full-stack Developer · Stripe', score: '88%' },
                        { quote: 'The prep roadmap told me exactly what to study and in what order. Went from nervous to confident.', name: 'Aisha K.', role: 'Backend Engineer · Shopify', score: '85%' },
                    ].map(t => (
                        <div className="lp-testimonial reveal" key={t.name}>
                            <div className="lp-testimonial__score">{t.score} match</div>
                            <p className="lp-testimonial__quote">"{t.quote}"</p>
                            <div className="lp-testimonial__author">
                                <div className="lp-testimonial__avatar">{t.name.slice(0, 1)}</div>
                                <div>
                                    <p className="lp-testimonial__name">{t.name}</p>
                                    <p className="lp-testimonial__role">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CTA ── */}
            {/* <section className="lp-cta reveal">
                <div className="lp-cta__glow" />
                <p className="lp-eyebrow">Ready?</p>
                <h2 className="lp-cta__h2">Your next interview<br />starts <em>here.</em></h2>
                <p className="lp-cta__sub">Free forever. No credit card. Generate your first report in 30 seconds.</p>
                <button className="lp-btn-accent lp-btn-lg" onClick={() => navigate('/register')}>
                    Get started free 
                </button>
                <p className="lp-cta__note">Join 12,000+ developers already using JobPrepAI</p>
            </section> */}

            {/* ── Footer ── */}
            <footer className="lp-footer">
                <div className="lp-footer__brand">
                    <img className="lp-nav__name" src="/public/images/image.png" alt="logo" />
                </div>
                <div className="lp-footer__links">
                    <a href="#features">Features</a>
                    <a href="#how">How it works</a>
                    <a href="#testimonials">Reviews</a>
                </div>
                <p className="lp-footer__copy">© 2026 JobPrepAI. All rights reserved.</p>
            </footer>
        </>
    )
}

export default Landing