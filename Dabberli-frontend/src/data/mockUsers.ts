// Added based on conversation requirement
export type MockUser = { id: string; name: string; isProvider?: boolean }
export const mockUsers: MockUser[] = [
  { id: 'u1', name: 'محمد' },
  { id: 'u2', name: 'أحمد', isProvider: true }
]