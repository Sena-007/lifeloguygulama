'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Movie, Music, Place, Hobby } from '@/types'
import { InsightEngine } from '@/lib/insights'
import { Insight } from '@/lib/insights'

export default function Dashboard() {
  const [recentItems, setRecentItems] = useState<any[]>([])
  const [insights, setInsights] = useState<Insight[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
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
        
        // Son eklenen 5 öğeyi birleştir
        const allItems = [
          ...mockMovies.map(m => ({ ...m, type: 'movie', icon: '🎬' })),
          ...mockMusic.map(m => ({ ...m, type: 'music', icon: '🎵' })),
          ...mockPlaces.map(p => ({ ...p, type: 'place', icon: '📍' })),
          ...mockHobbies.map(h => ({ ...h, type: 'hobby', icon: '🎨' }))
        ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 5)
        
        setRecentItems(allItems)
        
        // İstatistikleri oluştur
        const weeklyInsights = InsightEngine.generateWeeklyInsights(mockMovies, mockMusic, mockPlaces, mockHobbies)
        setInsights(weeklyInsights)
        
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Hoş geldiniz! İşte yaşam özetiniz.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Son Eklenenler */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Son Eklenen 5 Öğe</h2>
            </CardHeader>
            <CardContent>
              {recentItems.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Henüz hiç öğe eklenmemiş</p>
              ) : (
                <div className="space-y-3">
                  {recentItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <span className="text-2xl">{item.icon}</span>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          {item.title || item.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {item.type === 'movie' && `${item.genre} - Puan: ${item.rating}/5`}
                          {item.type === 'music' && `${item.artist} - ${item.mood}`}
                          {item.type === 'place' && `${item.status} - ${item.notes}`}
                          {item.type === 'hobby' && `${item.duration} saat - ${item.progress}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* İstatistikler */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">📊 Bu Haftanın Analizi</h2>
            </CardHeader>
            <CardContent>
              {insights.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Bu hafta henüz aktivite yok</p>
              ) : (
                <div className="space-y-4">
                  {insights.map((insight) => (
                    <div key={insight.id} className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                      <div className="flex items-start space-x-3">
                        <span className="text-xl">{insight.icon}</span>
                        <div>
                          <h3 className="font-medium text-gray-900 mb-1">{insight.title}</h3>
                          <p className="text-sm text-gray-700">{insight.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Hızlı Ekleme Butonları */}
        <Card className="mt-8">
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">Hızlı Ekleme</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="flex flex-col items-center space-y-2 h-20">
                <span className="text-2xl">🎬</span>
                <span>Film Ekle</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center space-y-2 h-20">
                <span className="text-2xl">🎵</span>
                <span>Müzik Ekle</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center space-y-2 h-20">
                <span className="text-2xl">📍</span>
                <span>Yer Ekle</span>
              </Button>
              <Button variant="outline" className="flex flex-col items-center space-y-2 h-20">
                <span className="text-2xl">🎨</span>
                <span>Hobi Ekle</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
