import { useEffect, useState } from 'react'
import {
  Alert,
  Button,
  Form,
  Modal,
  Spinner,
} from 'react-bootstrap'

function SportFormModal({
  show,
  onClose,
  onSave,
  selectedSport,
}) {
  const [formData, setFormData] = useState({
    name: '',
    objective: '',
    duration: '',
    status: true,
  })

  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (selectedSport) {
      setFormData({
        name: selectedSport.name || '',
        objective: selectedSport.objective || '',
        duration: selectedSport.duration || '',
        status: Boolean(selectedSport.status),
      })
    } else {
      setFormData({
        name: '',
        objective: '',
        duration: '',
        status: true,
      })
    }

    setError('')
    setSaving(false)
  }, [selectedSport, show])

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const name = formData.name.trim()
    const objective = formData.objective.trim()
    const duration = Number(formData.duration)

    if (!name) {
      setError('El nombre es obligatorio.')
      return
    }

    if (!objective) {
      setError('El objetivo es obligatorio.')
      return
    }

    if (!formData.duration) {
      setError('La duración es obligatoria.')
      return
    }

    if (name.length < 3) {
      setError('El nombre debe tener al menos 3 caracteres.')
      return
    }

    if (objective.length < 5) {
      setError('El objetivo debe tener al menos 5 caracteres.')
      return
    }

    if (!Number.isInteger(duration) || duration <= 0) {
      setError(
        'La duración debe ser un número entero mayor que cero.',
      )
      return
    }

    try {
      setSaving(true)

      await onSave({
        name,
        objective,
        duration,
        status: formData.status,
      })
    } catch {
      setSaving(false)
    }
  }

  return (
    <Modal
      show={show}
      onHide={saving ? undefined : onClose}
      centered
      backdrop={saving ? 'static' : true}
    >
      <Modal.Header closeButton={!saving}>
        <Modal.Title>
          {selectedSport ? 'Editar Deporte' : 'Nuevo Deporte'}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>

            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ejemplo: Natación"
              disabled={saving}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Objetivo</Form.Label>

            <Form.Control
              as="textarea"
              rows={4}
              name="objective"
              value={formData.objective}
              onChange={handleChange}
              placeholder="Ingrese el objetivo principal"
              disabled={saving}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Duración en minutos</Form.Label>

            <Form.Control
              type="number"
              name="duration"
              min="1"
              step="1"
              value={formData.duration}
              onChange={handleChange}
              placeholder="Ejemplo: 60"
              disabled={saving}
            />
          </Form.Group>

          <Form.Check
            type="switch"
            id="sportFormStatus"
            name="status"
            label={
              formData.status
                ? 'Deporte activo'
                : 'Deporte inactivo'
            }
            checked={formData.status}
            onChange={handleChange}
            disabled={saving}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={saving}
          >
            Cancelar
          </Button>

          <Button
            variant="danger"
            type="submit"
            disabled={saving}
          >
            {saving ? (
              <>
                <Spinner
                  animation="border"
                  size="sm"
                  className="me-2"
                />
                Guardando...
              </>
            ) : (
              'Guardar'
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default SportFormModal