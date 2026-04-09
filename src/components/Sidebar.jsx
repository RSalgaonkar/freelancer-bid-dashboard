import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useAppContext } from '../context/AppContext'

function Sidebar() {
  const { logout, user } = useAuth()
  const { unreadCount } = useAppContext()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="bg-dark text-white p-3 sidebar d-flex flex-column">
      <div>
        <h4 className="mb-1">Bid Studio</h4>
        <p className="text-white-50 small mb-4">{user?.email}</p>

        <nav className="nav flex-column">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link text-white sidebar-link ${isActive ? 'active-link' : ''}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              `nav-link text-white sidebar-link ${isActive ? 'active-link' : ''}`
            }
          >
            Analytics
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `nav-link text-white sidebar-link ${isActive ? 'active-link' : ''}`
            }
          >
            Projects
          </NavLink>

          <NavLink
            to="/clients"
            className={({ isActive }) =>
              `nav-link text-white sidebar-link ${isActive ? 'active-link' : ''}`
            }
          >
            Clients
          </NavLink>

          <NavLink
            to="/pipeline"
            className={({ isActive }) =>
              `nav-link text-white sidebar-link ${isActive ? 'active-link' : ''}`
            }
          >
            Pipeline
          </NavLink>

          <NavLink
            to="/invoices"
            className={({ isActive }) =>
              `nav-link text-white sidebar-link ${isActive ? 'active-link' : ''}`
            }
          >
            Invoices
          </NavLink>

          <NavLink
            to="/notifications"
            className={({ isActive }) =>
              `nav-link text-white sidebar-link d-flex justify-content-between align-items-center ${isActive ? 'active-link' : ''}`
            }
          >
            <span>Notifications</span>
            {unreadCount > 0 && (
              <span className="badge badge-danger">{unreadCount}</span>
            )}
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `nav-link text-white sidebar-link ${isActive ? 'active-link' : ''}`
            }
          >
            Settings
          </NavLink>
        </nav>
      </div>

      <button className="btn btn-outline-light mt-auto w-100" onClick={handleLogout}>
        Logout
      </button>
    </div>
  )
}

export default Sidebar