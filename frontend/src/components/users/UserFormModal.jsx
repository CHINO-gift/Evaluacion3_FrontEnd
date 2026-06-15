import { useEffect, useState } from 'react'
import { Modal, Button, Form, Alert } from 'react-bootstrap'

function UserFormModal({ show, onClose, onSave, selectedUser }) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'user',
    birth_date: '',
  })

  const [error, setError] = useState('')

  useEffect(() => {
    if (selectedUser) {
      setFormData({
        full_name: selectedUser.full_name || '',
        email: selectedUser.email || '',
        password: '',
        role: selectedUser.role || 'user',
        birth_date: selectedUser.birth_date || '',
      })
    } else {
      setFormData({
        full_name: '',
        email: '',
        password: '',
        role: 'user',
        birth_date: '',
      })
    }

    setError('')
  }, [selectedUser, show])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    if (!formData.full_name || !formData.email || !formData.role) {
      setError('Debe completar nombre, correo y rol')
      return
    }

    if (formData.full_name.length < 3) {
      setError('El nombre debe tener al menos 3 caracteres')
      return
    }

    if (!selectedUser && !formData.password) {
      setError('La contraseña es obligatoria al crear usuario')
      return
    }

    if (formData.password && formData.password.length < 8) {
      setError('La contraseña debe tener mínimo 8 caracteres')
      return
    }

    const payload = {
      full_name: formData.full_name,
      email: formData.email,
      role: formData.role,
      birth_date: formData.birth_date || null,
      metadata: {
        sports: [],
      },
    }

    if (formData.password) {
      payload.password = formData.password
    }

    onSave(payload)
  }

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {selectedUser ? 'Editar Usuario' : 'Nuevo Usuario'}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form.Group className="mb-3">
            <Form.Label>Nombre completo</Form.Label>
            <Form.Control
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              placeholder="Ingrese nombre completo"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Ingrese correo"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              Contraseña {selectedUser ? '(solo si desea cambiarla)' : ''}
            </Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Mínimo 8 caracteres"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Rol</Form.Label>
            <Form.Select
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">Usuario</option>
              <option value="coach">Coach</option>
              <option value="admin">Administrador</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Fecha de nacimiento</Form.Label>
            <Form.Control
              type="date"
              name="birth_date"
              value={formData.birth_date || ''}
              onChange={handleChange}
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>

          <Button variant="danger" type="submit">
            Guardar
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default UserFormModal