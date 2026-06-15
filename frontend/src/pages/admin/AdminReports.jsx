import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { getUsers } from '../../services/userService'

function AdminReports() {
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

  const userCount = users.filter(
    (user) => user.role === 'user',
  ).length

  const coachCount = users.filter(
    (user) => user.role === 'coach',
  ).length

  const adminCount = users.filter(
    (user) => user.role === 'admin',
  ).length

  const usersWithBirthDate = users.filter(
    (user) => user.birth_date,
  ).length

  const getPercentage = (amount) => {
    if (users.length === 0) {
      return 0
    }

    return Math.round((amount / users.length) * 100)
  }

  const formatBirthDate = (birthDate) => {
    if (!birthDate) {
      return 'No registrada'
    }

    return new Date(`${birthDate}T00:00:00`).toLocaleDateString(
      'es-CL',
    )
  }

  const getRoleText = (role) => {
    if (role === 'admin') {
      return 'Administrador'
    }

    if (role === 'coach') {
      return 'Coach'
    }

    return 'Usuario'
  }

  const getRoleClass = (role) => {
    if (role === 'admin') {
      return 'bg-danger'
    }

    if (role === 'coach') {
      return 'bg-success'
    }

    return 'bg-primary'
  }

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <h1 className="text-danger fw-bold">
            Reportes
          </h1>

          <p className="text-muted fs-5 mb-0">
            Resumen general de los usuarios registrados en SportClub.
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
              Generando reporte...
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="row g-4 mb-4">
            <div className="col-sm-6 col-xl-3">
              <div className="card border-0 border-start border-danger border-5 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h2 className="text-danger fw-bold">
                    {users.length}
                  </h2>

                  <p className="text-muted mb-0">
                    Total registrados
                  </p>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-xl-3">
              <div className="card border-0 border-start border-primary border-5 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h2 className="text-primary fw-bold">
                    {userCount}
                  </h2>

                  <p className="text-muted mb-0">
                    Usuarios
                  </p>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-xl-3">
              <div className="card border-0 border-start border-success border-5 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h2 className="text-success fw-bold">
                    {coachCount}
                  </h2>

                  <p className="text-muted mb-0">
                    Coaches
                  </p>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-xl-3">
              <div className="card border-0 border-start border-danger border-5 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h2 className="text-danger fw-bold">
                    {adminCount}
                  </h2>

                  <p className="text-muted mb-0">
                    Administradores
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-lg-7">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4">
                  <h3 className="fw-bold mb-4">
                    Distribución por rol
                  </h3>

                  <div className="mb-4">
                    <div className="d-flex justify-content-between mb-2">
                      <span>Usuarios</span>
                      <strong>
                        {getPercentage(userCount)}%
                      </strong>
                    </div>

                    <div className="progress">
                      <div
                        className="progress-bar bg-primary"
                        style={{
                          width: `${getPercentage(userCount)}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="d-flex justify-content-between mb-2">
                      <span>Coaches</span>
                      <strong>
                        {getPercentage(coachCount)}%
                      </strong>
                    </div>

                    <div className="progress">
                      <div
                        className="progress-bar bg-success"
                        style={{
                          width: `${getPercentage(coachCount)}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Administradores</span>
                      <strong>
                        {getPercentage(adminCount)}%
                      </strong>
                    </div>

                    <div className="progress">
                      <div
                        className="progress-bar bg-danger"
                        style={{
                          width: `${getPercentage(adminCount)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4">
                  <h3 className="fw-bold mb-4">
                    Estado de los datos
                  </h3>

                  <p className="mb-3">
                    <strong>Perfiles registrados:</strong>{' '}
                    {users.length}
                  </p>

                  <p className="mb-3">
                    <strong>Con fecha de nacimiento:</strong>{' '}
                    {usersWithBirthDate}
                  </p>

                  <p className="mb-3">
                    <strong>Sin fecha de nacimiento:</strong>{' '}
                    {users.length - usersWithBirthDate}
                  </p>

                  <p className="mb-0">
                    <strong>Roles activos:</strong> 3
                  </p>
                </div>
              </div>
            </div>
          </div>

          <section className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h3 className="fw-bold mb-1">
                Detalle de usuarios
              </h3>

              <p className="text-muted mb-4">
                Información general utilizada para generar el reporte.
              </p>

              {users.length === 0 ? (
                <div className="alert alert-danger mb-0">
                  No hay información disponible.
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-danger">
                      <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Rol</th>
                        <th>Fecha de nacimiento</th>
                      </tr>
                    </thead>

                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.id}</td>

                          <td>
                            {user.full_name || 'Sin nombre'}
                          </td>

                          <td>{user.email}</td>

                          <td>
                            <span
                              className={`badge ${getRoleClass(
                                user.role,
                              )}`}
                            >
                              {getRoleText(user.role)}
                            </span>
                          </td>

                          <td>
                            {formatBirthDate(user.birth_date)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

export default AdminReports