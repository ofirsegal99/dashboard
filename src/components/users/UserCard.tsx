import { ArrowUpRight, PencilLine } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import type { UserSummary } from '@/types/user'
import { formatRelativeDate } from '@/utils/date'

const label: Record<UserSummary['status'], string> = {
  active: 'Active',
  invited: 'Invited',
  suspended: 'Suspended',
}

const variant: Record<UserSummary['status'], 'success' | 'warning' | 'destructive'> = {
  active: 'success',
  invited: 'warning',
  suspended: 'destructive',
}

interface UserCardProps {
  user: UserSummary
  onSelect: (id: string) => void
  onEdit: (user: UserSummary) => void
  busy?: boolean
}

export function UserCard({ user, onSelect, onEdit, busy }: UserCardProps) {
  return (
    <Card className="sm:hidden">
      <CardHeader className="flex flex-row items-center gap-3 space-y-0" onClick={() => onSelect(user.id)}>
        <Avatar className="h-12 w-12 ring-2 ring-muted">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="text-base">{user.name}</CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </div>
        <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-muted-foreground">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">{user.role}</p>
            <p>{user.location}</p>
          </div>
          <Badge variant={variant[user.status]}>{label[user.status]}</Badge>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Last active</p>
          <p className="font-medium text-foreground">{formatRelativeDate(user.lastActive)}</p>
        </div>
        <Button
          variant="outline"
          className="w-full gap-2"
          onClick={() => onEdit(user)}
          disabled={busy}
        >
          <PencilLine className="h-4 w-4" />
          Edit details
        </Button>
      </CardContent>
    </Card>
  )
}

