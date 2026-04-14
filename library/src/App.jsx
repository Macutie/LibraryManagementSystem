import { useState } from 'react'
import LibraryLogin      from './LibraryLogin'
import AdminDashboard    from './AdminDashboard'
import BookCatalog       from './BookCatalog'
import LoanManagement    from './LoanManagement'
import MemberManagement  from './MemberManagement'
import MemberProfile     from './MemberProfile'

function App() {
  const [page, setPage] = useState('login')

  const navigate = (id) => {
    const map = {
      dashboard:     'dashboard',
      catalog:       'catalog',
      loans:         'loans',
      members:       'members',
      memberProfile: 'memberProfile',
    }
    if (map[id]) setPage(map[id])
  }

  if (page === 'dashboard')
    return <AdminDashboard   onLogout={() => setPage('login')} onNavigate={navigate} />

  if (page === 'catalog')
    return <BookCatalog      onLogout={() => setPage('login')} onNavigate={navigate} />

  if (page === 'loans')
    return <LoanManagement   onLogout={() => setPage('login')} onNavigate={navigate} />

  if (page === 'members')
    return <MemberManagement onLogout={() => setPage('login')} onNavigate={navigate} />

  if (page === 'memberProfile')
    return <MemberProfile    onLogout={() => setPage('login')} onNavigate={navigate} />

  return <LibraryLogin onLogin={() => setPage('dashboard')} />
}

export default App
