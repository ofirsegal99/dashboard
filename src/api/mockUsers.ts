import type { ActivityLogItem, UserDetails, UserStatus, UserSummary } from '@/types/user'

const baseUsers: UserDetails[] = [
  {
    id: 'USR-1001',
    name: 'Amelia Stone',
    email: 'amelia.stone@stargo.co',
    status: 'active',
    role: 'VP Operations',
    location: 'New York, USA',
    lastActive: '2025-11-25T09:15:00Z',
    avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Amelia',
    phone: '+1 (917) 555-0182',
    teams: ['Vendor Success', 'Procurement'],
    createdAt: '2021-04-13T10:00:00Z',
    bio: 'Drives supplier strategy and oversees marketplace performance.',
    directReports: 6,
  },
  {
    id: 'USR-1002',
    name: 'Marco Chen',
    email: 'marco.chen@stargo.co',
    status: 'active',
    role: 'Senior Data Analyst',
    location: 'Tel Aviv, Israel',
    lastActive: '2025-11-26T06:42:00Z',
    avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Marco',
    phone: '+972 54-555-2119',
    teams: ['Insights'],
    createdAt: '2022-02-03T08:30:00Z',
    bio: 'Owns experimentation pipeline and reporting for vendor health.',
    directReports: 0,
  },
  {
    id: 'USR-1003',
    name: 'Nia Patel',
    email: 'nia.patel@stargo.co',
    status: 'invited',
    role: 'CX Strategist',
    location: 'London, UK',
    lastActive: '2025-11-24T17:12:00Z',
    avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Nia',
    phone: '+44 20 5554 8891',
    teams: ['Customer Experience'],
    createdAt: '2023-10-22T12:10:00Z',
    bio: 'Designs onboarding journeys for enterprise buyers.',
    directReports: 2,
  },
  {
    id: 'USR-1004',
    name: 'Omar Rami',
    email: 'omar.rami@stargo.co',
    status: 'suspended',
    role: 'Marketplace Manager',
    location: 'Dubai, UAE',
    lastActive: '2025-11-20T21:46:00Z',
    avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Omar',
    phone: '+971 52 552 1088',
    teams: ['Marketplace Integrity'],
    createdAt: '2020-11-02T09:45:00Z',
    bio: 'Temporarily suspended during audit of partner portfolio.',
    directReports: 4,
  },
  {
    id: 'USR-1005',
    name: 'Sienna Park',
    email: 'sienna.park@stargo.co',
    status: 'active',
    role: 'Design Systems Lead',
    location: 'Seoul, South Korea',
    lastActive: '2025-11-26T02:27:00Z',
    avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Sienna',
    phone: '+82 10-5555-4467',
    teams: ['Product Design'],
    createdAt: '2021-08-19T11:20:00Z',
    bio: 'Owns Reeco’s design language and accessibility governance.',
    directReports: 3,
  },
  {
    id: 'USR-1006',
    name: 'Theo Gabriel',
    email: 'theo.gabriel@stargo.co',
    status: 'invited',
    role: 'Finance Partner',
    location: 'Austin, USA',
    lastActive: '2025-11-19T12:00:00Z',
    avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Theo',
    phone: '+1 (512) 555-0194',
    teams: ['Finance'],
    createdAt: '2024-07-01T09:00:00Z',
    bio: 'Integrates spend insights with FP&A workflows.',
    directReports: 0,
  },
  // Synthetic users for a total of 40 (USERS-1007 to USERS-1040)
  ...Array.from({ length: 34 }, (_, i) => {
    const userNum = 1007 + i;
    const names = [
      'Alex Kim', 'Jordan Lee', 'Jamie Rivera', 'Morgan Black', 'Taylor Singh',
      'Casey Liu', 'Robin Scott', 'Quinn Carter', 'Avery Bell', 'Skyler Adams',
      'Peyton Murphy', 'Drew Bailey', 'Corey Brooks', 'Riley Cooper', 'Sawyer Diaz',
      'Emerson Ellis', 'Parker Ford', 'Finley Gray', 'Harper Hayes', 'Charlie James',
      'Justice Kelly', 'Kendall Lane', 'Marlowe Nash', 'Oakley Pierce', 'Reese Quinn',
      'Spencer Rowe', 'Tatum Shaw', 'Val Taylor', 'Winter Underwood', 'Zion Vega',
      'Aspen Wade', 'Brett Young', 'Dakota Zane', 'Jean Smith'
    ];
    const exampleRoles = [
      'Engineer', 'QA Analyst', 'Sales Manager', 'Marketing Lead', 'Support Specialist',
      'Legal Counsel', 'Head of Partnerships', 'Backend Developer', 'Frontend Developer', 'Cloud Architect',
      'DevOps Engineer', 'Business Analyst', 'HR Generalist', 'Recruiter', 'Procurement Lead',
      'Strategy Consultant', 'Data Scientist', 'Machine Learning Lead', 'Account Executive', 'Scrum Master',
      'Designer', 'Content Lead', 'Community Manager', 'International Ops', 'UI/UX Designer',
      'Mobile Lead', 'Platform Owner', 'Fullstack Dev', 'IT Coordinator', 'Documentation Manager',
      'Communications', 'Growth Hacker', 'Solutions Architect', 'Network Engineer'
    ];
    const statuses: UserStatus[] = ['active', 'invited', 'suspended'];
    const locations = [
      'Paris, France', 'Madrid, Spain', 'Toronto, Canada', 'Berlin, Germany', 'Oslo, Norway',
      'Rome, Italy', 'Budapest, Hungary', 'Singapore', 'Mexico City, Mexico', 'Sydney, Australia',
      'Stockholm, Sweden', 'Zurich, Switzerland', 'Cape Town, South Africa', 'Beijing, China', 'Hong Kong',
      'Tokyo, Japan', 'Delhi, India', 'Bangalore, India', 'Sao Paulo, Brazil', 'Rio, Brazil',
      'San Francisco, USA', 'Chicago, USA', 'Boston, USA', 'Portland, USA', 'Washington DC, USA',
      'Los Angeles, USA', 'Moscow, Russia', 'Copenhagen, Denmark', 'Brussels, Belgium', 'Vienna, Austria',
      'Helsinki, Finland', 'Prague, Czech Republic', 'Dublin, Ireland', 'Edinburgh, UK'
    ];
    const now = Date.now();
    return {
      id: `USR-${userNum}`,
      name: names[i % names.length],
      email: `${names[i % names.length].toLowerCase().replace(' ', '.')}@stargo.co`,
      status: statuses[i % statuses.length],
      role: exampleRoles[i % exampleRoles.length],
      location: locations[i % locations.length],
      lastActive: new Date(now - ((i + 1) * 60 * 60 * 1000 * (2 + (i % 5)))).toISOString(),
      avatar: `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(names[i % names.length].split(' ')[0])}`,
      phone: `+${(30 + i).toString()} (555) 01${(80 + i).toString().padStart(2, '0')}`,
      teams: [
        ['Growth', 'Sales', 'Engineering', 'Ops', 'Design'][i % 5],
        ...(i % 3 === 0 ? ['International'] : [])
      ],
      createdAt: new Date(now - ((i + 100) * 24 * 60 * 60 * 1000)).toISOString(),
      bio: `Auto-generated user ${names[i % names.length]} for testing purposes.`,
      directReports: i % 7,
    } as UserDetails;
  }),
];

