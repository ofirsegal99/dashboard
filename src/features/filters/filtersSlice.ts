import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type UserStatusFilter = 'all' | 'active' | 'invited' | 'suspended'

export interface FiltersState {
  search: string
  status: UserStatusFilter
  page: number
  pageSize: number
}

const initialState: FiltersState = {
  search: '',
  status: 'all',
  page: 1,
  pageSize: 6,
}

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
      state.page = 1
    },
    setStatus(state, action: PayloadAction<UserStatusFilter>) {
      state.status = action.payload
      state.page = 1
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
    resetFilters() {
      return initialState
    },
  },
})

export const { setSearch, setStatus, setPage, resetFilters } = filtersSlice.actions

export default filtersSlice.reducer

