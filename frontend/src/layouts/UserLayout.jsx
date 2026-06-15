import { NavLink, useNavigate } from 'react-router-dom'
import { getUser, logoutUser } from '../services/authService'

function UserLayout({ children }) {
  const navigate = useNavigate()
  const user = getUser()

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  const getLinkClass = ({ isActive }) => {
    const baseClass =
      'd-block text-decoration-none rounded px-3 py-2 mb-2 fw-semibold'

    return isActive
      ? `${baseClass} bg-white text-primary shadow-sm`
      : `${baseClass} text-white`
  }

  return (
    <div className="d-flex flex-column flex-lg-row min-vh-100 bg-light">
      <aside
        className="bg-primary text-white p-4 d-flex flex-column shadow"
        style={{ minWidth: '250px' }}
      >
        <div className="text-center border-bottom pb-4 mb-4">
          <img
            src="/assets/logo.png"
            alt="Logo SportClub"
            className="bg-white rounded-circle p-2 mb-2"
            style={{
              width: '80px',
              height: '80px',
              objectFit: 'contain',
            }}
          />

          <h2 className="fw-bold mb-1">SportClub</h2>
          <p className="mb-0 text-white-50">Panel Usuario</p>
        </div>

        <nav className="flex-grow-1">
          <NavLink to="/user/dashboard" className={getLinkClass}>
            Inicio
          </NavLink>

          <NavLink to="/user/reservations" className={getLinkClass}>
            Mis Reservas
          </NavLink>

          <NavLink to="/user/classes" className={getLinkClass}>
            Clases Disponibles
          </NavLink>

          <NavLink to="/profile" className={getLinkClass}>
            Mi Perfil
          </NavLink>
        </nav>

        <div className="border-top pt-3 mt-4">
          <div className="bg-white bg-opacity-25 rounded p-3 mb-3">
            <strong className="d-block">
              {user?.full_name || 'Usuario SportClub'}
            </strong>

            <small className="text-white-50">
              {user?.email || 'Sin correo registrado'}
            </small>
          </div>

          <button
            type="button"
            className="btn btn-light text-primary fw-semibold w-100"
            onClick={handleLogout}
          >
            Cerrar Sesión
          </button>
        </div>
      </aside>

      <main className="flex-grow-1 p-3 p-md-4 overflow-auto">
        {children}
      </main>
    </div>
  )
}

export default UserLayout