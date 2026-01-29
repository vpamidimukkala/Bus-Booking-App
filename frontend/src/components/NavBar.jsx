import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ token, handleLogout }) => {
  const navigate = useNavigate()

  const logout = () => {
    handleLogout()
    navigate('/login') // redirect to login after logout
  }

  return (
        <div className="navbar">
            <span className="brand">Bus Travels</span>

            {(!token || window.location.pathname === '/login' || window.location.pathname === '/register') ? (
                <>
                <Link to="/login">
                    <button className="nav-btn">Login</button>
                </Link>
                <Link to="/register">
                    <button className="nav-btn">Register</button>
                </Link>
                </>
            ) : (
                <button className="nav-btn" onClick={logout}>
                Logout
                </button>
            )}
        </div>
  )
}

export default Navbar
