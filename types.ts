export type Role = 'client' | 'attorney';
export interface Question { id: number; question: string }
export interface Draft { answers: Record<string, string>; comments: string }
export interface Response extends Draft { attorney_id: string; submitted: boolean }
