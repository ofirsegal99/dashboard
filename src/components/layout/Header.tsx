import { Link, NavLink, useLocation } from 'react-router-dom'
import { UsersRound } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function Header() {
  const location = useLocation()
  const isDetailsPage = location.pathname.startsWith('/users/')

  return (
    <header className="border-b bg-card sticky top-0">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <UsersRound className="h-5 w-5 text-primary" />
          <span>Stargo User Dashboard</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive && !isDetailsPage ? 'text-foreground' : 'hover:text-foreground'
            }
          >
            Directory
          </NavLink>
          <span className="hidden text-muted-foreground sm:inline">/</span>
          <span className="hidden text-muted-foreground sm:inline">
            {isDetailsPage ? 'User details' : 'Overview'}
          </span>
        </nav>
        <div className="hidden sm:block">
          <Button variant="outline" className="text-xs uppercase tracking-wide" disabled>
            Insights (soon)
          </Button>
        </div>
      </div>
    </header>
  )
}

