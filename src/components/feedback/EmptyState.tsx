import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface EmptyStateProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  illustration?: ReactNode
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  illustration,
}: EmptyStateProps) {
  return (
    <Card className="text-center">
      <CardHeader className="space-y-2">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
          {illustration}
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {actionLabel && (
        <CardContent>
          <Button onClick={onAction}>{actionLabel}</Button>
        </CardContent>
      )}
    </Card>
  )
}

