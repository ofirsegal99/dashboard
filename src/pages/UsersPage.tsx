import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Users } from 'lucide-react'

import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { UserCard } from '@/components/users/UserCard'
import { UserFilters } from '@/components/users/UserFilters'
import { UserListSkeleton } from '@/components/users/UserListSkeleton'
import { UserPagination } from '@/components/users/UserPagination'
import { UserTable } from '@/components/users/UserTable'
import { EditUserModal } from '@/components/users/EditUserModal'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { setPage, setSearch, setStatus } from '@/features/filters/filtersSlice'
import { fetchUsers } from '@/features/users/usersSlice'
import type { UserStatus } from '@/types/user'
import { useUsers } from '@/hooks/useUsers'

export function UsersPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { status, error, filtered, pageItems, totalPages, filters, allUsers } = useUsers()
  const updatingIds = useAppSelector((state) => state.users.updatingIds)

  const [editingUserId, setEditingUserId] = useState<string>()
  const editingUser = useMemo(
    () => allUsers.find((user) => user.id === editingUserId),
    [allUsers, editingUserId],
  )

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers())
    }
  }, [dispatch, status])

  const handleEdit = (user: { id: string }) => {
    setEditingUserId(user.id)
  }

  const statusStats = useMemo(() => {
    return filtered.reduce<Record<UserStatus, number>>(
      (acc, user) => {
        acc[user.status] += 1
        return acc
      },
      { active: 0, invited: 0, suspended: 0 },
    )
  }, [filtered])

  const activeFilters = (filters.search ? 1 : 0) + (filters.status !== 'all' ? 1 : 0)

  const handlePageChange = (page: number) => {
    dispatch(setPage(page))
  }

  const summaryCards = [
    { label: 'Active', value: statusStats.active, variant: 'success' as const },
    { label: 'Invited', value: statusStats.invited, variant: 'warning' as const },
    { label: 'Suspended', value: statusStats.suspended, variant: 'destructive' as const },
  ]

  useEffect(() => {
    if (filters.page > totalPages) {
      dispatch(setPage(totalPages))
    }
  }, [dispatch, filters.page, totalPages])

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Team health</p>
          <h1 className="text-2xl font-semibold text-foreground md:text-3xl">User management</h1>
          <p className="text-sm text-muted-foreground">Search, filter and edit your people in one place.</p>
        </div>
        <Badge variant="outline" className="w-fit gap-2 text-muted-foreground">
          <Users className="h-4 w-4" />
          {filtered.length} visible
        </Badge>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {summaryCards.map((card) => (
          <Card key={card.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">{card.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">{card.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <UserFilters
        search={filters.search}
        status={filters.status}
        total={filtered.length}
        activeFilters={activeFilters}
      />

      {status === 'loading' && <UserListSkeleton />}

      {status === 'failed' && error && (
        <ErrorState
          description={error}
          onRetry={() => dispatch(fetchUsers())}
          icon={<AlertCircle className="h-5 w-5" />}
        />
      )}

      {status === 'succeeded' && filtered.length === 0 && (
        <EmptyState
          title="No people found"
          description="Try adjusting your search or filters."
          actionLabel="Clear filters"
          onAction={() => {
            dispatch(setSearch(''))
            dispatch(setStatus('all'))
            dispatch(setPage(1))
          }}
        />
      )}

      {status === 'succeeded' && filtered.length > 0 && (
        <>
          <div className="hidden rounded-xl border bg-card/60 p-2 sm:block">
            <UserTable
              users={pageItems}
              onSelect={(id) => navigate(`/users/${id}`)}
              onEdit={(user) => handleEdit(user)}
              updatingIds={updatingIds}
            />
          </div>

          <div className="space-y-4 sm:hidden">
            {pageItems.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onSelect={(id) => navigate(`/users/${id}`)}
                onEdit={(selected) => handleEdit(selected)}
                busy={!!updatingIds[user.id]}
              />
            ))}
          </div>

          <UserPagination page={filters.page} totalPages={totalPages} onChange={handlePageChange} />
        </>
      )}

      <EditUserModal
        user={editingUser}
        open={Boolean(editingUser)}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setEditingUserId(undefined)
          }
        }}
      />
    </section>
  )
}

