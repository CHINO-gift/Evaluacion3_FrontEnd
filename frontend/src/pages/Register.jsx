import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Alert,
  Button,
  Card,
  Form,
  Spinner,
} from 'react-bootstrap'
import { registerUser } from '../services/authService'

function Register() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    const normalizedName = fullName.trim()
    const normalizedEmail = email.trim()

    if (!normalizedName || !normalizedEmail || !password) {
      setError('Debe completar los campos obligatorios')
      return
    }

    if (normalizedName.length < 3) {
      setError('El nombre debe tener al menos 3 caracteres')
      return
    }

    if (password.length < 8) {
      setError('La contraseña debe tener mínimo 8 caracteres')
      return
    }

    try {
      setLoading(true)

      await registerUser({
        full_name: normalizedName,
        email: normalizedEmail,
        password,
        birth_date: birthDate || null,
        metadata: {
          sports: [],
        },
      })

      setSuccess('Usuario registrado correctamente')

      setTimeout(() => {
        navigate('/login')
      }, 1500)
    } catch (registerError) {
      setError(registerError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      className="d-flex align-items-center min-vh-100 py-5"
      style={{
        background:
          'linear-gradient(135deg, #084298 0%, #0d6efd 100%)',
      }}
    >
      <div className="container">
        <Card
          className="border-0 shadow-lg rounded-4 overflow-hidden mx-auto"
          style={{ maxWidth: '1050px' }}
        >
          <div className="row g-0">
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
                    Crear Cuenta
                  </h2>

                  <p className="text-muted mb-0">
                    Regístrate para comenzar a utilizar SportClub
                  </p>
                </div>

                {error && (
                  <Alert variant="danger">
                    {error}
                  </Alert>
                )}

                {success && (
                  <Alert variant="success">
                    {success}
                  </Alert>
                )}

                <Form onSubmit={handleRegister}>
                  <div className="row g-3">
                    <Form.Group className="col-12">
                      <Form.Label className="fw-semibold">
                        Nombre completo
                      </Form.Label>

                      <Form.Control
                        type="text"
                        size="lg"
                        placeholder="Ingrese su nombre completo"
                        value={fullName}
                        onChange={(event) =>
                          setFullName(event.target.value)
                        }
                        disabled={loading}
                        autoComplete="name"
                      />
                    </Form.Group>

                    <Form.Group className="col-md-6">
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

                    <Form.Group className="col-md-6">
                      <Form.Label className="fw-semibold">
                        Fecha de nacimiento
                      </Form.Label>

                      <Form.Control
                        type="date"
                        size="lg"
                        value={birthDate}
                        onChange={(event) =>
                          setBirthDate(event.target.value)
                        }
                        disabled={loading}
                      />
                    </Form.Group>

                    <Form.Group className="col-12">
                      <Form.Label className="fw-semibold">
                        Contraseña
                      </Form.Label>

                      <Form.Control
                        type="password"
                        size="lg"
                        placeholder="Mínimo 8 caracteres"
                        value={password}
                        onChange={(event) =>
                          setPassword(event.target.value)
                        }
                        disabled={loading}
                        autoComplete="new-password"
                      />

                      <Form.Text className="text-muted">
                        Utiliza una contraseña de al menos 8
                        caracteres.
                      </Form.Text>
                    </Form.Group>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-100 fw-semibold mt-4"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner
                          animation="border"
                          size="sm"
                          className="me-2"
                        />
                        Registrando...
                      </>
                    ) : (
                      'Crear Cuenta'
                    )}
                  </Button>
                </Form>

                <div className="text-center mt-4">
                  <p className="mb-2">
                    ¿Ya tienes una cuenta?{' '}
                    <Link
                      to="/login"
                      className="fw-semibold text-decoration-none"
                    >
                      Inicia sesión aquí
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
                  Únete a SportClub
                </h1>

                <p className="fs-5 mb-4">
                  Crea tu cuenta y comienza a organizar tus clases,
                  reservas y actividades deportivas.
                </p>

                <div className="border-top border-light pt-4">
                  <p className="mb-2">
                    Revisa clases disponibles
                  </p>

                  <p className="mb-2">
                    Gestiona tus reservas
                  </p>

                  <p className="mb-0">
                    Mantén actualizado tu perfil
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}

export default Register