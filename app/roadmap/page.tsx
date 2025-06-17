"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, ArrowLeft, CheckCircle, Clock, AlertCircle, Star, Users, Zap, Target, Calendar } from "lucide-react"
import Link from "next/link"

export default function RoadmapPage() {
  const roadmapItems = [
    {
      id: 1,
      title: "Kullanıcı Profil Yapısını Oluştur",
      description: "Temel kullanıcı kayıt sistemi, profil yönetimi ve tercih ayarları",
      status: "completed",
      priority: "high",
      duration: "2 hafta",
      progress: 100,
      startDate: "2024-01-01",
      endDate: "2024-01-15",
      team: ["Frontend", "Backend", "UX"],
      dependencies: [],
    },
    {
      id: 2,
      title: "Temel Test Altyapısını Geliştir",
      description: "Psikolojik değerlendirme testleri, skor hesaplama ve sonuç analizi",
      status: "completed",
      priority: "high",
      duration: "3 hafta",
      progress: 100,
      startDate: "2024-01-15",
      endDate: "2024-02-05",
      team: ["Backend", "Data Science", "Psychology"],
      dependencies: [1],
    },
    {
      id: 3,
      title: "Basit Öneri Sistemini Kur",
      description: "Manuel eşleştirme ile temel kitap ve film önerileri",
      status: "completed",
      priority: "medium",
      duration: "2 hafta",
      progress: 100,
      startDate: "2024-02-05",
      endDate: "2024-02-19",
      team: ["Backend", "Content"],
      dependencies: [2],
    },
    {
      id: 4,
      title: "Test Sonuçlarına Göre İçerik Eşleştirmesi",
      description: "Psikolojik profil bazında kişiselleştirilmiş içerik önerileri",
      status: "in-progress",
      priority: "high",
      duration: "4 hafta",
      progress: 75,
      startDate: "2024-02-19",
      endDate: "2024-03-19",
      team: ["Data Science", "Backend", "Psychology"],
      dependencies: [3],
    },
    {
      id: 5,
      title: "AI Destekli Öneri Sistemine Geç",
      description: "Makine öğrenmesi algoritmaları ile gelişmiş öneri sistemi",
      status: "in-progress",
      priority: "high",
      duration: "6 hafta",
      progress: 30,
      startDate: "2024-03-01",
      endDate: "2024-04-12",
      team: ["AI/ML", "Data Science", "Backend"],
      dependencies: [4],
    },
    {
      id: 6,
      title: "Feedback Mekanizmasını Entegre Et",
      description: "Kullanıcı geri bildirimleri ile sistem öğrenme ve iyileştirme",
      status: "planned",
      priority: "medium",
      duration: "3 hafta",
      progress: 0,
      startDate: "2024-04-12",
      endDate: "2024-05-03",
      team: ["Frontend", "Backend", "UX"],
      dependencies: [5],
    },
    {
      id: 7,
      title: "Regl Döngüsü Takibi (Kadın Kullanıcılar)",
      description: "Hormonal döngü takibi, ruh hali korelasyonu ve özel öneriler",
      status: "completed",
      priority: "medium",
      duration: "4 hafta",
      progress: 100,
      startDate: "2024-02-20",
      endDate: "2024-03-20",
      team: ["Frontend", "Backend", "Health"],
      dependencies: [2],
    },
    {
      id: 8,
      title: "Partner Desteği Sistemi",
      description: "Erkek kullanıcılar için partner anlayışı ve destek önerileri",
      status: "completed",
      priority: "low",
      duration: "2 hafta",
      progress: 100,
      startDate: "2024-03-20",
      endDate: "2024-04-03",
      team: ["Frontend", "Content", "Psychology"],
      dependencies: [7],
    },
    {
      id: 9,
      title: "Gamifikasyon Sistemi",
      description: "XP, seviye, rozet sistemi ve interaktif psikoloji oyunları",
      status: "in-progress",
      priority: "medium",
      duration: "5 hafta",
      progress: 60,
      startDate: "2024-03-15",
      endDate: "2024-04-19",
      team: ["Frontend", "Game Design", "Psychology"],
      dependencies: [2],
    },
    {
      id: 10,
      title: "IMDb ve Goodreads Entegrasyonu",
      description: "Üçüncü taraf API entegrasyonları ve veri senkronizasyonu",
      status: "planned",
      priority: "medium",
      duration: "3 hafta",
      progress: 0,
      startDate: "2024-05-03",
      endDate: "2024-05-24",
      team: ["Backend", "DevOps"],
      dependencies: [6],
    },
    {
      id: 11,
      title: "Mobil Uygulama Geliştirme",
      description: "React Native ile iOS ve Android uygulaması",
      status: "planned",
      priority: "high",
      duration: "8 hafta",
      progress: 0,
      startDate: "2024-05-24",
      endDate: "2024-07-19",
      team: ["Mobile", "Frontend", "UX"],
      dependencies: [10],
    },
    {
      id: 12,
      title: "Kullanıcı Kimlik Doğrulama Sistemi",
      description: "OAuth, 2FA ve güvenli oturum yönetimi",
      status: "planned",
      priority: "high",
      duration: "2 hafta",
      progress: 0,
      startDate: "2024-04-19",
      endDate: "2024-05-03",
      team: ["Backend", "Security"],
      dependencies: [9],
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "planned":
        return <AlertCircle className="h-4 w-4 text-blue-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "planned":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Tamamlandı"
      case "in-progress":
        return "Devam Ediyor"
      case "planned":
        return "Planlandı"
      default:
        return "Bilinmiyor"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case "high":
        return "Yüksek"
      case "medium":
        return "Orta"
      case "low":
        return "Düşük"
      default:
        return "Bilinmiyor"
    }
  }

  const completedItems = roadmapItems.filter((item) => item.status === "completed").length
  const inProgressItems = roadmapItems.filter((item) => item.status === "in-progress").length
  const plannedItems = roadmapItems.filter((item) => item.status === "planned").length
  const totalProgress = Math.round(roadmapItems.reduce((sum, item) => sum + item.progress, 0) / roadmapItems.length)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <Brain className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">PsychWell</h1>
              </Link>
            </div>
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Ana Sayfaya Dön
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Geliştirme Yol Haritası</h2>
          <p className="text-gray-600">
            Proje geliştirme süreçleri, öncelikler ve tahmini süreler ile detaylı planlama.
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600 mb-1">{completedItems}</div>
              <div className="text-sm text-gray-600">Tamamlandı</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600 mb-1">{inProgressItems}</div>
              <div className="text-sm text-gray-600">Devam Ediyor</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">{plannedItems}</div>
              <div className="text-sm text-gray-600">Planlandı</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600 mb-1">{totalProgress}%</div>
              <div className="text-sm text-gray-600">Genel İlerleme</div>
            </CardContent>
          </Card>
        </div>

        {/* Overall Progress */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-purple-600" />
              <span>Genel Proje İlerlemesi</span>
            </CardTitle>
            <CardDescription>Tüm görevlerin toplam tamamlanma oranı</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Toplam İlerleme</span>
                <span>{totalProgress}%</span>
              </div>
              <Progress value={totalProgress} className="h-3" />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Başlangıç: Ocak 2024</span>
                <span>Hedef Bitiş: Temmuz 2024</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Roadmap Items */}
        <div className="space-y-6">
          {roadmapItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(item.status)}
                    <div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Badge className={getPriorityColor(item.priority)}>{getPriorityText(item.priority)}</Badge>
                    <Badge className={getStatusColor(item.status)}>{getStatusText(item.status)}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>İlerleme</span>
                      <span>{item.progress}%</span>
                    </div>
                    <Progress value={item.progress} className="h-2" />
                  </div>

                  {/* Details Grid */}
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <span className="font-medium">Süre</span>
                      </div>
                      <p className="text-gray-600">{item.duration}</p>
                      <p className="text-xs text-gray-500">
                        {item.startDate} - {item.endDate}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Users className="h-4 w-4 text-gray-500" />
                        <span className="font-medium">Takım</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {item.team.map((member, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {member}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Zap className="h-4 w-4 text-gray-500" />
                        <span className="font-medium">Bağımlılıklar</span>
                      </div>
                      {item.dependencies.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {item.dependencies.map((dep, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              #{dep}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-gray-500">Bağımlılık yok</p>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {item.status === "in-progress" && (
                    <div className="flex space-x-2">
                      <Button size="sm">Detayları Görüntüle</Button>
                      <Button size="sm" variant="outline">
                        Güncelle
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Timeline Summary */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-yellow-600" />
              <span>Önemli Kilometre Taşları</span>
            </CardTitle>
            <CardDescription>Proje geliştirme sürecindeki kritik noktalar</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div>
                  <h4 className="font-medium text-green-800">Temel Altyapı Tamamlandı</h4>
                  <p className="text-sm text-green-700">Kullanıcı sistemi ve test altyapısı hazır</p>
                </div>
                <Badge className="bg-green-100 text-green-800">✓ Şubat 2024</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div>
                  <h4 className="font-medium text-yellow-800">AI Öneri Sistemi</h4>
                  <p className="text-sm text-yellow-700">Makine öğrenmesi entegrasyonu devam ediyor</p>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">⏳ Nisan 2024</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div>
                  <h4 className="font-medium text-blue-800">Mobil Uygulama Lansmanı</h4>
                  <p className="text-sm text-blue-700">iOS ve Android uygulamaları yayınlanacak</p>
                </div>
                <Badge className="bg-blue-100 text-blue-800">📱 Temmuz 2024</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div>
                  <h4 className="font-medium text-purple-800">Tam Özellik Seti</h4>
                  <p className="text-sm text-purple-700">Tüm planlanan özellikler tamamlanacak</p>
                </div>
                <Badge className="bg-purple-100 text-purple-800">🎯 Ağustos 2024</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
