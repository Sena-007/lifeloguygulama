export interface User {
  id: string
  email: string
  created_at: string
  interests?: string[]
}

export interface Movie {
  id: string
  user_id: string
  title: string
  type: 'movie' | 'series'
  genre: string
  rating: number
  watched_date: string
  created_at: string
}

export interface Music {
  id: string
  user_id: string
  artist: string
  title: string
  mood: string
  created_at: string
}

export interface Place {
  id: string
  user_id: string
  name: string
  status: 'visited' | 'planned'
  notes?: string
  created_at: string
}

export interface Hobby {
  id: string
  user_id: string
  name: string
  duration?: number
  progress?: string
  created_at: string
}

export interface AIInsight {
  id: string
  user_id: string
  content: string
  type: 'summary' | 'recommendation'
  created_at: string
}
