import { useEffect, useState } from 'react'
import { Form } from 'react-bootstrap'
import Swal from 'sweetalert2'
import SportFormModal from '../../components/sports/SportFormModal'
import {
  changeSportStatus,
  createSport,
  deleteSport,
  getSports,
  updateSport,
} from '../../services/sportService'

function SportsPage() {
  const [sports, setSports] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [selectedSport, setSelectedSport] = useState(null)

  const loadSports = async (showMessage = false) => {
    try {
      if (showMessage) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      const data = await getSports()
      setSports(Array.isArray(data) ? data : [])

      if (showMessage) {
        await Swal.fire({
          title: 'Listado actualizado',
          text: 'La información fue consultada nuevamente.',
          icon: 'success',
          confirmButtonText: 'Aceptar',
          confirmButtonColor: '#dc3545',
        })
      }
    } catch (error) {
      await Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    loadSports()
  }, [])

  const handleOpenCreate = () => {
    setSelectedSport(null)
    setShowModal(true)
  }

  const handleOpenEdit = (sport) => {
    setSelectedSport(sport)
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedSport(null)
  }

  const handleSaveSport = async (sportData) => {
    const isEditing = Boolean(selectedSport)

    try {
      if (isEditing) {
        const updatedSport = await updateSport(
          selectedSport.id,
          sportData,
        )

        setSports((currentSports) =>
          currentSports.map((sport) =>
            sport.id === selectedSport.id
              ? updatedSport
              : sport,
          ),
        )
      } else {
        const createdSport = await createSport(sportData)

        setSports((currentSports) => [
          ...currentSports,
          createdSport,
        ])
      }

      handleCloseModal()

      await Swal.fire({
        title: isEditing
          ? 'Deporte actualizado'
          : 'Deporte creado',
        text: isEditing
          ? 'Los datos fueron actualizados correctamente.'
          : 'El deporte fue creado correctamente.',
        icon: 'success',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    } catch (error) {
      await Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })

      throw error
    }
  }

  const handleDeleteSport = async (sport) => {
    const confirmation = await Swal.fire({
      title: '¿Está seguro de eliminar este deporte?',
      text: `Se eliminará ${sport.name}.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#dc3545',
    })

    if (!confirmation.isConfirmed) {
      return
    }

    try {
      await deleteSport(sport.id)

      setSports((currentSports) =>
        currentSports.filter(
          (currentSport) => currentSport.id !== sport.id,
        ),
      )

      await Swal.fire({
        title: 'Deporte eliminado',
        text: 'El deporte fue eliminado correctamente.',
        icon: 'success',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    } catch (error) {
      await Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    }
  }

  const handleStatusChange = async (sport) => {
    const newStatus = !Boolean(sport.status)

    try {
      const updatedSport = await changeSportStatus(
        sport.id,
        newStatus,
      )

      setSports((currentSports) =>
        currentSports.map((currentSport) =>
          currentSport.id === sport.id
            ? updatedSport
            : currentSport,
        ),
      )

      await Swal.fire({
        title: 'Estado actualizado',
        text: newStatus
          ? 'El deporte fue activado.'
          : 'El deporte fue desactivado.',
        icon: 'success',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    } catch (error) {
      await Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    }
  }

  const formatCreatedAt = (createdAt) => {
    if (!createdAt) {
      return 'Fecha no disponible'
    }

    const date = new Date(createdAt)

    if (Number.isNaN(date.getTime())) {
      return 'Fecha no disponible'
    }

    const months = [
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre',
    ]

    const day = String(date.getUTCDate()).padStart(2, '0')
    const month = months[date.getUTCMonth()]
    const year = date.getUTCFullYear()

    return `${day} de ${month} de ${year}`
  }

  const activeCount = sports.filter(
    (sport) => Boolean(sport.status),
  ).length

  const inactiveCount = sports.length - activeCount

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <h1 className="text-danger fw-bold">
                Gestión de Deportes
              </h1>

              <p className="text-muted fs-5 mb-0">
                Administra los deportes registrados en SportClub.
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={() => loadSports(true)}
                disabled={refreshing}
              >
                {refreshing ? 'Actualizando...' : 'Refrescar'}
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={handleOpenCreate}
              >
                Nuevo Deporte
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card border-0 border-start border-danger border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-danger fw-bold">
                {sports.length}
              </h2>
              <p className="text-muted mb-0">
                Total de deportes
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 border-start border-success border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-success fw-bold">
                {activeCount}
              </h2>
              <p className="text-muted mb-0">
                Deportes activos
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 border-start border-secondary border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-secondary fw-bold">
                {inactiveCount}
              </h2>
              <p className="text-muted mb-0">
                Deportes inactivos
              </p>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-5 text-center">
            <div
              className="spinner-border text-danger"
              role="status"
            >
              <span className="visually-hidden">
                Cargando...
              </span>
            </div>

            <p className="text-muted mt-3 mb-0">
              Cargando deportes...
            </p>
          </div>
        </div>
      ) : sports.length === 0 ? (
        <div className="alert alert-warning">
          No hay deportes registrados.
        </div>
      ) : (
        <div className="row g-4">
          {sports.map((sport) => (
            <div
              className="col-md-6 col-xl-4"
              key={sport.id}
            >
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                    <h4 className="fw-bold mb-0">
                      {sport.name}
                    </h4>

                    <span
                      className={
                        Boolean(sport.status)
                          ? 'badge bg-success'
                          : 'badge bg-secondary'
                      }
                    >
                      {Boolean(sport.status)
                        ? 'Activo'
                        : 'Inactivo'}
                    </span>
                  </div>

                  <p className="text-muted flex-grow-1">
                    <strong>Objetivo:</strong>{' '}
                    {sport.objective}
                  </p>

                  <p className="mb-2">
                    <strong>Duración:</strong>{' '}
                    {sport.duration} minutos
                  </p>

                  <p className="mb-3">
                    <strong>Fecha de creación:</strong>{' '}
                    {formatCreatedAt(sport.created_at)}
                  </p>

                  <div className="border rounded-3 p-3 mb-3">
                    <Form.Check
                      type="switch"
                      id={`sportStatus-${sport.id}`}
                      label={
                        Boolean(sport.status)
                          ? 'Deporte activo'
                          : 'Deporte inactivo'
                      }
                      checked={Boolean(sport.status)}
                      onChange={() =>
                        handleStatusChange(sport)
                      }
                    />
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm flex-grow-1"
                      onClick={() => handleOpenEdit(sport)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="btn btn-danger btn-sm flex-grow-1"
                      onClick={() => handleDeleteSport(sport)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <SportFormModal
        show={showModal}
        onClose={handleCloseModal}
        onSave={handleSaveSport}
        selectedSport={selectedSport}
      />
    </div>
  )
}

export default SportsPage