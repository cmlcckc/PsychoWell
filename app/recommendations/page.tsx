"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, ArrowLeft, Film, BookOpen, Search, Heart, Lightbulb, Target, Star, Check, Plus } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function RecommendationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTheme, setSelectedTheme] = useState("all")
  const [activeTab, setActiveTab] = useState("books")
  const [readingList, setReadingList] = useState<number[]>([])
  const [watchlist, setWatchlist] = useState<number[]>([])
  const [favorites, setFavorites] = useState<number[]>([])
  const { toast } = useToast()

  const themes = [
    { id: "all", name: "All Themes" },
    { id: "mindfulness", name: "Mindfulness" },
    { id: "resilience", name: "Resilience" },
    { id: "relationships", name: "Relationships" },
    { id: "trauma", name: "Trauma Recovery" },
    { id: "happiness", name: "Happiness" },
    { id: "anxiety", name: "Anxiety Management" },
  ]

  const books = [
    {
      id: 1,
      title: "The Power of Now",
      author: "Eckhart Tolle",
      rating: 4.8,
      theme: "mindfulness",
      description: "A guide to spiritual enlightenment through living in the present moment.",
      reason: "Recommended based on your high mindfulness interest and stress levels",
      cover: "/images/books/power-of-now.jpg",
      readTime: "6-8 hours",
      difficulty: "Beginner",
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      rating: 4.9,
      theme: "resilience",
      description: "The proven way to build good habits and break bad ones.",
      reason: "Recommended for developing emotional resilience",
      cover: "/images/books/atomic-habits.jpg",
      readTime: "5-7 hours",
      difficulty: "Beginner",
    },
    {
      id: 3,
      title: "Emotional Intelligence 2.0",
      author: "Travis Bradberry",
      rating: 4.6,
      theme: "relationships",
      description: "Strategies to increase your EQ and improve relationships.",
      reason: "Matches your emotional intelligence test results",
      cover: "/images/books/emotional-intelligence.jpg",
      readTime: "4-6 hours",
      difficulty: "Intermediate",
    },
    {
      id: 4,
      title: "The Body Keeps the Score",
      author: "Bessel van der Kolk",
      rating: 4.7,
      theme: "trauma",
      description: "Brain, mind, and body in the healing of trauma.",
      reason: "For understanding trauma and recovery processes",
      cover: "/images/books/body-keeps-score.jpg",
      readTime: "8-10 hours",
      difficulty: "Advanced",
    },
    {
      id: 5,
      title: "The Happiness Hypothesis",
      author: "Jonathan Haidt",
      rating: 4.5,
      theme: "happiness",
      description: "Finding modern truth in ancient wisdom about happiness.",
      reason: "Based on your happiness assessment scores",
      cover: "/images/books/happiness-hypothesis.jpg",
      readTime: "7-9 hours",
      difficulty: "Intermediate",
    },
    {
      id: 6,
      title: "Dare: The New Way to End Anxiety",
      author: "Barry McDonagh",
      rating: 4.4,
      theme: "anxiety",
      description: "A revolutionary approach to stopping anxiety and panic attacks.",
      reason: "Recommended for anxiety management techniques",
      cover: "/images/books/dare-anxiety.jpg",
      readTime: "5-7 hours",
      difficulty: "Beginner",
    },
  ]

  const movies = [
    {
      id: 1,
      title: "Inside Out",
      director: "Pete Docter",
      year: 2015,
      rating: 4.9,
      theme: "emotional intelligence",
      description: "A journey through the emotions of a young girl dealing with change.",
      reason: "Perfect for understanding emotional processing",
      poster: "/images/movies/inside-out.jpg",
      duration: "95 minutes",
      genre: "Animation, Family",
    },
    {
      id: 2,
      title: "Good Will Hunting",
      director: "Gus Van Sant",
      year: 1997,
      rating: 4.8,
      theme: "therapy",
      description: "A troubled young genius finds healing through therapy.",
      reason: "Shows the therapeutic process and healing",
      poster: "/images/movies/good-will-hunting.jpg",
      duration: "126 minutes",
      genre: "Drama",
    },
    {
      id: 3,
      title: "A Beautiful Mind",
      director: "Ron Howard",
      year: 2001,
      rating: 4.7,
      theme: "mental health",
      description: "The story of mathematician John Nash's struggle with schizophrenia.",
      reason: "Insight into mental health challenges and resilience",
      poster: "/images/movies/beautiful-mind.jpg",
      duration: "135 minutes",
      genre: "Biography, Drama",
    },
    {
      id: 4,
      title: "The Pursuit of Happyness",
      director: "Gabriele Muccino",
      year: 2006,
      rating: 4.6,
      theme: "resilience",
      description: "A father's struggle with homelessness while pursuing his dreams.",
      reason: "Demonstrates resilience and determination",
      poster: "/images/movies/pursuit-happyness.jpg",
      duration: "117 minutes",
      genre: "Biography, Drama",
    },
    {
      id: 5,
      title: "Her",
      director: "Spike Jonze",
      year: 2013,
      rating: 4.5,
      theme: "relationships",
      description: "A man develops a relationship with an AI operating system.",
      reason: "Explores modern relationships and emotional connection",
      poster: "/images/movies/her.jpg",
      duration: "126 minutes",
      genre: "Romance, Sci-Fi",
    },
    {
      id: 6,
      title: "Mindfulness: Be Happy Now",
      director: "Various",
      year: 2020,
      rating: 4.3,
      theme: "mindfulness",
      description: "A documentary exploring mindfulness practices and benefits.",
      reason: "Based on your interest in mindfulness techniques",
      poster: "/images/movies/mindfulness-doc.jpg",
      duration: "90 minutes",
      genre: "Documentary",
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

  const addToReadingList = (bookId: number, bookTitle: string) => {
    if (readingList.includes(bookId)) {
      setReadingList(readingList.filter((id) => id !== bookId))
      toast({
        title: "Removed from Reading List",
        description: `"${bookTitle}" has been removed from your reading list.`,
      })
    } else {
      setReadingList([...readingList, bookId])
      toast({
        title: "Added to Reading List",
        description: `"${bookTitle}" has been added to your reading list.`,
      })
    }
  }

  const addToWatchlist = (movieId: number, movieTitle: string) => {
    if (watchlist.includes(movieId)) {
      setWatchlist(watchlist.filter((id) => id !== movieId))
      toast({
        title: "Removed from Watchlist",
        description: `"${movieTitle}" has been removed from your watchlist.`,
      })
    } else {
      setWatchlist([...watchlist, movieId])
      toast({
        title: "Added to Watchlist",
        description: `"${movieTitle}" has been added to your watchlist.`,
      })
    }
  }

  const toggleFavorite = (itemId: number, itemTitle: string, type: "book" | "movie") => {
    if (favorites.includes(itemId)) {
      setFavorites(favorites.filter((id) => id !== itemId))
      toast({
        title: "Removed from Favorites",
        description: `"${itemTitle}" has been removed from your favorites.`,
      })
    } else {
      setFavorites([...favorites, itemId])
      toast({
        title: "Added to Favorites",
        description: `"${itemTitle}" has been added to your favorites.`,
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  PsychWell
                </h1>
              </Link>
            </div>
            <Link href="/">
              <Button variant="outline" size="sm" className="border-purple-200 text-purple-600 hover:bg-purple-50">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Personalized Recommendations
          </h2>
          <p className="text-gray-600 text-lg">
            Discover books and movies curated based on your psychological profile and interests.
          </p>
        </div>

        {/* Recommendation Stats */}
        <Card className="mb-8 border-purple-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
            <CardTitle className="flex items-center space-x-2 text-purple-700">
              <Target className="h-5 w-5 text-purple-600" />
              <span>Your Recommendation Profile</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">{readingList.length}</div>
                <div className="text-sm text-gray-600">Reading List Items</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">{watchlist.length}</div>
                <div className="text-sm text-gray-600">Watchlist Items</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">{favorites.length}</div>
                <div className="text-sm text-gray-600">Favorite Items</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-1">92%</div>
                <div className="text-sm text-gray-600">Match Accuracy</div>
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
          <TabsList className="grid w-full grid-cols-2 bg-white border border-purple-200">
            <TabsTrigger
              value="books"
              className="flex items-center space-x-2 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700"
            >
              <BookOpen className="h-4 w-4" />
              <span>Books ({filteredBooks.length})</span>
            </TabsTrigger>
            <TabsTrigger
              value="movies"
              className="flex items-center space-x-2 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700"
            >
              <Film className="h-4 w-4" />
              <span>Movies ({filteredMovies.length})</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="books" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <Card key={book.id} className="hover:shadow-lg transition-shadow border-gray-200">
                  <CardHeader>
                    <div className="flex space-x-4">
                      <img
                        src={book.cover || "/placeholder.svg"}
                        alt={book.title}
                        className="w-16 h-24 object-cover rounded-md shadow-sm"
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
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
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
                        <Button
                          size="sm"
                          className={`flex-1 ${
                            readingList.includes(book.id)
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-gradient-to-r from-blue-500 to-purple-600"
                          }`}
                          onClick={() => addToReadingList(book.id, book.title)}
                        >
                          {readingList.includes(book.id) ? (
                            <>
                              <Check className="h-4 w-4 mr-1" />
                              In Reading List
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4 mr-1" />
                              Add to Reading List
                            </>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleFavorite(book.id, book.title, "book")}
                          className={favorites.includes(book.id) ? "text-red-500 border-red-200" : ""}
                        >
                          <Heart className={`h-4 w-4 ${favorites.includes(book.id) ? "fill-current" : ""}`} />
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
                <Card key={movie.id} className="hover:shadow-lg transition-shadow border-gray-200">
                  <CardHeader>
                    <div className="flex space-x-4">
                      <img
                        src={movie.poster || "/placeholder.svg"}
                        alt={movie.title}
                        className="w-16 h-24 object-cover rounded-md shadow-sm"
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
                      <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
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
                        <Button
                          size="sm"
                          className={`flex-1 ${
                            watchlist.includes(movie.id)
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-gradient-to-r from-purple-500 to-pink-600"
                          }`}
                          onClick={() => addToWatchlist(movie.id, movie.title)}
                        >
                          {watchlist.includes(movie.id) ? (
                            <>
                              <Check className="h-4 w-4 mr-1" />
                              In Watchlist
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4 mr-1" />
                              Add to Watchlist
                            </>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleFavorite(movie.id, movie.title, "movie")}
                          className={favorites.includes(movie.id) ? "text-red-500 border-red-200" : ""}
                        >
                          <Heart className={`h-4 w-4 ${favorites.includes(movie.id) ? "fill-current" : ""}`} />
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
