import { useMemo } from 'react'

import { useAppSelector } from '@/app/hooks'
import type { UserStatus } from '@/types/user'
import { useDebounce } from './useDebounce'

const matchesSearch = (value: string, search: string) =>
  value.toLowerCase().includes(search.toLowerCase())

const statusMatches = (status: UserStatus, filter: string) =>
  filter === 'all' ? true : status === filter

export function useUsers() {
  const { entities, ids, status, error } = useAppSelector((state) => state.users)
  const filters = useAppSelector((state) => state.filters)

  const debouncedSearch = useDebounce(filters.search, 250)

  const prepared = useMemo(() => {
    const allUsers = ids.map((id) => entities[id]).filter(Boolean)
    const filtered = allUsers.filter(
      (user) =>
        statusMatches(user.status, filters.status) &&
        (matchesSearch(user.name, debouncedSearch) || matchesSearch(user.email, debouncedSearch)),
    )

    const start = (filters.page - 1) * filters.pageSize
    const pageItems = filtered.slice(start, start + filters.pageSize)
    const totalPages = Math.max(1, Math.ceil(filtered.length / filters.pageSize))

    return {
      allUsers,
      filtered,
      pageItems,
      totalPages,
    }
  }, [debouncedSearch, entities, filters.page, filters.pageSize, filters.status, ids])

  return {
    status,
    error,
    filters,
    ...prepared,
  }
}

