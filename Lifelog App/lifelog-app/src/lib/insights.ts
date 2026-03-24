import { Movie, Music, Place, Hobby } from '@/types'

export interface Insight {
  id: string
  type: 'summary' | 'statistic' | 'trend'
  title: string
  content: string
  icon: string
}

export class InsightEngine {
  static generateWeeklyInsights(
    movies: Movie[], 
    music: Music[], 
    places: Place[], 
    hobbies: Hobby[]
  ): Insight[] {
    const insights: Insight[] = []
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
    
    const recentMovies = movies.filter(m => new Date(m.watched_date) > oneWeekAgo)
    const recentMusic = music.filter(m => new Date(m.created_at) > oneWeekAgo)
    const recentPlaces = places.filter(p => new Date(p.created_at) > oneWeekAgo)
    const recentHobbies = hobbies.filter(h => new Date(h.created_at) > oneWeekAgo)
    
    if (recentMovies.length > 0) {
      const totalHours = recentMovies.length * 2
      const avgRating = recentMovies.reduce((sum, m) => sum + m.rating, 0) / recentMovies.length
      
      insights.push({
        id: 'movies-weekly',
        type: 'summary',
        title: 'Film İstatistiği',
        content: `Bu hafta ${recentMovies.length} film/dizi izlediniz (yaklaşık ${totalHours} saat). Ortalama puanınız: ${avgRating.toFixed(1)}/5`,
        icon: '🎬'
      })
    }
    
    if (recentMusic.length > 0) {
      const moodCount: Record<string, number> = {}
      recentMusic.forEach(track => {
        moodCount[track.mood] = (moodCount[track.mood] || 0) + 1
      })
      
      const dominantMood = Object.entries(moodCount)
        .sort(([,a], [,b]) => b - a)[0]?.[0]
      
      insights.push({
        id: 'music-weekly',
        type: 'trend',
        title: 'Müzik Eğilimi',
        content: `Bu hafta en çok "${dominantMood}" modunda müzik dinlediniz (${moodCount[dominantMood]} parça)`,
        icon: '🎵'
      })
    }
    
    if (recentPlaces.length > 0) {
      const visitedCount = recentPlaces.filter(p => p.status === 'visited').length
      const plannedCount = recentPlaces.filter(p => p.status === 'planned').length
      
      insights.push({
        id: 'places-weekly',
        type: 'statistic',
        title: 'Gezi Planları',
        content: `Bu hafta ${visitedCount} yeni yer gezdiniz, ${plannedCount} yeni yer planladınız`,
        icon: '📍'
      })
    }
    
    if (recentHobbies.length > 0) {
      const totalHours = recentHobbies.reduce((sum, h) => sum + (h.duration || 0), 0)
      
      insights.push({
        id: 'hobbies-weekly',
        type: 'summary',
        title: 'Hobi Aktiviteleri',
        content: `Bu hafta hobilerinize ${totalHours} saat ayırdınız (${recentHobbies.length} farklı aktivite)`,
        icon: '🎨'
      })
    }
    
    const totalActivities = recentMovies.length + recentMusic.length + recentPlaces.length + recentHobbies.length
    
    if (totalActivities > 0) {
      insights.push({
        id: 'overall-weekly',
        type: 'summary',
        title: 'Genel Bakış',
        content: `Bu hafta toplam ${totalActivities} yaşam aktivitesi kaydettiniz. Harika gidiyorsun!`,
        icon: '📊'
      })
    }
    
    return insights
  }
  
