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
    description: '',
    category: '',
    isActive: true,
  })

  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (selectedSport) {
      setFormData({
        name: selectedSport.name || '',
        description: selectedSport.description || '',
        category: selectedSport.category || '',
        isActive: selectedSport.is_active ?? true,
      })
    } else {
      setFormData({
        name: '',
        description: '',
        category: '',
        isActive: true,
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
    const description = formData.description.trim()
    const category = formData.category.trim()

    if (!name || !description || !category) {
      setError('Debe completar todos los campos.')
      return
    }

    if (name.length < 3) {
      setError('El nombre debe tener al menos 3 caracteres.')
      return
    }

    if (description.length < 5) {
      setError('La descripción debe tener al menos 5 caracteres.')
      return
    }

    if (category.length < 3) {
      setError('La categoría debe tener al menos 3 caracteres.')
      return
    }

    try {
      setSaving(true)

      await onSave({
        name,
        description,
        category,
        is_active: formData.isActive,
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
              placeholder="Ejemplo: Fútbol"
              disabled={saving}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Categoría</Form.Label>

            <Form.Control
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Ejemplo: Deporte colectivo"
              disabled={saving}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Descripción</Form.Label>

            <Form.Control
              as="textarea"
              rows={4}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Ingrese una descripción"
              disabled={saving}
            />
          </Form.Group>

          <Form.Check
            type="switch"
            id="sportStatus"
            name="isActive"
            label={
              formData.isActive
                ? 'Deporte activo'
                : 'Deporte inactivo'
            }
            checked={formData.isActive}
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