import { Navigate } from 'react-router-dom'
import { getUser } from '../services/authService'

function RoleRoute({ allowedRoles, children }) {
  const user = getUser()

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default RoleRoute