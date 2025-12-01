import reducer, { resetFilters, setPage, setSearch, setStatus } from '@/features/filters/filtersSlice'

describe('filtersSlice', () => {
  it('resets the page whenever the search term changes', () => {
    const initial = reducer(undefined, setPage(3))
    const updated = reducer(initial, setSearch('amelia'))
    expect(updated.page).toBe(1)
    expect(updated.search).toBe('amelia')
  })

  it('returns to defaults on reset', () => {
    const mutated = reducer(
      reducer(undefined, setStatus('invited')),
      setSearch('test'),
    )
    const reset = reducer(mutated, resetFilters())
    expect(reset).toEqual({
      search: '',
      status: 'all',
      page: 1,
      pageSize: 6,
    })
  })
})

