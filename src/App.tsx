import { Navigate, Route, Routes } from 'react-router-dom'

import { AppShell } from '@/components/layout/AppShell'
import { UserDetailsPage } from '@/pages/UserDetailsPage'
import { UsersPage } from '@/pages/UsersPage'

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<UsersPage />} />
        <Route path="/users/:userId" element={<UserDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}

export default App

