'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Movie, Music, Place, Hobby } from '@/types'
import { RecommendationEngine, Recommendation } from '@/lib/recommendations'

export default function Discover() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        // Mock data for demo - gerçek uygulamada API'den gelecek
        const mockMovies: Movie[] = [
          {
            id: '1',
            user_id: 'demo-user',
            title: 'Inception',
            type: 'movie',
            genre: 'Bilim Kurgu',
            rating: 5,
            watched_date: '2024-01-15',
            created_at: '2024-01-15T10:00:00Z'
          },
          {
            id: '2',
            user_id: 'demo-user',
            title: 'The Matrix',
            type: 'movie',
            genre: 'Bilim Kurgu',
            rating: 4,
            watched_date: '2024-01-10',
            created_at: '2024-01-10T10:00:00Z'
          }
        ]
        
        const mockMusic: Music[] = [
          {
            id: '1',
            user_id: 'demo-user',
            artist: 'Daft Punk',
            title: 'One More Time',
            mood: 'Enerjik',
            created_at: '2024-01-15T10:00:00Z'
          }
        ]
        
        const mockPlaces: Place[] = [
          {
            id: '1',
            user_id: 'demo-user',
            name: 'Kapadokya',
            status: 'visited',
            notes: 'Harika bir deneyimdi',
            created_at: '2024-01-15T10:00:00Z'
          }
        ]
        
        const mockHobbies: Hobby[] = [
          {
            id: '1',
            user_id: 'demo-user',
            name: 'Fotografi',
            duration: 120,
            progress: 'İyi',
            created_at: '2024-01-15T10:00:00Z'
          }
        ]
        
        const allRecommendations = RecommendationEngine.generateAllRecommendations(
          mockMovies,
          mockMusic,
          mockPlaces,
          mockHobbies
        )
        
        setRecommendations(allRecommendations)
        
      } catch (error) {
        console.error('Error fetching recommendations:', error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchRecommendations()
  }, [])

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'movie': return '🎬'
      case 'music': return '🎵'
      case 'place': return '📍'
      case 'hobby': return '🎨'
      default: return '📋'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'movie': return 'Film/Dizi'
      case 'music': return 'Müzik'
      case 'place': return 'Gezilecek Yer'
      case 'hobby': return 'Hobi'
      default: return 'Diğer'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Öneriler hazırlanıyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Keşfet</h1>
          <p className="text-gray-600">Size özel önerilerle yeni deneyimler keşfedin.</p>
        </div>

        {recommendations.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Öneri Bulunamadı</h3>
              <p className="text-gray-600 mb-6">
                Daha iyi öneriler almak için önce bazı aktiviteler ekleyin.
              </p>
              <Button>İlk Aktiviteyi Ekle</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((rec) => (
              <Card key={rec.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{getTypeIcon(rec.type)}</span>
                      <span className="text-sm font-medium text-gray-500">
                        {getTypeLabel(rec.type)}
                      </span>
                    </div>
                    {rec.category && (
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        {rec.category}
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold text-gray-900 mb-2">{rec.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
                    <p className="text-xs text-yellow-800">
                      <strong>Neden?</strong> {rec.reason}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1">
                      Ekle
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      Detaylar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Yenile Butonu */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            🔄 Yeni Öneriler Getir
          </Button>
        </div>
      </div>
    </div>
  )
}
