import { useState } from 'react'
import Swal from 'sweetalert2'
import {
  cancelReservation,
  getReservations,
} from '../../services/reservationService'

function UserReservations() {
  const [reservations, setReservations] = useState(
    getReservations(),
  )

  const handleCancel = async (reservation) => {
    const confirmation = await Swal.fire({
      title: '¿Cancelar reserva?',
      text: `Se cancelará la reserva de ${reservation.name}.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, cancelar',
      cancelButtonText: 'Volver',
      confirmButtonColor: '#0d6efd',
    })

    if (!confirmation.isConfirmed) {
      return
    }

    const updatedReservations = cancelReservation(
      reservation.id,
    )

    setReservations(updatedReservations)

    Swal.fire({
      title: 'Reserva cancelada',
      text: 'La clase fue eliminada de tus reservas.',
      icon: 'success',
      confirmButtonText: 'Aceptar',
    })
  }

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <h1 className="text-primary fw-bold">Mis Reservas</h1>

          <p className="text-muted fs-5 mb-0">
            Consulta tus clases reservadas, horarios y coaches.
          </p>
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
              <h2 className="text-primary fw-bold">Semana</h2>
              <p className="text-muted mb-0">
                Planificación actual
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 border-start border-primary border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-primary fw-bold">Activas</h2>
              <p className="text-muted mb-0">
                Estado de reservas
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <h3 className="fw-bold mb-1">Reservas Activas</h3>

          <p className="text-muted mb-4">
            Clases que tienes programadas durante la semana.
          </p>

          {reservations.length === 0 ? (
            <div className="alert alert-primary mb-0">
              No tienes reservas activas. Ingresa a Clases
              Disponibles para reservar una actividad.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-primary">
                  <tr>
                    <th>Clase</th>
                    <th>Día</th>
                    <th>Inicio</th>
                    <th>Término</th>
                    <th>Coach</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {reservations.map((reservation) => (
                    <tr key={reservation.id}>
                      <td>{reservation.name}</td>
                      <td>{reservation.day}</td>
                      <td>{reservation.startTime}</td>
                      <td>{reservation.endTime}</td>
                      <td>{reservation.coach}</td>

                      <td>
                        <span className="badge bg-primary">
                          Reservada
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleCancel(reservation)}
                        >
                          Cancelar
                        </button>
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

export default UserReservations