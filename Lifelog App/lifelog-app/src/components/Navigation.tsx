'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/Button'

export function Navigation() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">�</span>
            <span className="text-xl font-bold text-gray-900">LifeLog</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Ana Sayfa
            </Link>
            <Link
              href="/dashboard"
              className={`text-sm font-medium transition-colors ${
                isActive('/dashboard') 
                  ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/discover"
              className={`text-sm font-medium transition-colors ${
                isActive('/discover') 
                  ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Keşfet
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              Giriş Yap
            </Button>
            <Button size="sm">
              Kayıt Ol
            </Button>
          </div>
        </div>

        {/* Mobil Navigasyon */}
        <div className="md:hidden border-t border-gray-200 py-2">
          <div className="flex justify-around">
            <Link
              href="/"
              className={`flex flex-col items-center py-2 px-3 text-xs ${
                isActive('/') ? 'text-blue-600' : 'text-gray-700'
              }`}
            >
              <span className="text-lg mb-1">🏠</span>
              Ana Sayfa
            </Link>
            <Link
              href="/dashboard"
              className={`flex flex-col items-center py-2 px-3 text-xs ${
                isActive('/dashboard') ? 'text-blue-600' : 'text-gray-700'
              }`}
            >
              <span className="text-lg mb-1">📊</span>
              Dashboard
            </Link>
            <Link
              href="/discover"
              className={`flex flex-col items-center py-2 px-3 text-xs ${
                isActive('/discover') ? 'text-blue-600' : 'text-gray-700'
              }`}
            >
              <span className="text-lg mb-1">🔍</span>
              Keşfet
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
