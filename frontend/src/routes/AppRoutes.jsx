import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Profile from '../pages/Profile'

import UserDashboard from '../pages/user/UserDashboard'
import UserClasses from '../pages/user/UserClasses'
import UserReservations from '../pages/user/UserReservations'

import CoachDashboard from '../pages/coach/CoachDashboard'
import CoachStudents from '../pages/coach/CoachStudents'
import CoachClasses from '../pages/coach/CoachClasses'

import AdminDashboard from '../pages/admin/AdminDashboard'
import UsersPage from '../pages/admin/UsersPage'
import SportsPage from '../pages/admin/SportsPage'
import AdminRoles from '../pages/admin/AdminRoles'
import AdminReports from '../pages/admin/AdminReports'

import UserLayout from '../layouts/UserLayout'
import CoachLayout from '../layouts/CoachLayout'
import AdminLayout from '../layouts/AdminLayout'
import ProfileLayout from '../layouts/ProfileLayout'

import ProtectedRoute from './ProtectedRoute'
import RoleRoute from './RoleRoute'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfileLayout>
                <Profile />
              </ProfileLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['user']}>
                <UserLayout>
                  <UserDashboard />
                </UserLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/classes"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['user']}>
                <UserLayout>
                  <UserClasses />
                </UserLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/reservations"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['user']}>
                <UserLayout>
                  <UserReservations />
                </UserLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/coach/dashboard"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['coach']}>
                <CoachLayout>
                  <CoachDashboard />
                </CoachLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/coach/students"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['coach']}>
                <CoachLayout>
                  <CoachStudents />
                </CoachLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/coach/classes"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['coach']}>
                <CoachLayout>
                  <CoachClasses />
                </CoachLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin']}>
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin']}>
                <AdminLayout>
                  <UsersPage />
                </AdminLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/sports"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin']}>
                <AdminLayout>
                  <SportsPage />
                </AdminLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/roles"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin']}>
                <AdminLayout>
                  <AdminRoles />
                </AdminLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={['admin']}>
                <AdminLayout>
                  <AdminReports />
                </AdminLayout>
              </RoleRoute>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes