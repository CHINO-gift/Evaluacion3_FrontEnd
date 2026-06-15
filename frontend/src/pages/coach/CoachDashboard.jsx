import { Link } from 'react-router-dom'
import { getUser } from '../../services/authService'

function CoachDashboard() {
  const user = getUser()

  const students = [
    {
      id: 1,
      fullName: 'María López',
      className: 'Entrenamiento Funcional',
      status: 'Activo',
    },
    {
      id: 2,
      fullName: 'Carlos Rojas',
      className: 'Cardio HIIT',
      status: 'Activo',
    },
    {
      id: 3,
      fullName: 'Fernanda Soto',
      className: 'Entrenamiento Funcional',
      status: 'Pendiente',
    },
  ]

  const classes = [
    {
      id: 1,
      name: 'Entrenamiento Funcional',
      day: 'Lunes',
      startTime: '18:00',
      students: 12,
    },
    {
      id: 2,
      name: 'Cardio HIIT',
      day: 'Viernes',
      startTime: '17:30',
      students: 9,
    },
  ]

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h1 className="text-success fw-bold">
                Bienvenido a SportClub
              </h1>

              <p className="text-muted fs-5">
                Hola, {user?.full_name || user?.email}. Revisa tus
                clases asignadas y los alumnos inscritos.
              </p>

              <span className="badge bg-success px-3 py-2">
                Coach
              </span>
            </div>

            <div className="col-md-4 text-center mt-4 mt-md-0">
              <img
                src="/assets/coach.png"
                alt="Coach SportClub"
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
          <div className="card border-0 border-start border-success border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-success fw-bold">
                {students.length}
              </h2>

              <p className="text-muted mb-0">
                Alumnos registrados
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 border-start border-success border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-success fw-bold">
                {classes.length}
              </h2>

              <p className="text-muted mb-0">
                Clases asignadas
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 border-start border-success border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-success fw-bold">Activo</h2>

              <p className="text-muted mb-0">
                Estado del coach
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3">
                Próxima clase
              </h4>

              <p className="mb-1">
                <strong>Actividad:</strong> {classes[0].name}
              </p>

              <p className="mb-1">
                <strong>Día:</strong> {classes[0].day}
              </p>

              <p className="mb-1">
                <strong>Hora:</strong> {classes[0].startTime}
              </p>

              <p className="mb-3">
                <strong>Alumnos:</strong> {classes[0].students}
              </p>

              <Link
                to="/coach/classes"
                className="btn btn-success"
              >
                Ver mis clases
              </Link>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3">
                Alumnos recientes
              </h4>

              {students.slice(0, 3).map((student) => (
                <p className="mb-2" key={student.id}>
                  <strong>{student.fullName}</strong> —{' '}
                  {student.className}
                </p>
              ))}

              <Link
                to="/coach/students"
                className="btn btn-outline-success mt-2"
              >
                Ver alumnos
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
                Resumen de clases
              </h3>

              <p className="text-muted mb-0">
                Actividades actualmente asignadas al coach.
              </p>
            </div>

            <Link
              to="/coach/classes"
              className="btn btn-success"
            >
              Revisar clases
            </Link>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-success">
                <tr>
                  <th>Actividad</th>
                  <th>Día</th>
                  <th>Horario</th>
                  <th>Alumnos</th>
                  <th>Estado</th>
                </tr>
              </thead>

              <tbody>
                {classes.map((sportClass) => (
                  <tr key={sportClass.id}>
                    <td>{sportClass.name}</td>
                    <td>{sportClass.day}</td>
                    <td>{sportClass.startTime}</td>
                    <td>{sportClass.students}</td>

                    <td>
                      <span className="badge bg-success">
                        Activa
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CoachDashboard