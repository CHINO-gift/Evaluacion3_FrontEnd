import { Link } from 'react-router-dom'
import { getUser } from '../../services/authService'

function AdminDashboard() {
  const user = getUser()

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h1 className="text-danger fw-bold">
                Bienvenido a SportClub
              </h1>

              <p className="text-muted fs-5">
                Hola, {user?.full_name || user?.email}. Desde este
                panel puedes administrar los usuarios, deportes y
                accesos del sistema.
              </p>

              <span className="badge bg-danger px-3 py-2">
                Administrador
              </span>
            </div>

            <div className="col-md-4 text-center mt-4 mt-md-0">
              <img
                src="/assets/admin.png"
                alt="Administrador SportClub"
                style={{
                  width: '150px',
                  height: '150px',
                  objectFit: 'contain',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="row g-4 mb-4">
        <div className="col-md-6 col-xl-3">
          <div className="card border-danger shadow-sm rounded-4 h-100">
            <div className="card-body p-4 d-flex flex-column">
              <h4 className="fw-bold">
                Gestión de Usuarios
              </h4>

              <p className="text-muted flex-grow-1">
                Crear, editar, listar y eliminar usuarios.
              </p>

              <Link
                to="/admin/users"
                className="btn btn-danger"
              >
                Ir a usuarios
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-xl-3">
          <div className="card border-danger shadow-sm rounded-4 h-100">
            <div className="card-body p-4 d-flex flex-column">
              <h4 className="fw-bold">
                Gestión de Deportes
              </h4>

              <p className="text-muted flex-grow-1">
                Crear, editar, eliminar y cambiar el estado de los
                deportes.
              </p>

              <Link
                to="/admin/sports"
                className="btn btn-danger"
              >
                Ir a deportes
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4 d-flex flex-column">
              <h4 className="fw-bold">
                Roles del Sistema
              </h4>

              <p className="text-muted flex-grow-1">
                Revisa los usuarios asociados a cada rol.
              </p>

              <Link
                to="/admin/roles"
                className="btn btn-outline-danger"
              >
                Ver roles
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4 d-flex flex-column">
              <h4 className="fw-bold">
                Reportes
              </h4>

              <p className="text-muted flex-grow-1">
                Consulta estadísticas generales del sistema.
              </p>

              <Link
                to="/admin/reports"
                className="btn btn-outline-danger"
              >
                Ver reportes
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <h3 className="fw-bold mb-4">
            Estado del sistema
          </h3>

          <div className="row g-3">
            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <strong className="d-block text-danger">
                  Backend
                </strong>

                <span className="text-muted">
                  Conectado
                </span>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <strong className="d-block text-danger">
                  Rutas privadas
                </strong>

                <span className="text-muted">
                  Protegidas según rol
                </span>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <strong className="d-block text-danger">
                  Módulos administrativos
                </strong>

                <span className="text-muted">
                  Usuarios, deportes, roles y reportes
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AdminDashboard