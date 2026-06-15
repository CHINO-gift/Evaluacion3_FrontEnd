import AdminLayout from './AdminLayout'
import CoachLayout from './CoachLayout'
import UserLayout from './UserLayout'
import { getUser } from '../services/authService'

function ProfileLayout({ children }) {
  const user = getUser()

  if (user?.role === 'admin') {
    return <AdminLayout>{children}</AdminLayout>
  }

  if (user?.role === 'coach') {
    return <CoachLayout>{children}</CoachLayout>
  }

  return <UserLayout>{children}</UserLayout>
}

export default ProfileLayout