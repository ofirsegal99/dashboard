export type UserStatus = 'active' | 'invited' | 'suspended'

export interface UserSummary {
  id: string
  name: string
  email: string
  status: UserStatus
  role: string
  location: string
  lastActive: string
  avatar: string
}

export interface UserDetails extends UserSummary {
  phone: string
  teams: string[]
  createdAt: string
  bio: string
  directReports: number
}

export interface ActivityLogItem {
  id: string
  userId: string
  timestamp: string
  action: string
  channel: 'web' | 'mobile' | 'api'
  metadata?: string
}

