"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, BookOpen, Film, Star, Search, Heart, Lightbulb, Target } from "lucide-react"
import Link from "next/link"

export default function RecommendationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTheme, setSelectedTheme] = useState("all")
  const [activeTab, setActiveTab] = useState("books")

  const themes = [
    { id: "all", name: "Tüm Temalar" },
    { id: "mindfulness", name: "Farkındalık" },
    { id: "resilience", name: "Dayanıklılık" },
    { id: "relationships", name: "İlişkiler" },
    { id: "trauma", name: "Travma İyileşmesi" },
    { id: "happiness", name: "Mutluluk" },
    { id: "anxiety", name: "Kaygı Yönetimi" },
  ]

  const books = [
    {
      id: 1,
      title: "Şimdinin Gücü",
      author: "Eckhart Tolle",
      rating: 4.8,
      theme: "mindfulness",
      description: "An içinde yaşama ve farkındalık yoluyla ruhsal aydınlanma rehberi.",
      reason: "Yüksek farkındalık ilgin ve stres seviyene göre önerildi",
      cover: "/placeholder.svg?height=200&width=150",
      readTime: "6-8 saat",
      difficulty: "Başlangıç",
    },
    {
      id: 2,
      title: "Atomik Alışkanlıklar",
      author: "James Clear",
      rating: 4.9,
      theme: "resilience",
      description: "İyi alışkanlıklar edinme ve kötü alışkanlıkları bırakmanın kanıtlanmış yolu.",
      reason: "Duygusal dayanıklılık geliştirmek için önerildi",
      cover: "/placeholder.svg?height=200&width=150",
      readTime: "5-7 saat",
      difficulty: "Başlangıç",
    },
    {
      id: 3,
      title: "Duygusal Zeka 2.0",
      author: "Travis Bradberry",
      rating: 4.6,
      theme: "relationships",
      description: "EQ'nuzu artırmak ve ilişkileri geliştirmek için stratejiler.",
      reason: "Duygusal zeka testi sonuçlarınızla eşleşiyor",
      cover: "/placeholder.svg?height=200&width=150",
      readTime: "4-6 saat",
      difficulty: "Orta",
    },
    {
      id: 4,
      title: "Beden Kayıt Tutar",
      author: "Bessel van der Kolk",
      rating: 4.7,
      theme: "trauma",
      description: "Travmanın iyileşmesinde beyin, zihin ve beden.",
      reason: "Travma ve iyileşme süreçlerini anlamak için",
      cover: "/placeholder.svg?height=200&width=150",
      readTime: "8-10 saat",
      difficulty: "İleri Düzey",
    },
    {
      id: 5,
      title: "Mutluluk Hipotezi",
      author: "Jonathan Haidt",
      rating: 4.5,
      theme: "happiness",
      description: "Mutluluk hakkında eski bilgeliğin modern gerçeklerini bulmak.",
      reason: "Mutluluk değerlendirme puanlarınıza göre",
      cover: "/placeholder.svg?height=200&width=150",
      readTime: "7-9 saat",
      difficulty: "Orta",
    },
    {
      id: 6,
      title: "Cesaret: Kaygıyı Sona Erdirmenin Yeni Yolu",
      author: "Barry McDonagh",
      rating: 4.4,
      theme: "anxiety",
      description: "Kaygı ve panik atakları durdurmaya yönelik devrim niteliğinde bir yaklaşım.",
      reason: "Kaygı yönetimi teknikleri için önerilir",
      cover: "/placeholder.svg?height=200&width=150",
      readTime: "5-7 saat",
      difficulty: "Başlangıç",
    },
  ]

  const movies = [
    {
      id: 1,
      title: "Ters Yüz",
      director: "Pete Docter",
      year: 2015,
      rating: 4.9,
      theme: "emotional intelligence",
      description: "Değişimle başa çıkan genç bir kızın duygularının yolculuğu.",
      reason: "Duygusal işleme süreçlerini anlamak için mükemmel",
      poster: "/placeholder.svg?height=300&width=200",
      duration: "95 dakika",
      genre: "Animasyon, Aile",
    },
    {
      id: 2,
      title: "Can Dostum",
      director: "Gus Van Sant",
      year: 1997,
      rating: 4.8,
      theme: "therapy",
      description: "Zeki ama sorunlu genç bir adam, terapi yoluyla iyileşme bulur.",
      reason: "Terapötik süreci ve iyileşmeyi gösterir",
      poster: "/placeholder.svg?height=300&width=200",
      duration: "126 dakika",
      genre: "Drama",
    },
    {
      id: 3,
      title: "Akıl Oyunları",
      director: "Ron Howard",
      year: 2001,
      rating: 4.7,
      theme: "mental health",
      description: "Matematikçi John Nash'in şizofreni ile mücadelesinin hikayesi.",
      reason: "Zihinsel sağlık zorlukları ve dayanıklılık hakkında içgörü",
      poster: "/placeholder.svg?height=300&width=200",
      duration: "135 dakika",
      genre: "Biyografi, Drama",
    },
    {
      id: 4,
      title: "Umut Peşinde",
      director: "Gabriele Muccino",
      year: 2006,
      rating: 4.6,
      theme: "resilience",
      description: "Bir babanın hayallerinin peşinden koşarken evsizlikle mücadelesi.",
      reason: "Dayanıklılık ve azmi gösterir",
      poster: "/placeholder.svg?height=300&width=200",
      duration: "117 dakika",
      genre: "Biyografi, Drama",
    },
    {
      id: 5,
      title: "Aşk",
      director: "Spike Jonze",
      year: 2013,
      rating: 4.5,
      theme: "relationships",
      description: "Bir adam bir yapay zeka işletim sistemiyle ilişki geliştirir.",
      reason: "Modern ilişkileri ve duygusal bağlantıyı araştırır",
      poster: "/placeholder.svg?height=300&width=200",
      duration: "126 dakika",
      genre: "Romantik, Bilim Kurgu",
    },
    {
      id: 6,
      title: "Farkındalık: Şimdi Mutlu Ol",
      director: "Çeşitli",
      year: 2020,
      rating: 4.3,
      theme: "mindfulness",
      description: "Farkındalık uygulamalarını ve faydalarını araştıran belgesel.",
      reason: "Farkındalık tekniklerine olan ilginize dayanarak",
      poster: "/placeholder.svg?height=300&width=200",
      duration: "90 dakika",
      genre: "Belgesel",
    },
  ]

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTheme = selectedTheme === "all" || book.theme === selectedTheme
    return matchesSearch && matchesTheme
  })

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch =
      movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movie.director.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTheme = selectedTheme === "all" || movie.theme === selectedTheme
    return matchesSearch && matchesTheme
  })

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
              <Link href="/learn" className="text-gray-600 hover:text-blue-600 transition-colors">
                Learn
              </Link>
              <Link href="/recommendations" className="text-blue-600 font-medium">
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
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Kişiselleştirilmiş Öneriler</h2>
          <p className="text-gray-600">
            Psikolojik profilin ve ilgi alanlarına göre seçilmiş kitaplar ve filmler keşfet.
          </p>
        </div>

        {/* Recommendation Stats */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-purple-600" />
              <span>Öneri Profilin</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">15</div>
                <div className="text-sm text-gray-600">Önerilen Kitap</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">12</div>
                <div className="text-sm text-gray-600">Önerilen Film</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">8</div>
                <div className="text-sm text-gray-600">Puanlanan İçerik</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">92%</div>
                <div className="text-sm text-gray-600">Eşleşme Doğruluğu</div>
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
                placeholder="Search recommendations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedTheme} onValueChange={setSelectedTheme}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Select theme" />
              </SelectTrigger>
              <SelectContent>
                {themes.map((theme) => (
                  <SelectItem key={theme.id} value={theme.id}>
                    {theme.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tabs for Books and Movies */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="books" className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Books ({filteredBooks.length})</span>
            </TabsTrigger>
            <TabsTrigger value="movies" className="flex items-center space-x-2">
              <Film className="h-4 w-4" />
              <span>Movies ({filteredMovies.length})</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="books" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <Card key={book.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex space-x-4">
                      <img
                        src={book.cover || "/placeholder.svg"}
                        alt={book.title}
                        className="w-16 h-24 object-cover rounded-md bg-gray-200"
                      />
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{book.title}</CardTitle>
                        <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm ml-1">{book.rating}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {book.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm text-gray-600">{book.description}</p>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs text-blue-800">
                          <Lightbulb className="h-3 w-3 inline mr-1" />
                          {book.reason}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{book.readTime}</span>
                        <Badge variant="secondary">{book.theme}</Badge>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" className="flex-1">
                          Add to Reading List
                        </Button>
                        <Button size="sm" variant="outline">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="movies" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMovies.map((movie) => (
                <Card key={movie.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex space-x-4">
                      <img
                        src={movie.poster || "/placeholder.svg"}
                        alt={movie.title}
                        className="w-16 h-24 object-cover rounded-md bg-gray-200"
                      />
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1">{movie.title}</CardTitle>
                        <p className="text-sm text-gray-600 mb-1">Directed by {movie.director}</p>
                        <p className="text-xs text-gray-500 mb-2">
                          {movie.year} • {movie.genre}
                        </p>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm ml-1">{movie.rating}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm text-gray-600">{movie.description}</p>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <p className="text-xs text-purple-800">
                          <Lightbulb className="h-3 w-3 inline mr-1" />
                          {movie.reason}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{movie.duration}</span>
                        <Badge variant="secondary">{movie.theme}</Badge>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" className="flex-1">
                          Add to Watchlist
                        </Button>
                        <Button size="sm" variant="outline">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
