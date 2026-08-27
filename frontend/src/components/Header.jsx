import { Link, useNavigate } from 'react-router-dom'
import { getAccess, clearTokens } from '../api'
import './Header.css'

function Header() {
  const navigate = useNavigate()
  const isLoggedIn = !!getAccess()

  function handleLogout() {
    clearTokens()
    navigate('/login')
  }

  return (
    <header className="header">
      <Link to="/" className="header-logo">[ BLOG.EXE ]</Link>
      <nav className="header-nav">
        {isLoggedIn ? (
          <>
            <Link to="/write">+ NEW POST</Link>
            <Link to="/my-posts">MY POSTS</Link>
            <button onClick={handleLogout}>LOG OUT</button>
          </>
        ) : (
          <>
            <Link to="/login">LOG IN</Link>
            <Link to="/register">SIGN UP</Link>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header