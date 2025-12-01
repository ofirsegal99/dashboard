import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'

import {
  fetchUserActivityApi,
  fetchUserDetailsApi,
  fetchUsersApi,
  patchUserApi,
} from '@/api/mockUsers'
import type { ActivityLogItem, UserDetails, UserSummary } from '@/types/user'

type AsyncState = 'idle' | 'loading' | 'succeeded' | 'failed'

interface UsersState {
  ids: string[]
  entities: Record<string, UserSummary>
  status: AsyncState
  error?: string
  selectedUserId?: string
  selected: {
    data?: UserDetails
    status: AsyncState
    error?: string
  }
  activity: {
    data: ActivityLogItem[]
    status: AsyncState
    error?: string
  }
  updatingIds: Record<string, boolean>
  optimisticBackup: Record<string, UserSummary>
}

const initialState: UsersState = {
  ids: [],
  entities: {},
  status: 'idle',
  selected: {
    status: 'idle',
    data: undefined,
    error: undefined,
  },
  activity: {
    status: 'idle',
    data: [],
    error: undefined,
  },
  updatingIds: {},
  optimisticBackup: {},
}

const withError = (message: unknown) => (message instanceof Error ? message.message : 'Unknown error')

export const fetchUsers = createAsyncThunk<UserSummary[], void, { rejectValue: string }>(
  'users/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchUsersApi()
    } catch (error) {
      return rejectWithValue(withError(error))
    }
  },
)

export const fetchUserDetails = createAsyncThunk<UserDetails, string, { rejectValue: string }>(
  'users/fetchDetails',
  async (userId, { rejectWithValue }) => {
    try {
      return await fetchUserDetailsApi(userId)
    } catch (error) {
      return rejectWithValue(withError(error))
    }
  },
)

export const fetchUserActivity = createAsyncThunk<ActivityLogItem[], string, { rejectValue: string }>(
  'users/fetchActivity',
  async (userId, { rejectWithValue }) => {
    try {
      return await fetchUserActivityApi(userId)
    } catch (error) {
      return rejectWithValue(withError(error))
    }
  },
)

interface UpdateUserPayload {
  id: string
  name: string
  email: string
  status: UserSummary['status']
}

export const updateUser = createAsyncThunk<UserDetails, UpdateUserPayload, { rejectValue: string }>(
  'users/updateUser',
  async (payload, { rejectWithValue }) => {
    try {
      return await patchUserApi(payload)
    } catch (error) {
      return rejectWithValue(withError(error))
    }
  },
)

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSelectedUser(state, action: PayloadAction<string | undefined>) {
      state.selectedUserId = action.payload
      if (!action.payload) {
        state.selected = { status: 'idle', data: undefined, error: undefined }
        state.activity = { status: 'idle', data: [], error: undefined }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
        state.error = undefined
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.ids = action.payload.map((user) => user.id)
        state.entities = action.payload.reduce<Record<string, UserSummary>>((acc, user) => {
          acc[user.id] = user
          return acc
        }, {})
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Unable to load users'
      })

      .addCase(fetchUserDetails.pending, (state, action) => {
        state.selected.status = 'loading'
        state.selected.error = undefined
        state.selectedUserId = action.meta.arg
      })
      .addCase(fetchUserDetails.fulfilled, (state, action) => {
        state.selected.status = 'succeeded'
        state.selected.data = action.payload
        state.selectedUserId = action.payload.id
        state.entities[action.payload.id] = {
          id: action.payload.id,
          name: action.payload.name,
          email: action.payload.email,
          status: action.payload.status,
          role: action.payload.role,
          location: action.payload.location,
          lastActive: action.payload.lastActive,
          avatar: action.payload.avatar,
        }
        if (!state.ids.includes(action.payload.id)) {
          state.ids.push(action.payload.id)
        }
      })
      .addCase(fetchUserDetails.rejected, (state, action) => {
        state.selected.status = 'failed'
        state.selected.error = action.payload ?? 'Unable to load user'
      })

      .addCase(fetchUserActivity.pending, (state) => {
        state.activity.status = 'loading'
        state.activity.error = undefined
      })
      .addCase(fetchUserActivity.fulfilled, (state, action) => {
        state.activity.status = 'succeeded'
        state.activity.data = action.payload
      })
      .addCase(fetchUserActivity.rejected, (state, action) => {
        state.activity.status = 'failed'
        state.activity.error = action.payload ?? 'Unable to load activity'
      })

      .addCase(updateUser.pending, (state, action) => {
        const { id, ...draft } = action.meta.arg
        state.updatingIds[id] = true
        state.selected.error = undefined

        if (state.entities[id]) {
          state.optimisticBackup[id] = state.entities[id]
          state.entities[id] = { ...state.entities[id], ...draft }
        }
        if (state.selected.data?.id === id) {
          state.selected.data = { ...state.selected.data, ...draft }
        }
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const payload = action.payload
        state.updatingIds[payload.id] = false
        delete state.optimisticBackup[payload.id]
        state.entities[payload.id] = {
          id: payload.id,
          name: payload.name,
          email: payload.email,
          status: payload.status,
          role: payload.role,
          location: payload.location,
          lastActive: payload.lastActive,
          avatar: payload.avatar,
        }
        if (state.selected.data?.id === payload.id) {
          state.selected.data = payload
        }
      })
      .addCase(updateUser.rejected, (state, action) => {
        const id = action.meta.arg.id
        state.updatingIds[id] = false
        const backup = state.optimisticBackup[id]
        if (backup) {
          state.entities[id] = backup
          delete state.optimisticBackup[id]
        }
        state.selected.error = action.payload ?? 'Unable to update user'
      })
  },
})

export const { setSelectedUser } = usersSlice.actions

export default usersSlice.reducer

