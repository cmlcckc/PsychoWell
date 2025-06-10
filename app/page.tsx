"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  BookOpen,
  Film,
  BarChart3,
  Heart,
  Lightbulb,
  TrendingUp,
  Target,
  Zap,
  Award,
  Flower,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [moodToday, setMoodToday] = useState<number | null>(null)

  const moodLabels = ["Çok Kötü", "Kötü", "Normal", "İyi", "Mükemmel"]

  const quickStats = [
    { label: "Tamamlanan Testler", value: "12", icon: Brain, color: "text-blue-600" },
    { label: "Okunan Kitaplar", value: "8", icon: BookOpen, color: "text-green-600" },
    { label: "İzlenen Filmler", value: "15", icon: Film, color: "text-purple-600" },
    { label: "Aktif Günler", value: "45", icon: TrendingUp, color: "text-orange-600" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">PsychWell</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/profile" className="text-gray-600 hover:text-blue-600 transition-colors">
                Profil
              </Link>
              <Link href="/tests" className="text-gray-600 hover:text-blue-600 transition-colors">
                Testler
              </Link>
              <Link href="/learn" className="text-gray-600 hover:text-blue-600 transition-colors">
                Öğren
              </Link>
              <Link href="/recommendations" className="text-gray-600 hover:text-blue-600 transition-colors">
                Öneriler
              </Link>
              <Link href="/analytics" className="text-gray-600 hover:text-blue-600 transition-colors">
                Analitik
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Tekrar hoş geldin, Alex!</h2>
          <p className="text-gray-600">Psikolojik keşif ve gelişim yolculuğuna devam et.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {quickStats.map((stat, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Special Cards for Female Users */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Daily Mood Check */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-red-500" />
                <span>Günlük Ruh Hali Kontrolü</span>
              </CardTitle>
              <CardDescription>Bugün nasıl hissediyorsun? Duygusal durumunu takip et.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((mood) => (
                    <Button
                      key={mood}
                      variant={moodToday === mood ? "default" : "outline"}
                      size="sm"
                      onClick={() => setMoodToday(mood)}
                      className="flex-1"
                    >
                      {moodLabels[mood - 1]}
                    </Button>
                  ))}
                </div>
                {moodToday && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      Paylaştığın için teşekkürler! Bugünkü ruh halin: <strong>{moodLabels[moodToday - 1]}</strong>
                      <br />
                      <span className="text-xs mt-1 block">Bu veri kişisel gelişim analizinde kullanılacak.</span>
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Cycle Tracking */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/profile/cycle-tracker">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Flower className="h-5 w-5 text-pink-600" />
                  <span>Regl Döngüsü Takibi</span>
                </CardTitle>
                <CardDescription>Hormonal döngünü takip et ve ruh halinle ilişkilendir</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-pink-600">Gün 15</span>
                    <Badge className="bg-yellow-100 text-yellow-800">Ovülasyon</Badge>
                  </div>
                  <Progress value={54} className="h-2" />
                  <p className="text-sm text-gray-600">En verimli dönemdesin! Enerji seviyesi yüksek.</p>
                  <Button className="w-full bg-pink-600 hover:bg-pink-700">Döngü Detayları</Button>
                </div>
              </CardContent>
            </Link>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Test */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5 text-blue-600" />
                <span>Hızlı Değerlendirme</span>
              </CardTitle>
              <CardDescription>5 dakikalık stres seviyesi değerlendirmesi</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/tests/stress">
                <Button className="w-full">Teste Başla</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Today's Learning */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5 text-yellow-600" />
                <span>Bugünün Öğrenimi</span>
              </CardTitle>
              <CardDescription>Bilişsel Önyargıları Anlamak</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Progress value={65} className="h-2" />
                <p className="text-sm text-gray-600">%65 tamamlandı</p>
                <Link href="/learn">
                  <Button variant="outline" className="w-full">
                    Öğrenmeye Devam Et
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Film className="h-5 w-5 text-purple-600" />
                <span>Yeni Öneriler</span>
              </CardTitle>
              <CardDescription>Senin için 3 kitap ve 2 film önerisi</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2 mb-3">
                <Badge variant="secondary">Farkındalık</Badge>
                <Badge variant="secondary">Dayanıklılık</Badge>
              </div>
              <Link href="/recommendations">
                <Button variant="outline" className="w-full">
                  Tümünü Gör
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Gamification Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Günlük Zorluklar ve Oyunlar</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Daily Challenge */}
            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-yellow-600" />
                  <span>Günlük Zorluk</span>
                </CardTitle>
                <CardDescription>Bugünün farkındalık zorluğunu tamamla</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">5 Dakika Nefes Egzersizi</span>
                    <Badge className="bg-yellow-100 text-yellow-800">+50 XP</Badge>
                  </div>
                  <Progress value={0} className="h-2" />
                  <Link href="/games/daily-challenge">
                    <Button className="w-full bg-yellow-600 hover:bg-yellow-700">Zorluğu Başlat</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Psychology Game */}
            <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-purple-600" />
                  <span>Önyargı Dedektifi</span>
                </CardTitle>
                <CardDescription>Gerçek senaryolarda bilişsel önyargıları bul</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Seviye 3 • Seri: 5</span>
                    <Badge className="bg-purple-100 text-purple-800">+100 XP</Badge>
                  </div>
                  <Progress value={60} className="h-2" />
                  <Link href="/games/bias-detective">
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">Oyunu Oyna</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Memory Palace */}
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200 hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5 text-green-600" />
                  <span>Hafıza Sarayı</span>
                </CardTitle>
                <CardDescription>Psikoloji bilgileriyle hafızanı geliştir</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">En İyi Skor: 850</span>
                    <Badge className="bg-green-100 text-green-800">+75 XP</Badge>
                  </div>
                  <Progress value={85} className="h-2" />
                  <Link href="/games/memory-palace">
                    <Button className="w-full bg-green-600 hover:bg-green-700">Hafızayı Geliştir</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Level & XP Progress */}
        <Card className="mb-8 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-indigo-600" />
                <span>İlerleme Durumun</span>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-indigo-600">Seviye 12</div>
                <div className="text-sm text-gray-600">Psikoloji Kaşifi</div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">2,450 / 3,000 XP sonraki seviyeye</span>
                <span className="text-sm text-gray-600">550 XP gerekli</span>
              </div>
              <Progress value={82} className="h-3" />
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-blue-600">7</div>
                  <div className="text-xs text-gray-600">Günlük Seri</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-green-600">2,450</div>
                  <div className="text-xs text-gray-600">Toplam XP</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-purple-600">15</div>
                  <div className="text-xs text-gray-600">Kazanılan Rozet</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-green-600" />
              <span>Son Aktiviteler</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-sm">Anksiyete Değerlendirmesi Tamamlandı</span>
                </div>
                <span className="text-xs text-gray-500">2 saat önce</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-sm">Okunan: "Şimdinin Gücü"</span>
                </div>
                <span className="text-xs text-gray-500">1 gün önce</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-sm">İzlenen: "Ters Yüz"</span>
                </div>
                <span className="text-xs text-gray-500">3 gün önce</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
