import { useState } from 'react'
import Swal from 'sweetalert2'
import {
  getAvailableClasses,
  getReservations,
  reserveClass,
} from '../../services/reservationService'

function UserClasses() {
  const classes = getAvailableClasses()

  const [reservedIds, setReservedIds] = useState(
    getReservations().map((reservation) => reservation.id),
  )

  const handleReserve = async (selectedClass) => {
    const confirmation = await Swal.fire({
      title: '¿Reservar esta clase?',
      text: `${selectedClass.name} - ${selectedClass.day} a las ${selectedClass.startTime}`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, reservar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#0d6efd',
    })

    if (!confirmation.isConfirmed) {
      return
    }

    const wasReserved = reserveClass(selectedClass)

    if (!wasReserved) {
      Swal.fire({
        title: 'Clase ya reservada',
        text: 'Esta clase ya se encuentra en tus reservas.',
        icon: 'info',
        confirmButtonText: 'Aceptar',
      })

      return
    }

    setReservedIds((currentIds) => [
      ...currentIds,
      selectedClass.id,
    ])

    Swal.fire({
      title: 'Reserva realizada',
      text: 'La clase fue agregada a tus reservas.',
      icon: 'success',
      confirmButtonText: 'Aceptar',
    })
  }

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <h1 className="text-primary fw-bold">
            Clases Disponibles
          </h1>

          <p className="text-muted fs-5 mb-0">
            Revisa los horarios, coaches y cupos antes de realizar
            una reserva.
          </p>
        </div>
      </section>

      <div className="row g-4">
        {classes.map((sportClass) => {
          const isReserved = reservedIds.includes(sportClass.id)

          return (
            <div
              className="col-md-6 col-xl-4"
              key={sportClass.id}
            >
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                    <h4 className="fw-bold mb-0">
                      {sportClass.name}
                    </h4>

                    <span className="badge bg-primary">
                      {sportClass.availableSpots} cupos
                    </span>
                  </div>

                  <p className="text-muted">
                    {sportClass.description}
                  </p>

                  <p className="mb-1">
                    <strong>Coach:</strong> {sportClass.coach}
                  </p>

                  <p className="mb-1">
                    <strong>Día:</strong> {sportClass.day}
                  </p>

                  <p className="mb-4">
                    <strong>Horario:</strong>{' '}
                    {sportClass.startTime} a {sportClass.endTime}
                  </p>

                  <button
                    type="button"
                    className={
                      isReserved
                        ? 'btn btn-secondary w-100 mt-auto'
                        : 'btn btn-primary w-100 mt-auto'
                    }
                    disabled={isReserved}
                    onClick={() => handleReserve(sportClass)}
                  >
                    {isReserved
                      ? 'Clase reservada'
                      : 'Reservar clase'}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default UserClasses