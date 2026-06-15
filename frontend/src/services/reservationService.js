import { getUser } from './authService'

const availableClasses = [
  {
    id: 1,
    name: 'Entrenamiento Funcional',
    description:
      'Ejercicios de fuerza, resistencia y movilidad para mejorar el rendimiento físico.',
    coach: 'Demo Coach 1',
    day: 'Lunes',
    startTime: '18:00',
    endTime: '19:00',
    availableSpots: 12,
  },
  {
    id: 2,
    name: 'Yoga Deportivo',
    description:
      'Sesión enfocada en flexibilidad, equilibrio y recuperación muscular.',
    coach: 'Demo Coach 2',
    day: 'Miércoles',
    startTime: '19:00',
    endTime: '20:00',
    availableSpots: 8,
  },
  {
    id: 3,
    name: 'Cardio HIIT',
    description:
      'Entrenamiento de alta intensidad con intervalos de ejercicio y descanso.',
    coach: 'Demo Coach 1',
    day: 'Viernes',
    startTime: '17:30',
    endTime: '18:30',
    availableSpots: 10,
  },
  {
    id: 4,
    name: 'Spinning',
    description:
      'Entrenamiento cardiovascular sobre bicicleta estática acompañado de música.',
    coach: 'Demo Coach 2',
    day: 'Sábado',
    startTime: '10:00',
    endTime: '11:00',
    availableSpots: 15,
  },
]

function getStorageKey() {
  const user = getUser()
  const identifier = user?.id || user?.email || 'guest'

  return `sportclub_reservations_${identifier}`
}

export function getAvailableClasses() {
  return availableClasses
}

export function getReservations() {
  const savedReservations = localStorage.getItem(getStorageKey())

  if (!savedReservations) {
    return []
  }

  try {
    return JSON.parse(savedReservations)
  } catch {
    return []
  }
}

export function reserveClass(selectedClass) {
  const reservations = getReservations()

  const alreadyReserved = reservations.some(
    (reservation) => reservation.id === selectedClass.id,
  )

  if (alreadyReserved) {
    return false
  }

  const updatedReservations = [...reservations, selectedClass]

  localStorage.setItem(
    getStorageKey(),
    JSON.stringify(updatedReservations),
  )

  return true
}

export function cancelReservation(classId) {
  const reservations = getReservations()

  const updatedReservations = reservations.filter(
    (reservation) => reservation.id !== classId,
  )

  localStorage.setItem(
    getStorageKey(),
    JSON.stringify(updatedReservations),
  )

  return updatedReservations
}