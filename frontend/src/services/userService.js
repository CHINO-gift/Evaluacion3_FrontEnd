const API_URL = 'http://localhost:3000/api'

function getErrorMessage(result, defaultMessage) {
  if (result?.errors) {
    const firstError = Object.values(result.errors)[0]

    if (Array.isArray(firstError)) {
      return firstError[0]
    }

    return firstError || result.message || defaultMessage
  }

  return result.message || defaultMessage
}

function getAuthHeaders() {
  const token = localStorage.getItem('token')

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

export async function getUsers() {
  const response = await fetch(`${API_URL}/users`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(getErrorMessage(result, 'Error al listar usuarios'))
  }

  return result.data
}

export async function createUser(userData) {
  const response = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(userData),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(getErrorMessage(result, 'Error al crear usuario'))
  }

  return result.data
}

export async function updateUser(id, userData) {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(userData),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(getErrorMessage(result, 'Error al actualizar usuario'))
  }

  return result.data
}

export async function deleteUser(id) {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(getErrorMessage(result, 'Error al eliminar usuario'))
  }

  return result.data
}