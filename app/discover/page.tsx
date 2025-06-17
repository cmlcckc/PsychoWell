"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Header } from "@/components/layout/header"
import {
  Brain,
  Search,
  TrendingUp,
  Star,
  BookOpen,
  Film,
  Users,
  Clock,
  Heart,
  Zap,
  Target,
  Play,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("trending")

  const trendingTopics = [
    {
      title: "Cognitive Behavioral Therapy",
      description: "Learn about CBT techniques and applications in daily life",
      category: "Therapy",
      popularity: 95,
      icon: Brain,
      color: "bg-blue-500",
      href: "/learn/daily-life",
    },
    {
      title: "Mindfulness & Meditation",
      description: "Explore mindfulness practices for mental wellness and stress reduction",
      category: "Wellness",
      popularity: 88,
      icon: Heart,
      color: "bg-green-500",
      href: "/learn/daily-life",
    },
    {
      title: "Positive Psychology",
      description: "Discover the science of happiness and well-being",
      category: "Research",
      popularity: 82,
      icon: Star,
      color: "bg-yellow-500",
      href: "/learn/daily-life",
    },
    {
      title: "Stress Management",
      description: "Effective strategies for managing daily stress and anxiety",
      category: "Wellness",
      popularity: 90,
      icon: Target,
      color: "bg-red-500",
      href: "/learn/daily-life",
    },
  ]

  const featuredContent = [
    {
      type: "book",
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      description: "A groundbreaking tour of the mind and explains the two systems that drive the way we think.",
      rating: 4.8,
      category: "Cognitive Psychology",
      image: "/placeholder.svg?height=200&width=150",
      href: "/recommendations",
    },
    {
      type: "movie",
      title: "Inside Out",
      author: "Pixar Animation",
      description: "A journey into the mind of an 11-year-old girl and her emotions.",
      rating: 4.9,
      category: "Emotional Intelligence",
      image: "/placeholder.svg?height=200&width=150",
      href: "/recommendations",
    },
    {
      type: "test",
      title: "Stress Level Assessment",
      author: "PsychWell Team",
      description: "Evaluate your current stress levels and get personalized recommendations.",
      rating: 4.7,
      category: "Mental Health",
      image: "/placeholder.svg?height=200&width=150",
      href: "/tests/quick/stress-level",
    },
  ]

  const psychologyAreas = [
    {
      name: "Clinical Psychology",
      description: "Mental health assessment and treatment approaches",
      testsCount: 8,
      articlesCount: 24,
      icon: Brain,
      color: "from-blue-500 to-blue-600",
      href: "/tests",
    },
    {
      name: "Social Psychology",
      description: "How people interact and influence each other",
      testsCount: 5,
      articlesCount: 18,
      icon: Users,
      color: "from-green-500 to-green-600",
      href: "/learn/daily-life",
    },
    {
      name: "Cognitive Psychology",
      description: "Mental processes like memory and perception",
      testsCount: 7,
      articlesCount: 32,
      icon: Zap,
      color: "from-purple-500 to-purple-600",
      href: "/games",
    },
    {
      name: "Developmental Psychology",
      description: "How people change throughout their lives",
      testsCount: 4,
      articlesCount: 15,
      icon: TrendingUp,
      color: "from-orange-500 to-orange-600",
      href: "/learn/daily-life",
    },
  ]

  const quickTests = [
    {
      title: "Quick Mood Check",
      description: "Assess your current emotional state",
      duration: "2 min",
      href: "/tests/quick/mood-check",
    },
    {
      title: "Stress Level",
      description: "Measure your stress levels",
      duration: "3 min",
      href: "/tests/quick/stress-level",
    },
    {
      title: "Focus Test",
      description: "Test your concentration ability",
      duration: "5 min",
      href: "/tests/quick/focus-test",
    },
  ]

  const recentlyAdded = [
    {
      title: "The Power of Now",
      type: "Book",
      addedDate: "2 days ago",
      category: "Mindfulness",
      rating: 4.6,
      href: "/recommendations",
    },
    {
      title: "A Beautiful Mind",
      type: "Movie",
      addedDate: "3 days ago",
      category: "Mental Health",
      rating: 4.8,
      href: "/recommendations",
    },
    {
      title: "Anxiety Assessment Quiz",
      type: "Test",
      addedDate: "1 week ago",
      category: "Mental Health",
      rating: 4.5,
      href: "/tests",
    },
    {
      title: "Memory Palace Game",
      type: "Game",
      addedDate: "1 week ago",
      category: "Cognitive Training",
      rating: 4.7,
      href: "/games",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Discover Psychology
          </h2>
          <p className="text-gray-600 text-lg">Explore the fascinating world of psychology and mental wellness</p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8 border-indigo-200 shadow-lg bg-gradient-to-r from-indigo-50 to-purple-50">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search for psychology topics, tests, books, or movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-3 text-lg border-gray-300 focus:border-purple-500 bg-white"
              />
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-white border border-purple-200 shadow-sm">
            <TabsTrigger
              value="trending"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
            >
              Trending
            </TabsTrigger>
            <TabsTrigger
              value="areas"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
            >
              Psychology Areas
            </TabsTrigger>
            <TabsTrigger
              value="featured"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
            >
              Featured Content
            </TabsTrigger>
            <TabsTrigger
              value="recent"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
            >
              Recently Added
            </TabsTrigger>
          </TabsList>

          {/* Trending Topics */}
          <TabsContent value="trending" className="space-y-6">
            <Card className="border-yellow-200 shadow-lg bg-gradient-to-r from-yellow-50 to-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-orange-700">
                  <TrendingUp className="h-5 w-5" />
                  <span>Trending Psychology Topics</span>
                </CardTitle>
                <CardDescription className="text-orange-600">Most popular topics this week</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {trendingTopics.map((topic, index) => (
                    <Link key={index} href={topic.href}>
                      <div className="group p-4 border-2 border-gray-200 rounded-xl hover:border-purple-300 hover:shadow-lg transition-all cursor-pointer bg-white/70">
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 rounded-lg ${topic.color} shadow-md`}>
                            <topic.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
                                {topic.title}
                              </h3>
                              <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{topic.description}</p>
                            <div className="flex items-center justify-between">
                              <Badge variant="outline" className="bg-white">
                                {topic.category}
                              </Badge>
                              <div className="flex items-center space-x-2">
                                <div className="text-sm text-gray-500">Popularity:</div>
                                <div className="text-sm font-medium text-green-600">{topic.popularity}%</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Tests Section */}
            <Card className="border-blue-200 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-blue-700">
                  <Brain className="h-5 w-5" />
                  <span>Quick Tests</span>
                </CardTitle>
                <CardDescription className="text-blue-600">Fast assessments you can take right now</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-3 gap-4">
                  {quickTests.map((test, index) => (
                    <Link key={index} href={test.href}>
                      <div className="p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer bg-white/70">
                        <h4 className="font-medium text-blue-900 mb-1">{test.title}</h4>
                        <p className="text-sm text-blue-700 mb-2">{test.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-blue-600">{test.duration}</span>
                          <ChevronRight className="h-3 w-3 text-blue-500" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Psychology Areas */}
          <TabsContent value="areas" className="space-y-6">
            <Card className="border-blue-200 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-blue-700">
                  <Brain className="h-5 w-5" />
                  <span>Psychology Areas</span>
                </CardTitle>
                <CardDescription className="text-blue-600">Explore different branches of psychology</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {psychologyAreas.map((area, index) => (
                    <Link key={index} href={area.href}>
                      <div className="group p-6 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer bg-white/70">
                        <div className="flex items-start space-x-4">
                          <div className={`p-3 rounded-lg bg-gradient-to-r ${area.color} shadow-md`}>
                            <area.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                                {area.name}
                              </h3>
                              <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{area.description}</p>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Brain className="h-4 w-4 text-blue-500" />
                                <span className="text-sm text-gray-600">{area.testsCount} tests</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <BookOpen className="h-4 w-4 text-green-500" />
                                <span className="text-sm text-gray-600">{area.articlesCount} articles</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Featured Content */}
          <TabsContent value="featured" className="space-y-6">
            <Card className="border-purple-200 shadow-lg bg-gradient-to-r from-purple-50 to-pink-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-purple-700">
                  <Star className="h-5 w-5" />
                  <span>Featured Content</span>
                </CardTitle>
                <CardDescription className="text-purple-600">
                  Hand-picked recommendations from our experts
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {featuredContent.map((content, index) => (
                    <Link key={index} href={content.href}>
                      <div className="group border-2 border-gray-200 rounded-xl hover:border-purple-300 hover:shadow-lg transition-all cursor-pointer overflow-hidden bg-white">
                        <div className="aspect-[3/4] bg-gray-100 relative">
                          <img
                            src={content.image || "/placeholder.svg"}
                            alt={content.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 right-2">
                            <Badge className="bg-white/90 text-gray-700">
                              {content.type === "book" && <BookOpen className="h-3 w-3 mr-1" />}
                              {content.type === "movie" && <Film className="h-3 w-3 mr-1" />}
                              {content.type === "test" && <Brain className="h-3 w-3 mr-1" />}
                              {content.type}
                            </Badge>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
                            {content.title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">{content.author}</p>
                          <p className="text-xs text-gray-500 mt-2 line-clamp-2">{content.description}</p>
                          <div className="flex items-center justify-between mt-3">
                            <Badge variant="outline" className="text-xs">
                              {content.category}
                            </Badge>
                            <div className="flex items-center space-x-1">
                              <Star className="h-3 w-3 text-yellow-500 fill-current" />
                              <span className="text-sm font-medium">{content.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recently Added */}
          <TabsContent value="recent" className="space-y-6">
            <Card className="border-green-200 shadow-lg bg-gradient-to-r from-green-50 to-emerald-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-green-700">
                  <Clock className="h-5 w-5" />
                  <span>Recently Added</span>
                </CardTitle>
                <CardDescription className="text-green-600">Latest additions to our psychology library</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {recentlyAdded.map((item, index) => (
                    <Link key={index} href={item.href}>
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-white/70 transition-colors cursor-pointer bg-white/50">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-gray-100 rounded-lg">
                            {item.type === "Book" && <BookOpen className="h-5 w-5 text-green-600" />}
                            {item.type === "Movie" && <Film className="h-5 w-5 text-purple-600" />}
                            {item.type === "Test" && <Brain className="h-5 w-5 text-blue-600" />}
                            {item.type === "Game" && <Play className="h-5 w-5 text-orange-600" />}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{item.title}</h4>
                            <div className="flex items-center space-x-3 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {item.type}
                              </Badge>
                              <span className="text-xs text-gray-500">{item.category}</span>
                              <span className="text-xs text-gray-500">{item.addedDate}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium">{item.rating}</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