  static generateMonthlyInsights(
    movies: Movie[], 
    music: Music[], 
    places: Place[], 
    hobbies: Hobby[]
  ): Insight[] {
    const insights: Insight[] = []
    const oneMonthAgo = new Date()
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
    
    const monthlyMovies = movies.filter(m => new Date(m.watched_date) > oneMonthAgo)
    const monthlyMusic = music.filter(m => new Date(m.created_at) > oneMonthAgo)
    const monthlyPlaces = places.filter(p => new Date(p.created_at) > oneMonthAgo)
    const monthlyHobbies = hobbies.filter(h => new Date(h.created_at) > oneMonthAgo)
    
    if (monthlyMovies.length > 0) {
      const genreCount: Record<string, number> = {}
      monthlyMovies.forEach(movie => {
        genreCount[movie.genre] = (genreCount[movie.genre] || 0) + 1
      })
      
      const favoriteGenre = Object.entries(genreCount)
        .sort(([,a], [,b]) => b - a)[0]?.[0]
      
      insights.push({
        id: 'movies-monthly',
        type: 'trend',
        title: 'Film Tercihi',
        content: `Bu ay en çok "${favoriteGenre}" türündeki filmleri izlediniz (${genreCount[favoriteGenre]} film)`,
        icon: '🎬'
      })
    }
    
    if (monthlyMusic.length > 0) {
      const artistCount: Record<string, number> = {}
      monthlyMusic.forEach(track => {
        artistCount[track.artist] = (artistCount[track.artist] || 0) + 1
      })
      
      const topArtist = Object.entries(artistCount)
        .sort(([,a], [,b]) => b - a)[0]?.[0]
      
      insights.push({
        id: 'music-monthly',
        type: 'trend',
        title: 'En Sevilen Sanatçı',
        content: `Bu ay en çok "${topArtist}" dinlediniz (${artistCount[topArtist]} parça)`,
        icon: '🎵'
      })
    }
    
    if (monthlyPlaces.length > 0) {
      const visitedPlaces = monthlyPlaces.filter(p => p.status === 'visited')
      const uniqueNames = new Set(visitedPlaces.map(p => p.name)).size
      
      insights.push({
        id: 'places-monthly',
        type: 'statistic',
        title: 'Keşif',
        content: `Bu ay ${uniqueNames} farklı yeni yer keşfettiniz`,
        icon: '📍'
      })
    }
    
    if (monthlyHobbies.length > 0) {
      const hobbyNames = monthlyHobbies.map(h => h.name)
      const uniqueHobbies = new Set(hobbyNames).size
      
      insights.push({
        id: 'hobbies-monthly',
        type: 'statistic',
        title: 'Hobi Çeşitliliği',
        content: `Bu ay ${uniqueHobbies} farklı hobi ile ilgilendiniz`,
        icon: '🎨'
      })
    }
    
    return insights
  }
  
  static generateAllTimeInsights(
    movies: Movie[], 
    music: Music[], 
    places: Place[], 
    hobbies: Hobby[]
  ): Insight[] {
    const insights: Insight[] = []
    
    if (movies.length > 0) {
      const avgRating = movies.reduce((sum, m) => sum + m.rating, 0) / movies.length
      const genreCount: Record<string, number> = {}
      movies.forEach(movie => {
        genreCount[movie.genre] = (genreCount[movie.genre] || 0) + 1
      })
      
      const favoriteGenre = Object.entries(genreCount)
        .sort(([,a], [,b]) => b - a)[0]?.[0]
      
      insights.push({
        id: 'movies-alltime',
        type: 'summary',
        title: 'Film Arşivi',
        content: `Toplam ${movies.length} film/dizi izlediniz. En sevdiğiniz tür: ${favoriteGenre}. Ortalama puan: ${avgRating.toFixed(1)}/5`,
        icon: '🎬'
      })
    }
    
    if (music.length > 0) {
      const uniqueArtists = new Set(music.map(m => m.artist)).size
      
      insights.push({
        id: 'music-alltime',
        type: 'statistic',
        title: 'Müzik Kütüphanesi',
        content: `Toplam ${music.length} parça dinlediniz. ${uniqueArtists} farklı sanatçı keşfettiniz`,
        icon: '🎵'
      })
    }
    
    if (places.length > 0) {
      const visitedCount = places.filter(p => p.status === 'visited').length
      const plannedCount = places.filter(p => p.status === 'planned').length
      
      insights.push({
        id: 'places-alltime',
        type: 'summary',
        title: 'Gezi Haritası',
        content: `${visitedCount} yer gezdiniz, ${plannedCount} yer gezmeyi planlıyorsunuz`,
        icon: '📍'
      })
    }
    
    if (hobbies.length > 0) {
      const totalHours = hobbies.reduce((sum, h) => sum + (h.duration || 0), 0)
      
      insights.push({
        id: 'hobbies-alltime',
        type: 'summary',
        title: 'Hobi İstatistiği',
        content: `Toplam ${totalHours} saat hobilerinize ayırdınız. ${hobbies.length} farklı aktivite kaydettiniz`,
        icon: '🎨'
      })
    }
    
    return insights
  }
}
