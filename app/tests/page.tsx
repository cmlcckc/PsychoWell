"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, Clock, TrendingUp, Heart, Moon, Lightbulb, Target, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function TestsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "All Tests", count: 12 },
    { id: "emotional", name: "Emotional", count: 4 },
    { id: "cognitive", name: "Cognitive", count: 3 },
    { id: "behavioral", name: "Behavioral", count: 3 },
    { id: "wellness", name: "Wellness", count: 2 },
  ]

  const tests = [
    {
      id: "stress",
      title: "Stress Level Assessment",
      description: "Evaluate your current stress levels and identify potential stressors in your life.",
      duration: "5-7 minutes",
      difficulty: "Easy",
      category: "emotional",
      icon: Brain,
      color: "text-red-600",
      bgColor: "bg-red-50",
      completed: true,
      lastScore: 65,
    },
    {
      id: "anxiety",
      title: "Anxiety Screening",
      description: "Assess anxiety symptoms and their impact on your daily functioning.",
      duration: "8-10 minutes",
      difficulty: "Medium",
      category: "emotional",
      icon: Heart,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      completed: true,
      lastScore: 45,
    },
    {
      id: "happiness",
      title: "Happiness & Life Satisfaction",
      description: "Measure your overall life satisfaction and subjective well-being.",
      duration: "6-8 minutes",
      difficulty: "Easy",
      category: "emotional",
      icon: Heart,
      color: "text-green-600",
      bgColor: "bg-green-50",
      completed: true,
      lastScore: 78,
    },
    {
      id: "sleep",
      title: "Sleep Quality Index",
      description: "Evaluate your sleep patterns and identify factors affecting sleep quality.",
      duration: "5-7 minutes",
      difficulty: "Easy",
      category: "wellness",
      icon: Moon,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      completed: true,
      lastScore: 60,
    },
    {
      id: "emotional-intelligence",
      title: "Emotional Intelligence",
      description: "Assess your ability to recognize, understand, and manage emotions.",
      duration: "12-15 minutes",
      difficulty: "Medium",
      category: "emotional",
      icon: Lightbulb,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      completed: true,
      lastScore: 82,
    },
    {
      id: "cognitive-flexibility",
      title: "Cognitive Flexibility",
      description: "Test your ability to adapt thinking and switch between different concepts.",
      duration: "10-12 minutes",
      difficulty: "Hard",
      category: "cognitive",
      icon: Brain,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      completed: false,
    },
    {
      id: "attention-focus",
      title: "Attention & Focus",
      description: "Measure your ability to concentrate and maintain attention on tasks.",
      duration: "8-10 minutes",
      difficulty: "Medium",
      category: "cognitive",
      icon: Target,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      completed: false,
    },
    {
      id: "memory-assessment",
      title: "Memory Assessment",
      description: "Evaluate different types of memory including working and long-term memory.",
      duration: "15-20 minutes",
      difficulty: "Hard",
      category: "cognitive",
      icon: Brain,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      completed: false,
    },
  ]

  const filteredTests = selectedCategory === "all" ? tests : tests.filter((test) => test.category === selectedCategory)

  const completedTests = tests.filter((test) => test.completed).length
  const totalTests = tests.length
  const completionPercentage = (completedTests / totalTests) * 100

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
            Psychological Assessments
          </h2>
          <p className="text-gray-600 text-lg">
            Discover insights about your mental health and cognitive abilities through scientifically-backed
            assessments.
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8 border-green-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardTitle className="flex items-center space-x-2 text-green-700">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span>Your Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Overall Completion</span>
                  <span className="text-sm text-gray-600">
                    {completedTests}/{totalTests}
                  </span>
                </div>
                <Progress value={completionPercentage} className="h-3" />
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{completedTests}</div>
                  <div className="text-sm text-gray-600">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">{totalTests - completedTests}</div>
                  <div className="text-sm text-gray-600">Remaining</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-600">Average time: 8 minutes per test</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category Filter */}
        <div className="mb-6">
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

        {/* Tests Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTests.map((test) => (
            <Card key={test.id} className="hover:shadow-lg transition-shadow border-gray-200">
              <CardHeader>
                <div className={`w-12 h-12 ${test.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                  <test.icon className={`h-6 w-6 ${test.color}`} />
                </div>
                <CardTitle className="text-lg">{test.title}</CardTitle>
                <CardDescription>{test.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">{test.duration}</span>
                    </div>
                    <Badge
                      variant={
                        test.difficulty === "Easy"
                          ? "default"
                          : test.difficulty === "Medium"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {test.difficulty}
                    </Badge>
                  </div>

                  {test.completed && (
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-green-800">Last Score:</span>
                        <span className="font-medium text-green-800">{test.lastScore}/100</span>
                      </div>
                    </div>
                  )}

                  <Link href={`/tests/${test.id}`}>
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                      {test.completed ? "Retake Test" : "Start Test"}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
