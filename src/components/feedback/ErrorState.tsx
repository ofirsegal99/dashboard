import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ErrorStateProps {
  title?: string
  description: string
  onRetry?: () => void
  actionLabel?: string
  icon?: ReactNode
}

export function ErrorState({
  title = 'Something broke',
  description,
  onRetry,
  actionLabel = 'Try again',
  icon,
}: ErrorStateProps) {
  return (
    <Card className="border-destructive/30 bg-destructive/5 text-left">
      <CardHeader className="flex flex-row items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          {icon}
        </div>
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="text-destructive/80">{description}</CardDescription>
        </div>
      </CardHeader>
      {onRetry && (
        <CardContent>
          <Button variant="destructive" onClick={onRetry}>
            {actionLabel}
          </Button>
        </CardContent>
      )}
    </Card>
  )
}

