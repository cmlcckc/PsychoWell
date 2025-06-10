"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Brain, BookOpen, Play, Users, Heart, Lightbulb, Target, Search, Filter, Clock } from "lucide-react"
import Link from "next/link"

export default function DiscoverPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "Tümü", count: 24 },
    { id: "clinical", name: "Klinik Psikoloji", count: 8 },
    { id: "social", name: "Sosyal Psikoloji", count: 6 },
    { id: "cognitive", name: "Bilişsel Psikoloji", count: 5 },
    { id: "developmental", name: "Gelişim Psikolojisi", count: 5 },
  ]

  const discoverContent = [
    {
      id: "social-anxiety",
      title: "Sosyal Kaygı ile Başa Çıkma",
      description: "Sosyal ortamlarda yaşanan kaygıyı anlama ve yönetme teknikleri",
      category: "clinical",
      type: "Makale",
      duration: "8 dakika",
      difficulty: "Başlangıç",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      progress: 0,
      content: "Sosyal kaygı, birçok insanın yaşadığı doğal bir durumdur...",
    },
    {
      id: "memory-techniques",
      title: "Hafıza Güçlendirme Teknikleri",
      description: "Bilimsel olarak kanıtlanmış hafıza geliştirme yöntemleri",
      category: "cognitive",
      type: "İnteraktif",
      duration: "12 dakika",
      difficulty: "Orta",
      icon: Brain,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      progress: 45,
      content: "Hafıza sarayı tekniği antik Yunan'dan beri kullanılmaktadır...",
    },
    {
      id: "empathy-experience",
      title: "Empati Deneyimi: Farklı Bakış Açıları",
      description: "Başkalarının perspektifinden olaylara bakma becerisi geliştir",
      category: "social",
      type: "Simülasyon",
      duration: "15 dakika",
      difficulty: "Orta",
      icon: Heart,
      color: "text-red-600",
      bgColor: "bg-red-50",
      progress: 0,
      content: "Empati, başkalarının duygularını anlama ve hissetme yetisidir...",
    },
    {
      id: "child-development",
      title: "Çocuk Gelişimi: 0-6 Yaş Dönemi",
      description: "Erken çocukluk dönemindeki kritik gelişim aşamaları",
      category: "developmental",
      type: "Video Serisi",
      duration: "20 dakika",
      difficulty: "İleri",
      icon: Lightbulb,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      progress: 100,
      content: "Çocukluk döneminin ilk altı yılı, beyin gelişimi açısından kritiktir...",
    },
    {
      id: "bias-hunter",
      title: "Bias Avcısı: Bilişsel Hatalar",
      description: "Günlük hayattaki düşünce hatalarını keşfet ve öğren",
      category: "cognitive",
      type: "Mini Oyun",
      duration: "10 dakika",
      difficulty: "Başlangıç",
      icon: Target,
      color: "text-green-600",
      bgColor: "bg-green-50",
      progress: 75,
      content: "Bilişsel önyargılar, karar verme süreçlerimizi etkileyen sistematik hatalardır...",
    },
    {
      id: "stress-management",
      title: "Stres Yönetimi: 5 Dakikada Rahatlama",
      description: "Hızlı ve etkili stres azaltma teknikleri",
      category: "clinical",
      type: "Pratik Rehber",
      duration: "5 dakika",
      difficulty: "Başlangıç",
      icon: Heart,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      progress: 0,
      content: "Stres, modern yaşamın kaçınılmaz bir parçasıdır...",
    },
  ]

  const filteredContent = discoverContent.filter((content) => {
    const matchesSearch =
      content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || content.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const quickTests = [
    {
      id: "mood-check",
      title: "Hızlı Ruh Hali Testi",
      description: "2 dakikada günlük ruh halini değerlendir",
      duration: "2 dakika",
      questions: 5,
    },
    {
      id: "stress-level",
      title: "Stres Seviyesi Ölçümü",
      description: "Mevcut stres seviyeni hızlıca belirle",
      duration: "3 dakika",
      questions: 8,
    },
    {
      id: "focus-test",
      title: "Dikkat ve Odaklanma Testi",
      description: "Konsantrasyon yeteneğini test et",
      duration: "5 dakika",
      questions: 10,
    },
  ]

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
              <Link href="/discover" className="text-blue-600 font-medium">
                Keşfet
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
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Psikoloji Dünyasını Keşfet</h2>
          <p className="text-gray-600">
            İnteraktif içerikler, simülasyonlar ve mini oyunlarla psikoloji bilgini derinleştir.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="İçerik ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filtrele
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-2"
              >
                <span>{category.name}</span>
                <Badge variant="secondary" className="ml-1">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Quick Tests Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Hızlı Mini Testler</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {quickTests.map((test) => (
              <Card key={test.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg">{test.title}</CardTitle>
                  <CardDescription>{test.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{test.duration}</span>
                      </div>
                      <span>{test.questions} soru</span>
                    </div>
                    <Link href={`/tests/quick/${test.id}`}>
                      <Button className="w-full">
                        <Play className="h-4 w-4 mr-2" />
                        Teste Başla
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Keşfet ve Öğren</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContent.map((content) => (
              <Card key={content.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`w-12 h-12 ${content.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                    <content.icon className={`h-6 w-6 ${content.color}`} />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{content.type}</Badge>
                    <Badge
                      variant={
                        content.difficulty === "Başlangıç"
                          ? "default"
                          : content.difficulty === "Orta"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {content.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{content.title}</CardTitle>
                  <CardDescription>{content.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{content.duration}</span>
                      </div>
                      <Badge variant="secondary">{content.category}</Badge>
                    </div>

                    {content.progress > 0 && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>İlerleme</span>
                          <span>{content.progress}%</span>
                        </div>
                        <Progress value={content.progress} className="h-2" />
                      </div>
                    )}

                    <Link href={`/discover/${content.id}`}>
                      <Button className="w-full">
                        {content.progress === 0 ? (
                          <>
                            <Play className="h-4 w-4 mr-2" />
                            Başla
                          </>
                        ) : content.progress === 100 ? (
                          <>
                            <BookOpen className="h-4 w-4 mr-2" />
                            Tekrar İncele
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4 mr-2" />
                            Devam Et
                          </>
                        )}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Simulations */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Öne Çıkan Simülasyonlar</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <span>Sosyal Etkileşim Simülatörü</span>
                </CardTitle>
                <CardDescription>
                  Farklı sosyal durumları deneyimle ve tepki verme becerilerini geliştir.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/simulations/social-interaction">
                  <Button variant="outline" className="w-full">
                    Simülasyonu Başlat
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5 text-green-600" />
                  <span>Karar Verme Laboratuvarı</span>
                </CardTitle>
                <CardDescription>Farklı senaryolarda karar verme süreçlerini analiz et ve iyileştir.</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/simulations/decision-making">
                  <Button variant="outline" className="w-full">
                    Laboratuvara Gir
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
