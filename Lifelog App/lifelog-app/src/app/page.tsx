import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            � Kişisel Yaşam Rehberiniz
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Film, müzik, gezi ve hobilerinizi tek bir yerde yönetin, yapay zeka destekli önerilerle yaşamınızı zenginleştirin.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <CardHeader>
              <div className="text-4xl mb-2">🎬</div>
              <h3 className="text-lg font-semibold">İzlediklerim</h3>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Film ve dizilerinizi kaydedin, puanlayın</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="text-4xl mb-2">🎵</div>
              <h3 className="text-lg font-semibold">Dinlediklerim</h3>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Müzik listenizi ve ruh halinizi takip edin</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="text-4xl mb-2">📍</div>
              <h3 className="text-lg font-semibold">Gezilecek Yerler</h3>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Gezdiğiniz ve gitmek istediğiniz yerler</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="text-4xl mb-2">🎨</div>
              <h3 className="text-lg font-semibold">Hobiler</h3>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">İlgi alanlarınızı ve gelişiminizi izleyin</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <CardHeader>
              <h2 className="text-2xl font-bold">📊 Akıllı Analiz ve Öneriler</h2>
            </CardHeader>
            <CardContent>
              <p className="mb-6">
                Geçmiş aktivitelerinize dayanarak kişiselleştirilmiş öneriler ve yaşam analizi alın.
                "Bu ay toplam 12 saat film izlediniz ve en çok aksiyon türündeki filmleri tercih ettiniz."
              </p>
              <div className="flex space-x-4 justify-center">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                    Dashboard'a Git
                  </Button>
                </Link>
                <Link href="/discover">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                    Keşfet
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
