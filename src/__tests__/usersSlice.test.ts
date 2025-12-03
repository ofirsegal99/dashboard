import reducer, { fetchUsers, updateUser } from '@/features/users/usersSlice'
import type { UserSummary } from '@/types/user'

const baseUser: UserSummary = {
  id: 'USR-TEST',
  name: 'Test User',
  email: 'test@gmail.com',
  status: 'active',
  role: 'Ops',
  location: 'Remote',
  lastActive: new Date().toISOString(),
  avatar: '',
}

describe('usersSlice optimistic workflow', () => {
  it('rolls back when an update fails', () => {
    const populated = reducer(undefined, {
      type: fetchUsers.fulfilled.type,
      payload: [baseUser],
    })

    const payload = { id: baseUser.id, name: 'Updated', email: baseUser.email, status: 'suspended' as const }

    const pendingState = reducer(populated, {
      type: updateUser.pending.type,
      meta: { arg: payload },
    })

    expect(pendingState.entities[baseUser.id]?.name).toBe('Updated')
    expect(pendingState.optimisticBackup[baseUser.id]).toEqual(baseUser)

    const rejectedState = reducer(pendingState, {
      type: updateUser.rejected.type,
      meta: { arg: payload },
      payload: 'Network',
    })

    expect(rejectedState.entities[baseUser.id]).toEqual(baseUser)
    expect(rejectedState.optimisticBackup[baseUser.id]).toBeUndefined()
  })
})

