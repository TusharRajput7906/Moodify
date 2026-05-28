import React, { useState } from 'react'
import "../style/login.scss"
import { Link } from 'react-router';
import {useAuth} from "../Hooks/useAuth"
import { useNavigate } from 'react-router';

const Login = () => {

    const { loading , handleLogin } = useAuth();
    const navigate = useNavigate();

    const [errorMessage, setErrorMessage] = useState("");

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e){
        e.preventDefault();
        setErrorMessage("");

        try {
            await handleLogin({
                email: formData.email,
                password: formData.password,
            });
            navigate("/")
        } catch (err) {
            const message = err?.response?.data?.message || err?.message || "Login failed";
            setErrorMessage(message);
            console.error(err);
        }
    }

  return (
   <main className='login-page'>
    <div className="form-container">
        <div className="form-brand">
            <span className="form-brand-icon">🎵</span>
            <h1>Welcome back</h1>
            <p className="form-subtitle">Sign in to your Moodify account</p>
        </div>
        <form onSubmit={handleSubmit}>
            {errorMessage ? <p className="error">{errorMessage}</p> : null}
            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                />
            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                />
            </div>
            <button className='button' type='submit' disabled={loading}>
                {loading ? "Logging in..." : "Login"}
            </button>
        </form>
        <p>Don't have an account? <Link to='/register'>Register here</Link></p>
    </div>
   </main>
  )
}

export default Login
