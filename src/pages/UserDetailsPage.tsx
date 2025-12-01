import { useEffect, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Activity, ArrowLeft, Mail, MapPin, Phone, Shield, Users } from 'lucide-react'

import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ErrorState } from '@/components/feedback/ErrorState'
import { EmptyState } from '@/components/feedback/EmptyState'
import { fetchUserActivity, fetchUserDetails, setSelectedUser } from '@/features/users/usersSlice'
import { formatDate, formatRelativeDate } from '@/utils/date'

export function UserDetailsPage() {
  const { userId } = useParams()
  const dispatch = useAppDispatch()

  const { selected, activity } = useAppSelector((state) => state.users)

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserDetails(userId))
      dispatch(fetchUserActivity(userId))
    }
    return () => {
      dispatch(setSelectedUser(undefined))
    }
  }, [dispatch, userId])

  const statusLabel = selected.data?.status
    ? selected.data.status === 'active'
      ? 'Active'
      : selected.data.status === 'invited'
        ? 'Invited'
        : 'Suspended'
    : ''

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" className="gap-2" asChild>
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Back to directory
          </Link>
        </Button>
        <Badge variant="outline" className="text-xs uppercase tracking-wide">
          {selected.data ? formatRelativeDate(selected.data.lastActive) : '—'}
        </Badge>
      </div>

      {selected.status === 'loading' && (
        <Card className="space-y-4 p-6">
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-32 w-full" />
        </Card>
      )}

      {selected.status === 'failed' && selected.error && (
        <ErrorState description={selected.error} onRetry={() => userId && dispatch(fetchUserDetails(userId))} />
      )}

      {selected.status === 'succeeded' && selected.data && (
        <>
          <Card className="grid gap-6 p-6 md:grid-cols-[280px_1fr]">
            <div className="flex flex-col items-center gap-4 rounded-xl border bg-muted/30 p-6 text-center">
              <Avatar className="h-24 w-24 ring-4 ring-background">
                <AvatarImage src={selected.data.avatar} alt={selected.data.name} />
                <AvatarFallback>{selected.data.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-semibold">{selected.data.name}</h2>
                <p className="text-sm text-muted-foreground">{selected.data.role}</p>
              </div>
              <Badge
                variant={
                  selected.data.status === 'active'
                    ? 'success'
                    : selected.data.status === 'invited'
                      ? 'warning'
                      : 'destructive'
                }
              >
                {statusLabel}
              </Badge>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center justify-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {selected.data.location}
                </p>
                <p className="flex items-center justify-center gap-2">
                  <Shield className="h-4 w-4" />
                  Member since {formatDate(selected.data.createdAt)}
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">About</p>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{selected.data.bio}</p>
              </div>
              <Separator />
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoLine icon={<Mail className="h-4 w-4" />} label="Email" value={selected.data.email} />
                <InfoLine icon={<Phone className="h-4 w-4" />} label="Phone" value={selected.data.phone} />
                <InfoLine
                  icon={<Activity className="h-4 w-4" />}
                  label="Direct reports"
                  value={`${selected.data.directReports} people`}
                />
                <InfoLine
                  icon={<Users className="h-4 w-4" />}
                  label="Teams"
                  value={selected.data.teams.join(', ')}
                />
              </div>
            </div>
          </Card>

          <Tabs defaultValue="activity" className="space-y-4">
            <TabsList>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="profile">Profile timeline</TabsTrigger>
            </TabsList>
            <TabsContent value="activity" className="space-y-4">
              {activity.status === 'loading' && (
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <Skeleton key={index} className="h-16 w-full" />
                  ))}
                </div>
              )}
              {activity.status === 'failed' && activity.error && (
                <ErrorState
                  description={activity.error}
                  onRetry={() => userId && dispatch(fetchUserActivity(userId))}
                />
              )}
              {activity.status === 'succeeded' && activity.data.length === 0 && (
                <EmptyState
                  title="No activity yet"
                  description="This person has not generated any events."
                />
              )}
              {activity.status === 'succeeded' && activity.data.length > 0 && (
                <div className="space-y-3">
                  {activity.data.map((entry) => (
                    <Card key={entry.id}>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0">
                        <CardTitle className="text-base">{entry.action}</CardTitle>
                        <Badge variant="outline" className="text-xs capitalize">
                          {entry.channel}
                        </Badge>
                      </CardHeader>
                      <CardContent className="text-sm text-muted-foreground">
                        <p>{formatDate(entry.timestamp, { hour: 'numeric', minute: 'numeric' })}</p>
                        {entry.metadata && <p className="mt-2 text-xs uppercase">{entry.metadata}</p>}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
            <TabsContent value="profile">
              <EmptyState
                title="Timeline coming soon"
                description="We are working on surfacing hiring and review milestones."
              />
            </TabsContent>
          </Tabs>
        </>
      )}
    </section>
  )
}

function InfoLine({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <div className="rounded-lg bg-muted/60 p-2 text-muted-foreground">{icon}</div>
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="font-medium text-foreground">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}

