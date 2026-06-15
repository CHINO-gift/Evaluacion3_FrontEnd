const API_URL = 'http://localhost:3000/api'

function getAuthHeaders() {
  const token = localStorage.getItem('token')

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

function getErrorMessage(result, defaultMessage) {
  if (result?.errors) {
    const firstError = Object.values(result.errors)[0]

    if (Array.isArray(firstError)) {
      return firstError[0]
    }

    return firstError || result.message || defaultMessage
  }

  return result?.message || defaultMessage
}

export async function getSports() {
  const response = await fetch(`${API_URL}/sports`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      getErrorMessage(result, 'Error al obtener los deportes'),
    )
  }

  return result.data || []
}

export async function createSport(sportData) {
  const response = await fetch(`${API_URL}/sports`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(sportData),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      getErrorMessage(result, 'Error al crear el deporte'),
    )
  }

  return result.data
}

export async function updateSport(id, sportData) {
  const response = await fetch(`${API_URL}/sports/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(sportData),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      getErrorMessage(result, 'Error al actualizar el deporte'),
    )
  }

  return result.data
}

export async function deleteSport(id) {
  const response = await fetch(`${API_URL}/sports/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      getErrorMessage(result, 'Error al eliminar el deporte'),
    )
  }

  return result
}

export async function changeSportStatus(id, status) {
  const response = await fetch(`${API_URL}/sports/${id}/status`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify({ status }),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      getErrorMessage(
        result,
        'Error al actualizar el estado del deporte',
      ),
    )
  }

  return result.data
}