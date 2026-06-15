const API_URL = 'http://localhost:3000/api'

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

function getAuthHeaders() {
  const token = localStorage.getItem('token')

  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

export async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      getErrorMessage(result, 'Error al iniciar sesión'),
    )
  }

  const token = result.data?.token || result.token
  const user = result.data?.user || result.user

  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))

  return user
}

export async function registerUser(userData) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      getErrorMessage(result, 'Error al registrar usuario'),
    )
  }

  return result.data || result
}

export async function getCurrentUser() {
  const response = await fetch(`${API_URL}/auth/me`, {
    method: 'GET',
    headers: getAuthHeaders(),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      getErrorMessage(result, 'Error al obtener el perfil'),
    )
  }

  const user = result.data

  localStorage.setItem('user', JSON.stringify(user))

  return user
}

export async function updateProfile(profileData) {
  const response = await fetch(`${API_URL}/auth/me`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(profileData),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(
      getErrorMessage(result, 'Error al actualizar el perfil'),
    )
  }

  const updatedUser = result.data

  localStorage.setItem('user', JSON.stringify(updatedUser))

  return updatedUser
}

export function logoutUser() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

export function getToken() {
  return localStorage.getItem('token')
}

export function getUser() {
  const savedUser = localStorage.getItem('user')

  if (!savedUser) {
    return null
  }

  try {
    return JSON.parse(savedUser)
  } catch {
    return null
  }
}

export function isAuthenticated() {
  return Boolean(getToken())
}