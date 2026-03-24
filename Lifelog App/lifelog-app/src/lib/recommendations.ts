import { Movie, Music, Place, Hobby } from '@/types'

export interface Recommendation {
  id: string
  type: 'movie' | 'music' | 'place' | 'hobby'
  title: string
  description: string
  reason: string
  category?: string
}

export class RecommendationEngine {
  static generateMovieRecommendations(movies: Movie[]): Recommendation[] {
    const genreCount: Record<string, number> = {}
    const highRatedMovies = movies.filter(m => m.rating >= 4)
    
    highRatedMovies.forEach(movie => {
      genreCount[movie.genre] = (genreCount[movie.genre] || 0) + 1
    })
    
    const favoriteGenre = Object.entries(genreCount)
      .sort(([,a], [,b]) => b - a)[0]?.[0]
    
    const recommendations: Recommendation[] = []
    
    if (favoriteGenre) {
      const movieDatabase: Record<string, string[]> = {
        'Aksiyon': ['John Wick 4', 'Mission: Impossible - Dead Reckoning', 'The Batman'],
        'Komedi': ['Everything Everywhere All at Once', 'The Grand Budapest Hotel', 'Booksmart'],
        'Dram': ['The Shawshank Redemption', 'Forrest Gump', 'The Godfather'],
        'Bilim Kurgu': ['Dune', 'Blade Runner 2049', 'Interstellar'],
        'Korku': ['Hereditary', 'A Quiet Place', 'Get Out'],
        'Romantik': ['La La Land', 'The Notebook', 'Pride and Prejudice']
      }
      
      const genreMovies = movieDatabase[favoriteGenre] || []
      genreMovies.slice(0, 3).forEach((title, index) => {
        recommendations.push({
          id: `movie-${index}`,
          type: 'movie',
          title,
          description: `${favoriteGenre} türünde bir film`,
          reason: `${favoriteGenre} türündeki diğer filmlerinizi beğendiniz`,
          category: favoriteGenre
        })
      })
    }
    
    return recommendations
  }
  
  static generateMusicRecommendations(music: Music[]): Recommendation[] {
    const artistCount: Record<string, number> = {}
    const moodCount: Record<string, number> = {}
    
    music.forEach(track => {
      artistCount[track.artist] = (artistCount[track.artist] || 0) + 1
      moodCount[track.mood] = (moodCount[track.mood] || 0) + 1
    })
    
    const favoriteMood = Object.entries(moodCount)
      .sort(([,a], [,b]) => b - a)[0]?.[0]
    
    const recommendations: Recommendation[] = []
    
    if (favoriteMood) {
      const musicDatabase: Record<string, string[]> = {
        'Mutlu': ['Pharrell Williams - Happy', 'Justin Timberlake - Can\'t Stop the Feeling', 'Katy Perry - Roar'],
        'Odaklanmış': ['Ludovico Einaudi - Nuvole Bianche', 'Max Richter - On the Nature of Daylight', 'Brian Eno - Music for Airports'],
        'Rahat': ['Norah Jones - Don\'t Know Why', 'Billie Holiday - Blue Moon', 'Chet Baker - Almost Blue'],
        'Enerjik': ['Daft Punk - One More Time', 'The Chemical Brothers - Galvanize', 'Fatboy Slim - Right Here Right Now'],
        'Melankolik': ['Radiohead - Creep', 'The Smiths - There Is a Light That Never Goes Out', 'Joy Division - Love Will Tear Us Apart']
      }
      
      const moodTracks = musicDatabase[favoriteMood] || []
      moodTracks.slice(0, 3).forEach((track, index) => {
        const [artist, title] = track.split(' - ')
        recommendations.push({
          id: `music-${index}`,
          type: 'music',
          title: track,
          description: `${favoriteMood} modu için müzik`,
          reason: `${favoriteMood} modunda müzik dinliyorsunuz`,
          category: favoriteMood
        })
      })
    }
    
    return recommendations
  }
  
  static generatePlaceRecommendations(places: Place[]): Recommendation[] {
    const visitedPlaces = places.filter(p => p.status === 'visited')
    const plannedPlaces = places.filter(p => p.status === 'planned')
    
    const recommendations: Recommendation[] = []
    
    if (visitedPlaces.length > 0) {
      const placeDatabase = [
        { name: 'Kapadokya', description: 'Peri bacaları ve balon turları', category: 'Doğa Turizmi' },
        { name: 'Safranbolu', description: 'Osmanlı mimarisi ve evleri', category: 'Kültürel Miras' },
        { name: 'Pamukkale', description: 'Beyaz traverten teraslar', category: 'Doğa Turizmi' },
        { name: 'Mardin', description: 'Taş evler ve tarih kokan sokaklar', category: 'Kültürel Miras' },
        { name: 'Bodrum', description: 'Ege denizi ve plajlar', category: 'Deniz Turizmi' },
        { name: 'Kaş', description: 'Sualtı sporları ve koylar', category: 'Deniz Turizmi' }
      ]
      
      placeDatabase.slice(0, 3).forEach((place, index) => {
        recommendations.push({
          id: `place-${index}`,
          type: 'place',
          title: place.name,
          description: place.description,
          reason: 'Gezdiğiniz yerlere benzer destinasyonlar',
          category: place.category
        })
      })
    }
    
    return recommendations
  }
  
  static generateHobbyRecommendations(hobbies: Hobby[]): Recommendation[] {
    const hobbyTypes = hobbies.map(h => h.name.toLowerCase())
    
    const recommendations: Recommendation[] = []
    
    const hobbyDatabase = [
      { name: 'Yoga', description: 'Esneklik ve zihinsel sağlık', related: ['spor', 'meditasyon'] },
      { name: 'Fotografi', description: 'Anıları ölümsüzleştirme sanatı', related: ['sanat', 'seyahat'] },
      { name: 'Kitap Okuma', description: 'Yeni dünyalara yolculuk', related: ['eğitim', 'meditasyon'] },
      { name: 'Bahçe İşleri', description: 'Doğayla iç içe hobi', related: ['spor', 'yemek'] },
      { name: 'Enstrüman Çalma', description: 'Müzikal yetenek geliştirme', related: ['müzik'] }
    ]
    
    hobbyDatabase.forEach((hobby, index) => {
      const isRelated = hobby.related.some(related => 
        hobbyTypes.some(type => type.includes(related))
      )
      
      if (isRelated || hobbyTypes.length === 0) {
        recommendations.push({
          id: `hobby-${index}`,
          type: 'hobby',
          title: hobby.name,
          description: hobby.description,
          reason: isRelated ? 'Mevcut hobilerinizle ilgili' : 'Popüler hobiler',
          category: 'Kişisel Gelişim'
        })
      }
    })
    
    return recommendations.slice(0, 3)
  }
  
  static generateAllRecommendations(
    movies: Movie[], 
    music: Music[], 
    places: Place[], 
    hobbies: Hobby[]
  ): Recommendation[] {
    const allRecommendations = [
      ...this.generateMovieRecommendations(movies),
      ...this.generateMusicRecommendations(music),
      ...this.generatePlaceRecommendations(places),
      ...this.generateHobbyRecommendations(hobbies)
    ]
    
    return allRecommendations.sort(() => Math.random() - 0.5).slice(0, 6)
  }
}
