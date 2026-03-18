import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import toast from 'react-hot-toast';
import "../auth.form.scss";
import { useAuth } from '../hook/useAuth.js'
import "../../../styles/spinner.scss";

const Login = () => {
    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()


        if (!email.trim()) {
            toast.error("Please enter your email address.")
            return
        }
        if (!password) {
            toast.error("Please enter your password.")
            return
        }


        const toastId = toast.loading("Signing in…")

        try {
            await handleLogin({ email, password })
            toast.success("Welcome back!", { id: toastId })

            navigate('/');
        } catch (err) {

            const serverMsg = err?.response?.data?.message || ""
            const status = err?.response?.status

            console.log("Inside Login: ", serverMsg);
            console.log("Inside Login: ", status);

            let userMsg = "Something went wrong. Please try again."

            if (serverMsg.toLowerCase().includes("invalid email or password") || status === 400) {
                userMsg = "Invalid email or password."
            } else if (status === 401) {
                userMsg = "Session expired. Please sign in again."
            } else if (status === 500) {
                userMsg = "Server error. Please try again later."
            } else if (!navigator.onLine) {
                userMsg = "No internet connection."
            }

            toast.error(userMsg, { id: toastId })
        }
    }

    if (loading) {
        return (
            <main className="auth-main">
                <div className="spinner-container">
                    <div className="loading-spinner" role="status" />
                    <span className="spinner-label">Signing in…</span>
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
                <h1>Welcome back, <em>dear.</em></h1>
                <p className="auth-sub">
                    Sign in to generate your personalized interview report.
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} noValidate>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            type="email" id="email" name="email"
                            placeholder="john@gmail.com"
                            autoComplete="email"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            type="password" id="password" name="password"
                            placeholder="••••••••"
                            autoComplete="current-password"
                        />
                    </div>
                    <button type="submit" className="btn-full-primary">
                        Sign in
                    </button>
                </form>

                <p className="auth-foot">
                    No account? <Link to="/register">Create one</Link>
                </p>

            </div>
        </main>
    )
}

export default Login