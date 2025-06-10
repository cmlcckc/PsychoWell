"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Brain, BookOpen, Play, Clock, Users, Search, Filter, Lightbulb, Heart, Target, Zap } from "lucide-react"
import Link from "next/link"

export default function LearnPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "Tüm Konular", count: 24 },
    { id: "cognitive", name: "Bilişsel Psikoloji", count: 8 },
    { id: "emotional", name: "Duygusal Zeka", count: 6 },
    { id: "behavioral", name: "Davranış Bilimi", count: 5 },
    { id: "social", name: "Sosyal Psikoloji", count: 5 },
  ]

  const learningModules = [
    {
      id: "cognitive-biases",
      title: "Bilişsel Önyargıları Anlamak",
      description: "Günlük yaşamda karar vermeyi etkileyen yaygın düşünce hatalarını öğren.",
      category: "cognitive",
      difficulty: "Başlangıç",
      duration: "15 dakika",
      progress: 65,
      type: "İnteraktif",
      icon: Brain,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      lessons: 5,
      completed: 3,
    },
    {
      id: "emotional-regulation",
      title: "Duygu Düzenleme Teknikleri",
      description: "Duyguları yönetmek ve duygusal dayanıklılık oluşturmak için pratik stratejiler keşfet.",
      category: "emotional",
      difficulty: "Orta",
      duration: "20 dakika",
      progress: 40,
      type: "Video + Egzersiz",
      icon: Heart,
      color: "text-red-600",
      bgColor: "bg-red-50",
      lessons: 6,
      completed: 2,
    },
    {
      id: "mindfulness-basics",
      title: "Bilinçli Farkındalık ve Meditasyon",
      description: "Bilinçli farkındalık uygulamalarına ve psikolojik faydalarına giriş.",
      category: "emotional",
      difficulty: "Başlangıç",
      duration: "12 dakika",
      progress: 100,
      type: "Rehberli Uygulama",
      icon: Lightbulb,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      lessons: 4,
      completed: 4,
    },
    {
      id: "habit-formation",
      title: "Alışkanlık Oluşturma Psikolojisi",
      description:
        "Alışkanlıkların nasıl oluştuğunu anla ve davranış değişikliği için kanıta dayalı stratejiler öğren.",
      category: "behavioral",
      difficulty: "Orta",
      duration: "18 dakika",
      progress: 0,
      type: "Makale + Sınav",
      icon: Target,
      color: "text-green-600",
      bgColor: "bg-green-50",
      lessons: 7,
      completed: 0,
    },
    {
      id: "social-influence",
      title: "Sosyal Etki ve İkna",
      description: "Sosyal faktörlerin davranış ve karar verme üzerindeki etkisini keşfet.",
      category: "social",
      difficulty: "İleri",
      duration: "25 dakika",
      progress: 20,
      type: "Vaka Çalışmaları",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      lessons: 8,
      completed: 1,
    },
    {
      id: "memory-techniques",
      title: "Hafıza Geliştirme Stratejileri",
      description: "Hafızayı ve öğrenmeyi geliştirmek için bilimsel olarak kanıtlanmış teknikler öğren.",
      category: "cognitive",
      difficulty: "Orta",
      duration: "22 dakika",
      progress: 0,
      type: "İnteraktif",
      icon: Zap,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      lessons: 6,
      completed: 0,
    },
  ]

  const filteredModules = learningModules.filter((module) => {
    const matchesSearch =
      module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      module.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || module.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const totalModules = learningModules.length
  const completedModules = learningModules.filter((module) => module.progress === 100).length
  const inProgressModules = learningModules.filter((module) => module.progress > 0 && module.progress < 100).length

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
                Profile
              </Link>
              <Link href="/tests" className="text-gray-600 hover:text-blue-600 transition-colors">
                Tests
              </Link>
              <Link href="/learn" className="text-blue-600 font-medium">
                Learn
              </Link>
              <Link href="/recommendations" className="text-gray-600 hover:text-blue-600 transition-colors">
                Recommendations
              </Link>
              <Link href="/analytics" className="text-gray-600 hover:text-blue-600 transition-colors">
                Analytics
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Psikoloji Öğrenme Merkezi</h2>
          <p className="text-gray-600">
            İnteraktif modüller, makaleler ve egzersizlerle psikoloji anlayışını derinleştir.
          </p>
        </div>

        {/* Learning Progress Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-blue-600" />
              <span>Öğrenme Yolculuğun</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">{completedModules}</div>
                <div className="text-sm text-gray-600">Tamamlanan</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-1">{inProgressModules}</div>
                <div className="text-sm text-gray-600">Devam Eden</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-600 mb-1">
                  {totalModules - completedModules - inProgressModules}
                </div>
                <div className="text-sm text-gray-600">Başlanmamış</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {Math.round((completedModules / totalModules) * 100)}%
                </div>
                <div className="text-sm text-gray-600">Genel İlerleme</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search learning modules..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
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

        {/* Learning Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module) => (
            <Card key={module.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className={`w-12 h-12 ${module.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                  <module.icon className={`h-6 w-6 ${module.color}`} />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline">{module.type}</Badge>
                  <Badge
                    variant={
                      module.difficulty === "Beginner"
                        ? "default"
                        : module.difficulty === "Intermediate"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {module.difficulty}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{module.title}</CardTitle>
                <CardDescription>{module.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{module.duration}</span>
                    </div>
                    <span>
                      {module.completed}/{module.lessons} lessons
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{module.progress}%</span>
                    </div>
                    <Progress value={module.progress} className="h-2" />
                  </div>

                  <Link href={`/learn/${module.id}`}>
                    <Button className="w-full">
                      {module.progress === 0 ? (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Start Learning
                        </>
                      ) : module.progress === 100 ? (
                        <>
                          <BookOpen className="h-4 w-4 mr-2" />
                          Review
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Continue
                        </>
                      )}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Content */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Featured Content</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lightbulb className="h-5 w-5 text-yellow-600" />
                  <span>Psychology in Daily Life</span>
                </CardTitle>
                <CardDescription>
                  Discover how psychological principles apply to everyday situations and relationships.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Explore Articles
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-green-600" />
                  <span>Interactive Experiments</span>
                </CardTitle>
                <CardDescription>
                  Participate in virtual psychology experiments and learn through hands-on experience.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Try Experiments
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
