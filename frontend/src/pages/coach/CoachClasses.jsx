function CoachClasses() {
  const classes = [
    {
      id: 1,
      name: 'Entrenamiento Funcional',
      description:
        'Ejercicios de fuerza, resistencia y movilidad.',
      day: 'Lunes',
      startTime: '18:00',
      endTime: '19:00',
      students: 12,
      capacity: 20,
      status: 'Activa',
    },
    {
      id: 2,
      name: 'Cardio HIIT',
      description:
        'Entrenamiento cardiovascular de alta intensidad.',
      day: 'Viernes',
      startTime: '17:30',
      endTime: '18:30',
      students: 9,
      capacity: 18,
      status: 'Activa',
    },
  ]

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <h1 className="text-success fw-bold">
            Mis Clases
          </h1>

          <p className="text-muted fs-5 mb-0">
            Revisa las actividades deportivas que tienes asignadas.
          </p>
        </div>
      </section>

      <div className="row g-4">
        {classes.map((sportClass) => {
          const occupancyPercentage =
            (sportClass.students / sportClass.capacity) * 100

          return (
            <div className="col-md-6" key={sportClass.id}>
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                    <h4 className="fw-bold mb-0">
                      {sportClass.name}
                    </h4>

                    <span className="badge bg-success">
                      {sportClass.status}
                    </span>
                  </div>

                  <p className="text-muted">
                    {sportClass.description}
                  </p>

                  <p className="mb-1">
                    <strong>Día:</strong> {sportClass.day}
                  </p>

                  <p className="mb-1">
                    <strong>Horario:</strong>{' '}
                    {sportClass.startTime} a {sportClass.endTime}
                  </p>

                  <p className="mb-3">
                    <strong>Alumnos:</strong>{' '}
                    {sportClass.students} de {sportClass.capacity}
                  </p>

                  <div
                    className="progress"
                    role="progressbar"
                    aria-label="Ocupación de la clase"
                    aria-valuenow={occupancyPercentage}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="progress-bar bg-success"
                      style={{
                        width: `${occupancyPercentage}%`,
                      }}
                    >
                      {Math.round(occupancyPercentage)}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CoachClasses