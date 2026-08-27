import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../api'
import './Auth.css'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      await login(username, password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-page">
      <h1>&gt; LOG IN</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="USERNAME" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input type="password" placeholder="PASSWORD" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">ENTER</button>
      </form>
      {error && <p style={{ color: 'var(--color-danger)' }}>{error}</p>}
      <p className="auth-switch">No account? <Link to="/register">Sign up</Link></p>
    </div>
  )
}

export default Login