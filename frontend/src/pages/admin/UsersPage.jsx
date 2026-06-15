import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import UserFormModal from '../../components/users/UserFormModal'
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from '../../services/userService'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const loadUsers = async () => {
    try {
      setLoading(true)

      const data = await getUsers()
      setUsers(Array.isArray(data) ? data : [])
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleOpenCreate = () => {
    setSelectedUser(null)
    setShowModal(true)
  }

  const handleOpenEdit = (user) => {
    setSelectedUser(user)
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedUser(null)
  }

  const handleSaveUser = async (userData) => {
    const isEditing = Boolean(selectedUser)

    try {
      if (isEditing) {
        await updateUser(selectedUser.id, userData)
      } else {
        await createUser(userData)
      }

      handleCloseModal()
      await loadUsers()

      Swal.fire({
        title: isEditing
          ? 'Usuario actualizado'
          : 'Usuario creado',
        text: isEditing
          ? 'Los datos fueron actualizados correctamente.'
          : 'El usuario fue registrado correctamente.',
        icon: 'success',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    }
  }

  const handleDeleteUser = async (user) => {
    const confirmation = await Swal.fire({
      title: '¿Eliminar usuario?',
      text: `Se eliminará a ${user.full_name || user.email}.`,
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
      await deleteUser(user.id)
      await loadUsers()

      Swal.fire({
        title: 'Usuario eliminado',
        text: 'El usuario fue eliminado correctamente.',
        icon: 'success',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    } catch (error) {
      Swal.fire({
        title: 'Error',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Aceptar',
        confirmButtonColor: '#dc3545',
      })
    }
  }

  const getRoleText = (role) => {
    if (role === 'admin') {
      return 'Administrador'
    }

    if (role === 'coach') {
      return 'Coach'
    }

    return 'Usuario'
  }

  const getRoleClass = (role) => {
    if (role === 'admin') {
      return 'bg-danger'
    }

    if (role === 'coach') {
      return 'bg-success'
    }

    return 'bg-primary'
  }

  const userCount = users.filter(
    (user) => user.role === 'user',
  ).length

  const coachCount = users.filter(
    (user) => user.role === 'coach',
  ).length

  const adminCount = users.filter(
    (user) => user.role === 'admin',
  ).length

  return (
    <div className="container-fluid px-0">
      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <h1 className="text-danger fw-bold">
                Gestión de Usuarios
              </h1>

              <p className="text-muted fs-5 mb-0">
                Crea, edita y elimina usuarios del sistema.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-danger"
              onClick={handleOpenCreate}
            >
              Nuevo Usuario
            </button>
          </div>
        </div>
      </section>

      <div className="row g-4 mb-4">
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 border-start border-danger border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-danger fw-bold">
                {users.length}
              </h2>

              <p className="text-muted mb-0">
                Total de usuarios
              </p>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 border-start border-primary border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-primary fw-bold">
                {userCount}
              </h2>

              <p className="text-muted mb-0">Usuarios</p>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 border-start border-success border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-success fw-bold">
                {coachCount}
              </h2>

              <p className="text-muted mb-0">Coaches</p>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 border-start border-danger border-5 shadow-sm rounded-4 h-100">
            <div className="card-body">
              <h2 className="text-danger fw-bold">
                {adminCount}
              </h2>

              <p className="text-muted mb-0">
                Administradores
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
              Cargando usuarios...
            </p>
          </div>
        </div>
      ) : users.length === 0 ? (
        <div className="alert alert-danger">
          No hay usuarios registrados.
        </div>
      ) : (
        <div className="row g-4">
          {users.map((user) => (
            <div
              className="col-md-6 col-xl-4"
              key={user.id}
            >
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4 d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                    <div>
                      <h5 className="fw-bold mb-1">
                        {user.full_name || 'Sin nombre'}
                      </h5>

                      <p className="text-muted mb-0 text-break">
                        {user.email}
                      </p>
                    </div>

                    <span
                      className={`badge ${getRoleClass(
                        user.role,
                      )}`}
                    >
                      {getRoleText(user.role)}
                    </span>
                  </div>

                  <p className="mb-1">
                    <strong>ID:</strong> {user.id}
                  </p>

                  <p className="mb-4">
                    <strong>Fecha de nacimiento:</strong>{' '}
                    {user.birth_date || 'No registrada'}
                  </p>

                  <div className="d-flex gap-2 mt-auto">
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm flex-grow-1"
                      onClick={() => handleOpenEdit(user)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="btn btn-danger btn-sm flex-grow-1"
                      onClick={() => handleDeleteUser(user)}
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

      <UserFormModal
        show={showModal}
        onClose={handleCloseModal}
        onSave={handleSaveUser}
        selectedUser={selectedUser}
      />
    </div>
  )
}

export default UsersPage