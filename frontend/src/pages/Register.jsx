import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { register, login } from '../api'
import './Auth.css'

function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      await register(username, email, password)
      await login(username, password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-page">
      <h1>&gt; NEW PLAYER</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="USERNAME" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input type="email" placeholder="EMAIL" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="PASSWORD (min 8 chars)" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">CREATE ACCOUNT</button>
      </form>
      {error && <p style={{ color: 'var(--color-danger)' }}>{error}</p>}
      <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
    </div>
  )
}

export default Register