import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Alert,
  Button,
  Card,
  Form,
  Spinner,
} from 'react-bootstrap'
import { loginUser } from '../services/authService'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Debe completar todos los campos')
      return
    }

    try {
      setLoading(true)

      const user = await loginUser(email.trim(), password)

      if (user.role === 'admin') {
        navigate('/admin/dashboard')
        return
      }

      if (user.role === 'coach') {
        navigate('/coach/dashboard')
        return
      }

      navigate('/user/dashboard')
    } catch (loginError) {
      setError(loginError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      className="d-flex align-items-center min-vh-100 py-5"
      style={{
        background:
          'linear-gradient(135deg, #0d6efd 0%, #084298 100%)',
      }}
    >
      <div className="container">
        <Card
          className="border-0 shadow-lg rounded-4 overflow-hidden mx-auto"
          style={{ maxWidth: '1000px' }}
        >
          <div className="row g-0">
            <div className="col-lg-5 d-none d-lg-flex bg-primary text-white">
              <div className="p-5 d-flex flex-column justify-content-center">
                <img
                  src="/assets/logo.png"
                  alt="Logo SportClub"
                  className="bg-white rounded-circle p-3 mb-4"
                  style={{
                    width: '110px',
                    height: '110px',
                    objectFit: 'contain',
                  }}
                />

                <h1 className="fw-bold mb-3">
                  Bienvenido a SportClub
                </h1>

                <p className="fs-5 mb-4">
                  Accede a tus clases, reservas y herramientas según
                  tu rol dentro del club.
                </p>

                <div className="border-top border-light pt-4">
                  <p className="mb-2">
                    Usuario, Coach y Administrador
                  </p>

                  <p className="mb-0 text-white-50">
                    Una experiencia personalizada para cada perfil.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <Card.Body className="p-4 p-md-5">
                <div className="text-center mb-4">
                  <img
                    src="/assets/logo.png"
                    alt="SportClub"
                    className="d-lg-none mb-3"
                    style={{
                      width: '90px',
                      height: '90px',
                      objectFit: 'contain',
                    }}
                  />

                  <h2 className="text-primary fw-bold mb-2">
                    Iniciar Sesión
                  </h2>

                  <p className="text-muted mb-0">
                    Ingresa tus datos para acceder al sistema
                  </p>
                </div>

                {error && (
                  <Alert variant="danger">
                    {error}
                  </Alert>
                )}

                <Form onSubmit={handleLogin}>
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold">
                      Correo electrónico
                    </Form.Label>

                    <Form.Control
                      type="email"
                      size="lg"
                      placeholder="ejemplo@correo.cl"
                      value={email}
                      onChange={(event) =>
                        setEmail(event.target.value)
                      }
                      disabled={loading}
                      autoComplete="email"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold">
                      Contraseña
                    </Form.Label>

                    <Form.Control
                      type="password"
                      size="lg"
                      placeholder="Ingrese su contraseña"
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      disabled={loading}
                      autoComplete="current-password"
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-100 fw-semibold"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner
                          animation="border"
                          size="sm"
                          className="me-2"
                        />
                        Ingresando...
                      </>
                    ) : (
                      'Iniciar Sesión'
                    )}
                  </Button>
                </Form>

                <div className="bg-light rounded-3 p-3 mt-4">
                  <p className="fw-bold text-primary mb-2">
                    Usuarios de prueba
                  </p>

                  <small className="d-block text-muted">
                    Usuario: user1@demo.cl / 12345678
                  </small>

                  <small className="d-block text-muted">
                    Coach: coach1@demo.cl / 12345678
                  </small>

                  <small className="d-block text-muted">
                    Admin: admin1@demo.cl / 12345678
                  </small>
                </div>

                <div className="text-center mt-4">
                  <p className="mb-2">
                    ¿No tienes una cuenta?{' '}
                    <Link
                      to="/register"
                      className="fw-semibold text-decoration-none"
                    >
                      Regístrate aquí
                    </Link>
                  </p>

                  <Link
                    to="/"
                    className="text-muted text-decoration-none"
                  >
                    Volver al inicio
                  </Link>
                </div>
              </Card.Body>
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}

export default Login