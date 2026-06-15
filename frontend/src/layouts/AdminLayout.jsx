import { NavLink, useNavigate } from 'react-router-dom'
import { getUser, logoutUser } from '../services/authService'

function AdminLayout({ children }) {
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
      ? `${baseClass} bg-white text-danger shadow-sm`
      : `${baseClass} text-white`
  }

  return (
    <div className="container-fluid px-0">
      <div className="row g-0 min-vh-100">
        <aside className="col-12 col-lg-3 col-xl-2 bg-danger text-white p-4 d-flex flex-column shadow">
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

            <p className="mb-0 text-white-50">
              Panel Administrador
            </p>
          </div>

          <nav className="flex-grow-1">
            <NavLink
              to="/admin/dashboard"
              className={getLinkClass}
            >
              Inicio
            </NavLink>

            <NavLink
              to="/admin/users"
              className={getLinkClass}
            >
              Gestión de Usuarios
            </NavLink>

            <NavLink
              to="/admin/sports"
              className={getLinkClass}
            >
              Gestión de Deportes
            </NavLink>

            <NavLink
              to="/admin/roles"
              className={getLinkClass}
            >
              Roles del Sistema
            </NavLink>

            <NavLink
              to="/admin/reports"
              className={getLinkClass}
            >
              Reportes
            </NavLink>

            <NavLink
              to="/profile"
              className={getLinkClass}
            >
              Mi Perfil
            </NavLink>
          </nav>

          <div className="border-top pt-3 mt-4">
            <div className="bg-white bg-opacity-25 rounded p-3 mb-3">
              <strong className="d-block">
                {user?.full_name || 'Administrador SportClub'}
              </strong>

              <small className="text-white-50 text-break">
                {user?.email || 'Sin correo registrado'}
              </small>
            </div>

            <button
              type="button"
              className="btn btn-light text-danger fw-semibold w-100"
              onClick={handleLogout}
            >
              Cerrar Sesión
            </button>
          </div>
        </aside>

        <main className="col-12 col-lg-9 col-xl-10 bg-light p-3 p-md-4">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AdminLayout