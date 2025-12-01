import { Button } from '@/components/ui/button'

interface UserPaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export function UserPagination({ page, totalPages, onChange }: UserPaginationProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-card/60 p-4 text-sm">
      <p className="text-muted-foreground">
        Page {page} of {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

