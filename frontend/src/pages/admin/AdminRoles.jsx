import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { getUsers } from '../../services/userService'

function AdminRoles() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const loadUsers = async () => {
    try {
      setLoading(true)

      const data = await getUsers()
      setUsers(Array.isArray(data) ? data : [])
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const roleInformation = [
    {
      role: 'user',
      title: 'Usuario',
      description:
        'Acceso a clases disponibles, reservas y perfil personal.',
      colorClass: 'primary',
    },
    {
      role: 'coach',
      title: 'Coach',
      description:
        'Acceso a alumnos, clases asignadas y perfil personal.',
      colorClass: 'success',
    },
    {
      role: 'admin',
      title: 'Administrador',
      description:
        'Acceso a gestión de usuarios, roles y reportes del sistema.',
      colorClass: 'danger',
    },
  ]

  const getUsersByRole = (role) => {
    return users.filter((user) => user.role === role)
  }

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <h1 className="text-danger fw-bold">
            Roles del Sistema
          </h1>

          <p className="text-muted fs-5 mb-0">
            Revisa los permisos y usuarios asociados a cada rol.
          </p>
        </div>
      </section>

      {loading ? (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-5 text-center">
            <div
              className="spinner-border text-danger"
              role="status"
            >
              <span className="visually-hidden">
                Cargando...
              </span>
            </div>

            <p className="text-muted mt-3 mb-0">
              Cargando información de roles...
            </p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {roleInformation.map((roleItem) => {
            const roleUsers = getUsersByRole(roleItem.role)

            return (
              <div
                className="col-12 col-xl-4"
                key={roleItem.role}
              >
                <div className="card border-0 shadow-sm rounded-4 h-100">
                  <div
                    className={`card-header bg-${roleItem.colorClass} text-white border-0 p-4`}
                  >
                    <div className="d-flex justify-content-between align-items-center gap-3">
                      <div>
                        <h3 className="fw-bold mb-1">
                          {roleItem.title}
                        </h3>

                        <p className="mb-0 text-white-50">
                          {roleUsers.length} usuarios
                        </p>
                      </div>

                      <span className="badge bg-white text-dark fs-5">
                        {roleUsers.length}
                      </span>
                    </div>
                  </div>

                  <div className="card-body p-4">
                    <p className="text-muted">
                      {roleItem.description}
                    </p>

                    <h5 className="fw-bold mt-4 mb-3">
                      Usuarios asociados
                    </h5>

                    {roleUsers.length === 0 ? (
                      <div
                        className={`alert alert-${roleItem.colorClass} mb-0`}
                      >
                        No hay usuarios asociados a este rol.
                      </div>
                    ) : (
                      <div className="list-group list-group-flush">
                        {roleUsers.map((user) => (
                          <div
                            className="list-group-item px-0"
                            key={user.id}
                          >
                            <strong className="d-block">
                              {user.full_name || 'Sin nombre'}
                            </strong>

                            <small className="text-muted text-break">
                              {user.email}
                            </small>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default AdminRoles