import { configureStore } from '@reduxjs/toolkit'

import filtersReducer from '@/features/filters/filtersSlice'
import usersReducer from '@/features/users/usersSlice'

export const store = configureStore({
  reducer: {
    users: usersReducer,
    filters: filtersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

