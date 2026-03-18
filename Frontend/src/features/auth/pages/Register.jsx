import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hook/useAuth.js'
import "../auth.form.scss";
import "../../../styles/spinner.scss";

const Register = () => {

    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const { loading, handleRegister } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        await handleRegister({ username, email, password })
        navigate("/")
    }

    if (loading) {
        return (
            <main>
                <div className="spinner-container">
                    <div className="loading-spinner" role="status" />
                    <span className="spinner-label">Creating account…</span>
                </div>
            </main>
        )
    }

    return (
        <main className="auth-main">
            <div className="form-container fade-up">

                {/* Brand */}
                <div className="auth-mark">
                    {/* <div className="auth-mark-sq">PA</div> */}
                    <span className="auth-mark-name"><img src="/public/images/image.png" alt="" /></span>
                </div>

                {/* Heading */}
                <h1>Start <em>preparing</em><br />smarter.</h1>
                <p className="auth-sub">Unlock your full potential, Get the unfair advantage to get hired.</p>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            onChange={(e) => setUsername(e.target.value)}
                            type="text" id="username" name="username"
                            placeholder="john_dev"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            type="email" id="email" name="email"
                            placeholder="john@gmail.com"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            type="password" id="password" name="password"
                            placeholder="********"
                        />
                    </div>
                    <button type="submit" className="btn-full-primary">
                        Create account
                    </button>
                </form>

                {/* Switch */}
                <p className="auth-foot">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>

            </div>
        </main>
    )
}

export default Register