const activityLog: ActivityLogItem[] = [
  {
    id: 'ACT-9001',
    userId: 'USR-1001',
    timestamp: '2025-11-25T09:15:00Z',
    action: 'Approved vendor onboarding workflow',
    channel: 'web',
    metadata: 'Vendor: FreshCo',
  },
  {
    id: 'ACT-9002',
    userId: 'USR-1002',
    timestamp: '2025-11-26T06:42:00Z',
    action: 'Published Q4 insights dashboard',
    channel: 'web',
    metadata: 'Audience: exec-suite',
  },
  {
    id: 'ACT-9003',
    userId: 'USR-1003',
    timestamp: '2025-11-24T17:12:00Z',
    action: 'Updated CX journey template',
    channel: 'web',
  },
  {
    id: 'ACT-9004',
    userId: 'USR-1004',
    timestamp: '2025-11-20T21:46:00Z',
    action: 'Flagged supplier discrepancy',
    channel: 'api',
    metadata: 'Severity: high',
  },
  {
    id: 'ACT-9005',
    userId: 'USR-1005',
    timestamp: '2025-11-26T02:27:00Z',
    action: 'Shipped accessibility tokens v2',
    channel: 'web',
  },
  {
    id: 'ACT-9006',
    userId: 'USR-1006',
    timestamp: '2025-11-19T12:00:00Z',
    action: 'Reviewed spend anomaly report',
    channel: 'mobile',
  },
]

const deepClone = <T>(value: T): T =>
  typeof structuredClone === 'function' ? structuredClone(value) : JSON.parse(JSON.stringify(value))

let usersDb = [...baseUsers]

const delay = (min = 400, max = 1100) =>
  new Promise((resolve) => setTimeout(resolve, Math.floor(Math.random() * (max - min)) + min))

const maybeFail = (rate = 0.08) => {
  if (Math.random() < rate) {
    throw new Error('Network flake: please retry')
  }
}

export async function fetchUsersApi(): Promise<UserSummary[]> {
  await delay()
  maybeFail()
  return usersDb.map(
    ({ id, name, email, status, role, location, lastActive, avatar }): UserSummary => ({
      id,
      name,
      email,
      status,
      role,
      location,
      lastActive,
      avatar,
    }),
  )
}

export async function fetchUserDetailsApi(userId: string): Promise<UserDetails> {
  await delay()
  maybeFail(0.05)
  const user = usersDb.find((u) => u.id === userId)
  if (!user) {
    throw new Error('User not found')
  }
  return deepClone(user)
}

export async function fetchUserActivityApi(userId: string): Promise<ActivityLogItem[]> {
  await delay(300, 900)
  maybeFail(0.05)
  return activityLog.filter((item) => item.userId === userId).map((item) => ({ ...item }))
}

interface PatchUserPayload {
  id: string
  name: string
  email: string
  status: UserStatus
}

export async function patchUserApi(payload: PatchUserPayload): Promise<UserDetails> {
  await delay()
  maybeFail(0.2)

  const index = usersDb.findIndex((u) => u.id === payload.id)
  if (index === -1) {
    throw new Error('User not found')
  }

  usersDb[index] = {
    ...usersDb[index],
    ...payload,
    lastActive: new Date().toISOString(),
  }

  return deepClone(usersDb[index])
}

