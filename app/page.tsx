"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { Header } from "@/components/layout/header"
import { useUserStore } from "@/lib/store"
import { getTodaysTip } from "@/lib/daily-tips"
import {
  Brain,
  Heart,
  BookOpen,
  Zap,
  Star,
  BarChart3,
  Coffee,
  Gamepad2,
  CheckCircle,
  Sparkles,
  Clock,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const { user, addMoodEntry, addXP } = useUserStore()
  const [currentMood, setCurrentMood] = useState<number | null>(null)
  const [moodSaved, setMoodSaved] = useState(false)
  const [todaysTip] = useState(getTodaysTip())
  const { toast } = useToast()

  const moodLabels = ["Very Bad", "Bad", "Neutral", "Good", "Excellent"]
  const moodEmojis = ["😢", "😕", "😐", "😊", "😄"]
  const moodColors = [
    "bg-red-100 border-red-300",
    "bg-orange-100 border-orange-300",
    "bg-yellow-100 border-yellow-300",
    "bg-green-100 border-green-300",
    "bg-blue-100 border-blue-300",
  ]

  // Check if mood was already logged today
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0]
    const todaysMood = user.moodHistory.find((entry) => entry.date === today)
    if (todaysMood) {
      setCurrentMood(todaysMood.mood)
      setMoodSaved(true)
    }
  }, [user.moodHistory])

  // Main 3 options only
  const mainOptions = [
    {
      title: "Take Psychological Tests",
      description: "Assess your mental health and cognitive abilities",
      icon: Brain,
      href: "/tests",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-100",
      textColor: "text-blue-600",
    },
    {
      title: "Get Recommendations",
      description: "Discover personalized books and movies",
      icon: BookOpen,
      href: "/recommendations",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-100",
      textColor: "text-purple-600",
    },
    {
      title: "Play Psychology Games",
      description: "Learn through interactive experiences",
      icon: Gamepad2,
      href: "/games",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-gradient-to-br from-orange-50 to-yellow-100",
      textColor: "text-orange-600",
    },
  ]

  const handleMoodSubmit = () => {
    if (currentMood) {
      addMoodEntry(currentMood)
      addXP(10) // Reward for daily mood tracking
      setMoodSaved(true)
      toast({
        title: "Mood Saved! 🎉",
        description: `Your mood (${moodLabels[currentMood - 1]}) has been recorded for today. +10 XP earned!`,
      })

      setTimeout(() => {
        setMoodSaved(false)
      }, 3000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Welcome back, {user.name}! 👋
          </h2>
          <p className="text-gray-600 text-lg">Ready to continue your psychology journey today?</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Daily Mood Check */}
            <Card className="border-pink-200 shadow-lg bg-gradient-to-r from-pink-50 to-purple-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-pink-500" />
                  <span className="text-pink-700">How are you feeling today?</span>
                </CardTitle>
                <CardDescription className="text-pink-600">
                  Track your daily mood to understand patterns
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                {!moodSaved ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-5 gap-3">
                      {[1, 2, 3, 4, 5].map((mood) => (
                        <button
                          key={mood}
                          onClick={() => setCurrentMood(mood)}
                          className={`p-4 rounded-xl border-2 transition-all transform hover:scale-105 ${
                            currentMood === mood
                              ? `${moodColors[mood - 1]} border-2 shadow-lg`
                              : "border-gray-200 hover:border-gray-300 bg-white"
                          }`}
                        >
                          <div className="text-3xl mb-2">{moodEmojis[mood - 1]}</div>
                          <div className="text-xs font-medium text-gray-700">{moodLabels[mood - 1]}</div>
                        </button>
                      ))}
                    </div>
                    {currentMood && (
                      <div className="flex justify-center">
                        <Button
                          onClick={handleMoodSubmit}
                          className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-medium rounded-xl shadow-lg transform hover:scale-105 transition-all"
                        >
                          <Heart className="h-4 w-4 mr-2" />
                          Save My Mood
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-green-700 mb-2">Mood Saved Successfully! 🎉</h3>
                    <p className="text-green-600">Your mood has been recorded for today.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Main 3 Options */}
            <Card className="border-indigo-200 shadow-lg bg-gradient-to-r from-indigo-50 to-blue-50">
              <CardHeader>
                <CardTitle className="text-indigo-700 text-center text-2xl">Choose Your Path</CardTitle>
                <CardDescription className="text-indigo-600 text-center">
                  What would you like to explore today?
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-6">
                  {mainOptions.map((option, index) => (
                    <Link key={index} href={option.href}>
                      <div
                        className={`group p-6 rounded-xl border-2 border-gray-200 hover:border-gray-300 ${option.bgColor} hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer h-full`}
                      >
                        <div className="text-center space-y-4">
                          <div className={`mx-auto p-4 rounded-xl bg-gradient-to-r ${option.color} shadow-lg w-fit`}>
                            <option.icon className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h3
                              className={`font-bold text-lg ${option.textColor} group-hover:text-gray-900 transition-colors`}
                            >
                              {option.title}
                            </h3>
                            <p className="text-sm text-gray-600 mt-2">{option.description}</p>
                          </div>
                          <Button
                            className={`w-full bg-gradient-to-r ${option.color} hover:opacity-90 text-white font-medium`}
                          >
                            Get Started
                          </Button>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Level Progress */}
            <Card className="border-yellow-200 shadow-lg bg-gradient-to-r from-yellow-50 to-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-orange-700">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span>Level {user.level}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-gray-700">XP Progress</span>
                    <span className="text-orange-600">
                      {user.xp}/{user.xpToNext}
                    </span>
                  </div>
                  <Progress value={(user.xp / user.xpToNext) * 100} className="h-3" />
                  <p className="text-xs text-gray-600 text-center">
                    {user.xpToNext - user.xp} XP needed for next level
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border-green-200 shadow-lg bg-gradient-to-r from-green-50 to-emerald-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-green-700">
                  <BarChart3 className="h-5 w-5 text-green-600" />
                  <span>Your Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Tests Completed</span>
                    <span className="font-bold text-blue-600">{user.completedTests.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Books in Reading List</span>
                    <span className="font-bold text-green-600">{user.readingList.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Movies in Watchlist</span>
                    <span className="font-bold text-purple-600">{user.watchlist.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Current Streak</span>
                    <span className="font-bold text-orange-600">{user.streak} days</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-purple-200 shadow-lg bg-gradient-to-r from-purple-50 to-pink-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-purple-700">
                  <Clock className="h-5 w-5 text-purple-600" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  {user.recentActivity.length > 0 ? (
                    user.recentActivity.slice(0, 5).map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 rounded-lg border bg-white/50">
                        <div className="p-2 bg-white rounded-lg shadow-sm">
                          {activity.type === "test" && <Brain className="h-4 w-4 text-blue-600" />}
                          {activity.type === "game" && <Gamepad2 className="h-4 w-4 text-orange-600" />}
                          {activity.type === "mood" && <Heart className="h-4 w-4 text-pink-600" />}
                          {activity.type === "book" && <BookOpen className="h-4 w-4 text-green-600" />}
                          {activity.type === "achievement" && <Star className="h-4 w-4 text-yellow-600" />}
                          {activity.type === "level" && <Zap className="h-4 w-4 text-purple-600" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                          <p className="text-xs text-gray-600 font-medium">{activity.result}</p>
                          <p className="text-xs text-gray-500">{activity.date}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">No recent activity yet. Start exploring!</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Daily Tip */}
            <Card className="border-blue-200 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-blue-700">
                  <Coffee className="h-5 w-5 text-blue-600" />
                  <span>Daily Tip</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <p className="text-sm text-gray-700 italic">"{todaysTip.quote}"</p>
                  <p className="text-xs text-gray-500 font-medium">- {todaysTip.author}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {todaysTip.category}
                    </span>
                    <Link href="/discover">
                      <Button size="sm" variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
