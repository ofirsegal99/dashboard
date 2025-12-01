import { Filter, Search } from 'lucide-react'
import { useCallback } from 'react'

import { useAppDispatch } from '@/app/hooks'
import { setPage, setSearch, setStatus, type UserStatusFilter } from '@/features/filters/filtersSlice'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface UserFiltersProps {
  search: string
  status: UserStatusFilter
  total: number
  activeFilters: number
}

export function UserFilters({ search, status, total, activeFilters }: UserFiltersProps) {
  const dispatch = useAppDispatch()

  const handleStatusChange = useCallback(
    (value: UserStatusFilter) => {
      dispatch(setStatus(value))
    },
    [dispatch],
  )

  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card/60 p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex w-full flex-1 flex-col gap-2">
        <label className="text-xs font-medium uppercase text-muted-foreground">Search</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            placeholder="Name or email"
            className="pl-10"
            onChange={(event) => dispatch(setSearch(event.target.value))}
          />
        </div>
      </div>
      <div className="flex w-full flex-col gap-2 lg:w-auto">
        <label className="text-xs font-medium uppercase text-muted-foreground">Status</label>
        <Select value={status} onValueChange={(value) => handleStatusChange(value as UserStatusFilter)}>
          <SelectTrigger className="w-full min-w-[180px]">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All people</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="invited">Invited</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-3 rounded-lg bg-muted/60 p-4 text-sm text-muted-foreground">
        <Filter className="h-4 w-4" />
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-wide">Filters</span>
          <span className="text-sm font-semibold text-foreground">
            {activeFilters} applied · {total} results
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto"
          onClick={() => {
            dispatch(setSearch(''))
            dispatch(setStatus('all'))
            dispatch(setPage(1))
          }}
        >
          Reset
        </Button>
      </div>
    </div>
  )
}

