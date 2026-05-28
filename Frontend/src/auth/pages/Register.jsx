import React, { useState } from 'react'
import "../style/register.scss"
import { Link } from 'react-router'
import FormGroup from '../components/FormGroup'
import {useAuth} from '../Hooks/useAuth'
import { useNavigate } from 'react-router'

const Register = () => {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const {loading , handleRegister } = useAuth();

  async function handleSubmit(e){
    e.preventDefault();
    setErrorMessage("");

    try {
      await handleRegister({username,email,password});
      navigate("/");
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || "Register failed";
      setErrorMessage(message);
    }
  }

  return (
    <main className='register-page'>
    <div className="form-container">
      <div className="form-brand">
        <span className="form-brand-icon">🎵</span>
        <h1>Create account</h1>
        <p className="form-subtitle">Join Moodify — music for every mood</p>
      </div>
        <form onSubmit={handleSubmit}>
            <Formgroup value={username} onChange={(e)=>setUsername(e.target.value)} label="Name" placeholder="Enter your name" />
            <Formgroup value={email} onChange={(e)=>setEmail(e.target.value)}  label="Email" placeholder="Enter your email" />
            <Formgroup type="password" value={password} onChange={(e)=>setPassword(e.target.value)}  label="Password" placeholder="Enter your password" />
          {errorMessage ? <p className="error">{errorMessage}</p> : null}
        <button className='button' type='submit'>Register</button>
        </form>
        <p>Already have an account? <Link to='/login'>Login here</Link></p>
    </div>
   </main>
  )
}

export default Register
