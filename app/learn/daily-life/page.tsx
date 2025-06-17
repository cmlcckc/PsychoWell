"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Brain, ArrowLeft, Search, Clock, User, BookOpen, Eye, ThumbsUp, Share2, Bookmark } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

export default function DailyLifePsychologyPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [bookmarkedArticles, setBookmarkedArticles] = useState<number[]>([])
  const [likedArticles, setLikedArticles] = useState<number[]>([])
  const { toast } = useToast()

  const articles = [
    {
      id: 1,
      title: "The Psychology of First Impressions",
      description: "How we form judgments about others in the first few seconds of meeting them.",
      category: "Social Psychology",
      readTime: "5 min read",
      author: "Dr. Sarah Johnson",
      likes: 234,
      views: 1520,
      content:
        "Research shows that we form impressions of others within milliseconds of meeting them. These snap judgments are based on facial features, body language, and vocal cues...",
      tags: ["First Impressions", "Social Interaction", "Nonverbal Communication"],
      difficulty: "Beginner",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 2,
      title: "Why We Procrastinate and How to Stop",
      description:
        "Understanding the psychological mechanisms behind procrastination and practical strategies to overcome it.",
      category: "Behavioral Psychology",
      readTime: "8 min read",
      author: "Dr. Michael Chen",
      likes: 456,
      views: 2340,
      content:
        "Procrastination isn't about laziness or poor time management. It's an emotional regulation problem where we avoid tasks that make us feel uncomfortable...",
      tags: ["Procrastination", "Productivity", "Self-Control"],
      difficulty: "Intermediate",
      color: "from-green-500 to-green-600",
    },
    {
      id: 3,
      title: "The Science of Happiness in Relationships",
      description: "What psychological research tells us about building and maintaining happy relationships.",
      category: "Positive Psychology",
      readTime: "6 min read",
      author: "Dr. Emily Rodriguez",
      likes: 789,
      views: 3210,
      content:
        "Happy relationships aren't just about compatibility. Research shows that specific behaviors and mindsets can significantly improve relationship satisfaction...",
      tags: ["Relationships", "Happiness", "Communication"],
      difficulty: "Beginner",
      color: "from-pink-500 to-pink-600",
    },
    {
      id: 4,
      title: "Decision Making Under Pressure",
      description: "How stress affects our decision-making process and strategies for better choices.",
      category: "Cognitive Psychology",
      readTime: "7 min read",
      author: "Dr. James Wilson",
      likes: 345,
      views: 1890,
      content:
        "When we're under pressure, our brains shift into a different mode of operation. Understanding this can help us make better decisions even in stressful situations...",
      tags: ["Decision Making", "Stress", "Critical Thinking"],
      difficulty: "Advanced",
      color: "from-purple-500 to-purple-600",
    },
    {
      id: 5,
      title: "The Psychology of Habits",
      description: "How habits form in the brain and evidence-based strategies for building good habits.",
      category: "Behavioral Psychology",
      readTime: "9 min read",
      author: "Dr. Lisa Thompson",
      likes: 567,
      views: 2780,
      content:
        "Habits are automatic behaviors that our brains develop to save energy. Understanding the habit loop can help us build positive habits and break negative ones...",
      tags: ["Habits", "Behavior Change", "Neuroscience"],
      difficulty: "Intermediate",
      color: "from-orange-500 to-orange-600",
    },
    {
      id: 6,
      title: "Understanding Emotional Intelligence",
      description: "The four components of emotional intelligence and how to develop them in daily life.",
      category: "Emotional Psychology",
      readTime: "10 min read",
      author: "Dr. Amanda Foster",
      likes: 432,
      views: 2150,
      content:
        "Emotional intelligence consists of self-awareness, self-regulation, empathy, and social skills. These can be developed through practice and mindfulness...",
      tags: ["Emotional Intelligence", "Self-Awareness", "Empathy"],
      difficulty: "Intermediate",
      color: "from-teal-500 to-teal-600",
    },
  ]

  const categories = [
    "All",
    "Social Psychology",
    "Behavioral Psychology",
    "Positive Psychology",
    "Cognitive Psychology",
    "Emotional Psychology",
  ]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleBookmark = (articleId: number, title: string) => {
    setBookmarkedArticles((prev) => {
      const isBookmarked = prev.includes(articleId)
      if (isBookmarked) {
        toast({
          title: "Removed from bookmarks",
          description: `"${title}" has been removed from your bookmarks.`,
        })
        return prev.filter((id) => id !== articleId)
      } else {
        toast({
          title: "Added to bookmarks",
          description: `"${title}" has been bookmarked for later reading.`,
        })
        return [...prev, articleId]
      }
    })
  }

  const handleLike = (articleId: number, title: string) => {
    setLikedArticles((prev) => {
      const isLiked = prev.includes(articleId)
      if (isLiked) {
        toast({
          title: "Like removed",
          description: `You unliked "${title}".`,
        })
        return prev.filter((id) => id !== articleId)
      } else {
        toast({
          title: "Article liked",
          description: `You liked "${title}".`,
        })
        return [...prev, articleId]
      }
    })
  }

  const handleShare = (title: string) => {
    toast({
      title: "Link copied",
      description: `Link to "${title}" has been copied to your clipboard.`,
    })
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
            <Link href="/learn">
              <Button variant="outline" size="sm" className="border-purple-200 text-purple-600 hover:bg-purple-50">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Learn
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Psychology in Daily Life
          </h2>
          <p className="text-gray-600 text-lg">
            Discover how psychological principles apply to everyday situations and relationships
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <Card className="border-indigo-200 shadow-lg">
            <CardContent className="p-6">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search articles by title, content, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 py-3 text-lg border-gray-300 focus:border-purple-500"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={
                      selectedCategory === category
                        ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                        : "border-purple-200 text-purple-600 hover:bg-purple-50"
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Card
              key={article.id}
              className="border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <CardHeader className={`bg-gradient-to-r ${article.color} text-white`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <Badge variant="secondary" className="bg-white/20 text-white mb-2">
                      {article.category}
                    </Badge>
                    <CardTitle className="text-lg font-semibold line-clamp-2 group-hover:text-gray-100 transition-colors">
                      {article.title}
                    </CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleBookmark(article.id, article.title)}
                    className="text-white hover:bg-white/20 p-1"
                  >
                    <Bookmark className={`h-4 w-4 ${bookmarkedArticles.includes(article.id) ? "fill-current" : ""}`} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardDescription className="text-gray-600 mb-4 line-clamp-3">{article.description}</CardDescription>

                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {article.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{article.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{article.likes + (likedArticles.includes(article.id) ? 1 : 0)}</span>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      article.difficulty === "Beginner"
                        ? "border-green-300 text-green-600"
                        : article.difficulty === "Intermediate"
                          ? "border-yellow-300 text-yellow-600"
                          : "border-red-300 text-red-600"
                    }`}
                  >
                    {article.difficulty}
                  </Badge>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLike(article.id, article.title)}
                      className={`p-2 ${likedArticles.includes(article.id) ? "text-red-500" : "text-gray-500"} hover:text-red-500`}
                    >
                      <ThumbsUp className={`h-4 w-4 ${likedArticles.includes(article.id) ? "fill-current" : ""}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleShare(article.title)}
                      className="p-2 text-gray-500 hover:text-blue-500"
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600"
                  >
                    <BookOpen className="h-3 w-3 mr-1" />
                    Read Article
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <Card className="border-gray-200 shadow-lg">
            <CardContent className="p-12 text-center">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600">Try adjusting your search terms or category filter.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
