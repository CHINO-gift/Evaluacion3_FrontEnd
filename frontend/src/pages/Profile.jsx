import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import {
  getCurrentUser,
  getUser,
  updateProfile,
} from '../services/authService'

function Profile() {
  const navigate = useNavigate()
  const sessionUser = getUser()

  const [formData, setFormData] = useState({
    fullName: sessionUser?.full_name || '',
    email: sessionUser?.email || '',
    birthDate: sessionUser?.birth_date || '',
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const getRoleInformation = () => {
    if (sessionUser?.role === 'admin') {
      return {
        name: 'Administrador',
        textClass: 'text-danger',
        badgeClass: 'bg-danger',
        buttonClass: 'btn-danger',
        outlineButtonClass: 'btn-outline-danger',
        dashboardPath: '/admin/dashboard',
      }
    }

    if (sessionUser?.role === 'coach') {
      return {
        name: 'Coach',
        textClass: 'text-success',
        badgeClass: 'bg-success',
        buttonClass: 'btn-success',
        outlineButtonClass: 'btn-outline-success',
        dashboardPath: '/coach/dashboard',
      }
    }

    return {
      name: 'Usuario',
      textClass: 'text-primary',
      badgeClass: 'bg-primary',
      buttonClass: 'btn-primary',
      outlineButtonClass: 'btn-outline-primary',
      dashboardPath: '/user/dashboard',
    }
  }

  const roleInformation = getRoleInformation()

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const user = await getCurrentUser()

        setFormData({
          fullName: user.full_name || '',
          email: user.email || '',
          birthDate: user.birth_date || '',
        })
      } catch (error) {
        Swal.fire({
          title: 'Error',
          text: error.message,
          icon: 'error',
          confirmButtonText: 'Aceptar',
        })
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const fullName = formData.fullName.trim()
    const email = formData.email.trim()

    if (!fullName || !email) {
      Swal.fire({
        title: 'Campos incompletos',
        text: 'Debe completar el nombre y el correo.',
        icon: 'warning',
        confirmButtonText: 'Aceptar',
      })

      return
    }

    if (fullName.length < 3) {
      Swal.fire({
        title: 'Nombre no válido',
        text: 'El nombre debe tener al menos 3 caracteres.',
        icon: 'warning',
        confirmButtonText: 'Aceptar',
      })

      return
    }

    try {
      setSaving(true)

      const updatedUser = await updateProfile({
        full_name: fullName,
        email,
        birth_date: formData.birthDate || null,
      })

      setFormData({
        fullName: updatedUser.full_name || '',
        email: updatedUser.email || '',
        birthDate: updatedUser.birth_date || '',
      })

      Swal.fire({
        title: 'Perfil actualizado',
        text: 'Tus datos personales fueron actualizados correctamente.',
        icon: 'success',
        confirmButtonText: 'Aceptar',
      })
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-5 text-center">
          <div
            className={`spinner-border ${roleInformation.textClass}`}
            role="status"
          >
            <span className="visually-hidden">
              Cargando...
            </span>
          </div>

          <p className="text-muted mt-3 mb-0">
            Cargando perfil...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <h1
                className={`${roleInformation.textClass} fw-bold`}
              >
                Mi Perfil
              </h1>

              <p className="text-muted fs-5 mb-0">
                Consulta y modifica tus datos personales.
              </p>
            </div>

            <button
              type="button"
              className={`btn ${roleInformation.outlineButtonClass}`}
              onClick={() =>
                navigate(roleInformation.dashboardPath)
              }
            >
              Volver al panel
            </button>
          </div>
        </div>
      </section>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4 text-center">
              <img
                src="/assets/perfil.png"
                alt="Perfil SportClub"
                className="bg-light rounded-circle p-3 mb-3"
                style={{
                  width: '150px',
                  height: '150px',
                  objectFit: 'contain',
                }}
              />

              <h3 className="fw-bold mb-1">
                {formData.fullName || 'Usuario SportClub'}
              </h3>

              <p className="text-muted text-break">
                {formData.email}
              </p>

              <span
                className={`badge ${roleInformation.badgeClass} px-3 py-2`}
              >
                {roleInformation.name}
              </span>

              <hr className="my-4" />

              <p className="text-muted mb-1">
                Estado de la cuenta
              </p>

              <span className="badge bg-success px-3 py-2">
                Activa
              </span>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h3 className="fw-bold mb-4">
                Editar información personal
              </h3>

              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-12">
                    <label
                      className="form-label fw-semibold"
                      htmlFor="fullName"
                    >
                      Nombre completo
                    </label>

                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      className="form-control"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Ingrese su nombre completo"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label
                      className="form-label fw-semibold"
                      htmlFor="email"
                    >
                      Correo electrónico
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Ingrese su correo"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label
                      className="form-label fw-semibold"
                      htmlFor="birthDate"
                    >
                      Fecha de nacimiento
                    </label>

                    <input
                      id="birthDate"
                      type="date"
                      name="birthDate"
                      className="form-control"
                      value={formData.birthDate}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Rol
                    </label>

                    <input
                      type="text"
                      className="form-control bg-light"
                      value={roleInformation.name}
                      disabled
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Identificador
                    </label>

                    <input
                      type="text"
                      className="form-control bg-light"
                      value={sessionUser?.id || 'No disponible'}
                      disabled
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-end mt-4">
                  <button
                    type="submit"
                    className={`btn ${roleInformation.buttonClass}`}
                    disabled={saving}
                  >
                    {saving
                      ? 'Guardando cambios...'
                      : 'Guardar cambios'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile