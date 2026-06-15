import { Link } from 'react-router-dom'

function Home() {
  const pageStyle = {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
  }

  const presentationStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0d6efd 0%, #084298 100%)',
  }

  const logoStyle = {
    width: '120px',
    height: '120px',
    objectFit: 'contain',
  }

  return (
    <main style={pageStyle}>
      <div className="container-fluid px-0">
        <div className="row g-0 min-vh-100">
          <section
            className="col-lg-6 d-flex align-items-center text-white"
            style={presentationStyle}
          >
            <div className="px-4 px-md-5 py-5 w-100">
              <div className="mx-auto" style={{ maxWidth: '650px' }}>
                <span className="badge bg-light text-primary rounded-pill px-3 py-2 mb-4">
                  Bienvenido a SportClub
                </span>

                <h1 className="display-3 fw-bold mb-4">
                  Tu mejor versión comienza hoy
                </h1>

                <p className="fs-5 lh-lg mb-4 text-white">
                  Entrena, reserva tus clases y forma parte de una
                  comunidad enfocada en el bienestar, la disciplina y
                  el progreso personal.
                </p>

                <div className="d-flex flex-column flex-sm-row gap-3">
                  <Link
                    to="/login"
                    className="btn btn-light text-primary btn-lg fw-semibold px-4"
                  >
                    Iniciar sesión
                  </Link>

                  <Link
                    to="/register"
                    className="btn btn-outline-light btn-lg fw-semibold px-4"
                  >
                    Crear cuenta
                  </Link>
                </div>

                <p className="mt-4 mb-0 text-white">
                  Accede a tus clases, reservas y perfil desde un solo
                  lugar.
                </p>
              </div>
            </div>
          </section>

          <section className="col-lg-6 d-flex align-items-center bg-light">
            <div className="px-4 px-md-5 py-5 w-100">
              <div
                className="card border-0 shadow-lg rounded-4 mx-auto"
                style={{ maxWidth: '700px' }}
              >
                <div className="card-body p-4 p-md-5 text-center">
                  <img
                    src="/assets/logo.png"
                    alt="Logo SportClub"
                    style={logoStyle}
                    className="mb-3"
                  />

                  <h2 className="text-primary fw-bold">
                    SportClub
                  </h2>

                  <p className="text-secondary mb-4">
                    Un espacio diseñado para organizar tus
                    entrenamientos, revisar actividades disponibles y
                    mantenerte conectado con tu club.
                  </p>

                  <div className="row g-3">
                    <div className="col-sm-6">
                      <div className="bg-light border-start border-primary border-4 rounded-3 p-3 h-100">
                        <strong className="d-block text-primary">
                          Clases
                        </strong>

                        <small className="text-secondary">
                          Actividades variadas
                        </small>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div className="bg-light border-start border-primary border-4 rounded-3 p-3 h-100">
                        <strong className="d-block text-primary">
                          Reservas
                        </strong>

                        <small className="text-secondary">
                          Horarios disponibles
                        </small>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div className="bg-light border-start border-success border-4 rounded-3 p-3 h-100">
                        <strong className="d-block text-success">
                          Entrenadores
                        </strong>

                        <small className="text-secondary">
                          Apoyo profesional
                        </small>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div className="bg-light border-start border-danger border-4 rounded-3 p-3 h-100">
                        <strong className="d-block text-danger">
                          Comunidad
                        </strong>

                        <small className="text-secondary">
                          Progreso constante
                        </small>
                      </div>
                    </div>
                  </div>

                  <div className="border-top mt-4 pt-4">
                    <p className="text-secondary mb-3">
                      ¿Ya formas parte de SportClub?
                    </p>

                    <Link
                      to="/login"
                      className="btn btn-primary w-100"
                    >
                      Acceder a mi cuenta
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default Home