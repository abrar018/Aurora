export const household = {
  name: 'Maple House',
  city: 'Calgary',
  members: [
    { id: 'alex', name: 'Alex', role: 'Grocery shopper' },
    { id: 'sam', name: 'Sam', role: 'Household member' },
  ],
} as const

export type MemberId = typeof household.members[number]['id']
