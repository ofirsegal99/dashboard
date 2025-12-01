import { PencilLine } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { UserSummary } from '@/types/user'
import { formatRelativeDate } from '@/utils/date'

const statusVariant: Record<UserSummary['status'], 'success' | 'warning' | 'destructive'> = {
  active: 'success',
  invited: 'warning',
  suspended: 'destructive',
}

interface UserTableProps {
  users: UserSummary[]
  onSelect: (userId: string) => void
  onEdit: (user: UserSummary) => void
  updatingIds: Record<string, boolean>
}

export function UserTable({ users, onSelect, onEdit, updatingIds }: UserTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead className="hidden sm:table-cell">Role · Location</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="hidden sm:table-cell">Last active</TableHead>
          <TableHead className="w-[120px]">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id} className="cursor-pointer" onClick={() => onSelect(user.id)}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 ring-2 ring-muted">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">{user.name}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
            </TableCell>
            <TableCell className="hidden text-sm text-muted-foreground sm:table-cell">
              <div className="flex flex-col">
                <span>{user.role}</span>
                <span>{user.location}</span>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant={statusVariant[user.status]}>
                {user.status === 'active' ? 'Active' : user.status === 'invited' ? 'Invited' : 'Suspended'}
              </Badge>
            </TableCell>
            <TableCell className="hidden text-sm text-muted-foreground sm:table-cell">
              {formatRelativeDate(user.lastActive)}
            </TableCell>
            <TableCell onClick={(event) => event.stopPropagation()}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(user)}
                className="gap-2"
                disabled={!!updatingIds[user.id]}
              >
                <PencilLine className="h-4 w-4" />
                Edit
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

