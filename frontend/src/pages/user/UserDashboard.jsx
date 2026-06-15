import { Link } from 'react-router-dom'
import { getUser } from '../../services/authService'
import {
  getAvailableClasses,
  getReservations,
} from '../../services/reservationService'

function UserDashboard() {
  const user = getUser()
  const reservations = getReservations()
  const availableClasses = getAvailableClasses()

  const nextReservation = reservations[0]

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h1 className="text-primary fw-bold">
                Bienvenido a SportClub
              </h1>

              <p className="text-muted fs-5">
                Hola, {user?.full_name || user?.email}. Revisa tus
                reservas, consulta clases disponibles y mantén
                actualizada tu información personal.
              </p>

              <span className="badge bg-primary px-3 py-2">
                Usuario
              </span>
            </div>

            <div className="col-md-4 text-center mt-4 mt-md-0">
              <img
                src="/assets/usuario.png"
                alt="Usuario SportClub"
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
        <div className="col-md-4">
          <div className="card border-0 border-start border-primary border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-primary fw-bold">
                {reservations.length}
              </h2>
              <p className="text-muted mb-0">Reservas activas</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 border-start border-primary border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-primary fw-bold">
                {availableClasses.length}
              </h2>
              <p className="text-muted mb-0">Clases disponibles</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 border-start border-primary border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-primary fw-bold">Activo</h2>
              <p className="text-muted mb-0">Estado de cuenta</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3">Próxima clase</h4>

              {nextReservation ? (
                <>
                  <p className="mb-1">
                    <strong>Clase:</strong> {nextReservation.name}
                  </p>

                  <p className="mb-1">
                    <strong>Día:</strong> {nextReservation.day}
                  </p>

                  <p className="mb-1">
                    <strong>Horario:</strong>{' '}
                    {nextReservation.startTime} a{' '}
                    {nextReservation.endTime}
                  </p>

                  <p className="mb-3">
                    <strong>Coach:</strong> {nextReservation.coach}
                  </p>
                </>
              ) : (
                <p className="text-muted">
                  Todavía no tienes clases reservadas.
                </p>
              )}

              <Link
                to="/user/reservations"
                className="btn btn-primary"
              >
                Ver mis reservas
              </Link>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3">
                Clases recomendadas
              </h4>

              {availableClasses.slice(0, 3).map((sportClass) => (
                <p className="mb-2" key={sportClass.id}>
                  <strong>{sportClass.name}</strong> —{' '}
                  {sportClass.day}, {sportClass.startTime}
                </p>
              ))}

              <Link
                to="/user/classes"
                className="btn btn-outline-primary mt-2"
              >
                Explorar clases
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
            <div>
              <h3 className="fw-bold mb-1">
                Resumen de actividad
              </h3>

              <p className="text-muted mb-0">
                Información de tus reservas actuales.
              </p>
            </div>

            <Link to="/user/classes" className="btn btn-primary">
              Nueva reserva
            </Link>
          </div>

          {reservations.length === 0 ? (
            <div className="alert alert-primary mb-0">
              No tienes reservas activas.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-primary">
                  <tr>
                    <th>Actividad</th>
                    <th>Día</th>
                    <th>Horario</th>
                    <th>Coach</th>
                    <th>Estado</th>
                  </tr>
                </thead>

                <tbody>
                  {reservations.map((reservation) => (
                    <tr key={reservation.id}>
                      <td>{reservation.name}</td>
                      <td>{reservation.day}</td>

                      <td>
                        {reservation.startTime} a{' '}
                        {reservation.endTime}
                      </td>

                      <td>{reservation.coach}</td>

                      <td>
                        <span className="badge bg-primary">
                          Reservada
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default UserDashboard