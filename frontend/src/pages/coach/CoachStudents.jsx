import { useMemo, useState } from 'react'

function CoachStudents() {
  const [searchTerm, setSearchTerm] = useState('')

  const students = [
    {
      id: 1,
      fullName: 'María López',
      email: 'maria@demo.cl',
      className: 'Entrenamiento Funcional',
      status: 'Activo',
    },
    {
      id: 2,
      fullName: 'Carlos Rojas',
      email: 'carlos@demo.cl',
      className: 'Cardio HIIT',
      status: 'Activo',
    },
    {
      id: 3,
      fullName: 'Fernanda Soto',
      email: 'fernanda@demo.cl',
      className: 'Entrenamiento Funcional',
      status: 'Pendiente',
    },
    {
      id: 4,
      fullName: 'Diego Pérez',
      email: 'diego@demo.cl',
      className: 'Cardio HIIT',
      status: 'Activo',
    },
  ]

  const filteredStudents = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase()

    return students.filter((student) => {
      return (
        student.fullName.toLowerCase().includes(normalizedSearch) ||
        student.email.toLowerCase().includes(normalizedSearch) ||
        student.className.toLowerCase().includes(normalizedSearch)
      )
    })
  }, [searchTerm])

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <h1 className="text-success fw-bold">
            Mis Alumnos
          </h1>

          <p className="text-muted fs-5 mb-0">
            Consulta los alumnos inscritos en tus actividades.
          </p>
        </div>
      </section>

      <section className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <div className="row align-items-center g-3 mb-4">
            <div className="col-md-8">
              <h3 className="fw-bold mb-1">
                Listado de alumnos
              </h3>

              <p className="text-muted mb-0">
                Total de alumnos: {filteredStudents.length}
              </p>
            </div>

            <div className="col-md-4">
              <input
                type="search"
                className="form-control"
                placeholder="Buscar alumno..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />
            </div>
          </div>

          {filteredStudents.length === 0 ? (
            <div className="alert alert-success mb-0">
              No se encontraron alumnos.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-success">
                  <tr>
                    <th>ID</th>
                    <th>Alumno</th>
                    <th>Correo</th>
                    <th>Clase</th>
                    <th>Estado</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.fullName}</td>
                      <td>{student.email}</td>
                      <td>{student.className}</td>

                      <td>
                        <span
                          className={
                            student.status === 'Activo'
                              ? 'badge bg-success'
                              : 'badge bg-warning text-dark'
                          }
                        >
                          {student.status}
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

export default CoachStudents