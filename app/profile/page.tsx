"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Brain,
  User,
  Settings,
  TrendingUp,
  Heart,
  Calendar,
  Users,
  Award,
  Star,
  Target,
  BookOpen,
  Gamepad2,
  BarChart3,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  // Sample user data
  const userData = {
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    joinDate: "January 2024",
    level: 7,
    xp: 2450,
    xpToNext: 3000,
    streak: 12,
    totalTests: 15,
    completedTests: 8,
    booksRead: 3,
    moviesWatched: 5,
    gamesPlayed: 12,
    averageMood: 3.8,
  }

  const achievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Completed your first psychological test",
      icon: Target,
      earned: true,
      date: "Jan 15, 2024",
    },
    {
      id: 2,
      title: "Consistent Learner",
      description: "Maintained a 7-day learning streak",
      icon: Star,
      earned: true,
      date: "Jan 22, 2024",
    },
    {
      id: 3,
      title: "Bias Hunter",
      description: "Scored 90%+ in Bias Detective game",
      icon: Brain,
      earned: true,
      date: "Jan 28, 2024",
    },
    {
      id: 4,
      title: "Mood Master",
      description: "Tracked mood for 30 consecutive days",
      icon: Heart,
      earned: false,
      date: null,
    },
    {
      id: 5,
      title: "Knowledge Seeker",
      description: "Read 10 recommended psychology books",
      icon: BookOpen,
      earned: false,
      date: null,
    },
    {
      id: 6,
      title: "Game Champion",
      description: "Completed all psychology games",
      icon: Gamepad2,
      earned: false,
      date: null,
    },
  ]

  const recentActivity = [
    {
      type: "test",
      title: "Completed Stress Level Assessment",
      date: "2 hours ago",
      result: "Low stress level",
    },
    {
      type: "game",
      title: "Played Memory Palace",
      date: "1 day ago",
      result: "Score: 850 points",
    },
    {
      type: "mood",
      title: "Logged daily mood",
      date: "1 day ago",
      result: "Feeling good (4/5)",
    },
    {
      type: "book",
      title: "Added 'Thinking, Fast and Slow' to reading list",
      date: "2 days ago",
      result: "Psychology book",
    },
  ]

  const profileSections = [
    {
      title: "Mood Tracker",
      description: "Track your daily emotions and identify patterns",
      icon: TrendingUp,
      href: "/profile/mood-tracker",
      color: "bg-pink-500",
    },
    {
      title: "Cycle Tracker",
      description: "Monitor menstrual cycle and mood correlations",
      icon: Calendar,
      href: "/profile/cycle-tracker",
      color: "bg-purple-500",
    },
    {
      title: "Partner Support",
      description: "Help your partner understand and support you",
      icon: Users,
      href: "/profile/partner-support",
      color: "bg-blue-500",
    },
    {
      title: "Settings",
      description: "Manage your account and privacy preferences",
      icon: Settings,
      href: "/profile/settings",
      color: "bg-gray-500",
    },
  ]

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
            Your Profile
          </h2>
          <p className="text-gray-600 text-lg">Manage your psychology journey and personal insights.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Profile Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* User Info Card */}
            <Card className="border-blue-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <CardTitle className="flex items-center space-x-2 text-blue-700">
                  <User className="h-5 w-5 text-blue-600" />
                  <span>Profile Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{userData.name}</h3>
                      <p className="text-gray-600">{userData.email}</p>
                      <p className="text-sm text-gray-500">Member since {userData.joinDate}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <div className="text-3xl font-bold text-blue-600">Level {userData.level}</div>
                      <div className="text-sm text-gray-600">Current Level</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-green-600">{userData.streak} days</div>
                      <div className="text-sm text-gray-600">Current Streak</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress to Level {userData.level + 1}</span>
                      <span>
                        {userData.xp}/{userData.xpToNext} XP
                      </span>
                    </div>
                    <Progress value={(userData.xp / userData.xpToNext) * 100} className="h-3" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Statistics */}
            <Card className="border-green-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
                <CardTitle className="flex items-center space-x-2 text-green-700">
                  <BarChart3 className="h-5 w-5 text-green-600" />
                  <span>Your Statistics</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{userData.completedTests}</div>
                    <div className="text-sm text-gray-600">Tests Completed</div>
                    <div className="text-xs text-gray-500">of {userData.totalTests} available</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-1">{userData.booksRead}</div>
                    <div className="text-sm text-gray-600">Books Read</div>
                    <div className="text-xs text-gray-500">from recommendations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-1">{userData.moviesWatched}</div>
                    <div className="text-sm text-gray-600">Movies Watched</div>
                    <div className="text-xs text-gray-500">from recommendations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-1">{userData.gamesPlayed}</div>
                    <div className="text-sm text-gray-600">Games Played</div>
                    <div className="text-xs text-gray-500">psychology games</div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-pink-50 rounded-lg border border-pink-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Heart className="h-5 w-5 text-pink-600" />
                      <span className="font-medium text-pink-800">Average Mood</span>
                    </div>
                    <div className="text-3xl font-bold text-pink-600">{userData.averageMood}/5</div>
                  </div>
                  <p className="text-sm text-pink-700 mt-1">Based on your daily mood tracking</p>
                </div>
              </CardContent>
            </Card>

            {/* Profile Sections */}
            <Card className="border-purple-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                <CardTitle className="text-purple-700">Profile Sections</CardTitle>
                <CardDescription className="text-purple-600">Access different areas of your profile</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {profileSections.map((section, index) => (
                    <Link key={index} href={section.href}>
                      <div className="flex items-center space-x-4 p-4 rounded-lg border-2 border-gray-200 hover:border-purple-300 hover:bg-gray-50 transition-all cursor-pointer">
                        <div className={`p-3 rounded-lg ${section.color}`}>
                          <section.icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{section.title}</h3>
                          <p className="text-sm text-gray-600">{section.description}</p>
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
            {/* Achievements */}
            <Card className="border-yellow-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50">
                <CardTitle className="flex items-center space-x-2 text-orange-700">
                  <Award className="h-5 w-5 text-yellow-500" />
                  <span>Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`flex items-start space-x-3 p-3 rounded-lg ${
                        achievement.earned ? "bg-yellow-50 border border-yellow-200" : "bg-gray-50"
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${achievement.earned ? "bg-yellow-100" : "bg-gray-200"}`}>
                        <achievement.icon
                          className={`h-4 w-4 ${achievement.earned ? "text-yellow-600" : "text-gray-400"}`}
                        />
                      </div>
                      <div className="flex-1">
                        <h4
                          className={`font-medium text-sm ${achievement.earned ? "text-yellow-800" : "text-gray-600"}`}
                        >
                          {achievement.title}
                        </h4>
                        <p className={`text-xs ${achievement.earned ? "text-yellow-700" : "text-gray-500"}`}>
                          {achievement.description}
                        </p>
                        {achievement.earned && achievement.date && (
                          <p className="text-xs text-yellow-600 mt-1">Earned: {achievement.date}</p>
                        )}
                      </div>
                      {achievement.earned && <Badge className="bg-yellow-100 text-yellow-800">Earned</Badge>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-indigo-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50">
                <CardTitle className="text-indigo-700">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        {activity.type === "test" && <Brain className="h-4 w-4 text-blue-600" />}
                        {activity.type === "game" && <Gamepad2 className="h-4 w-4 text-orange-600" />}
                        {activity.type === "mood" && <Heart className="h-4 w-4 text-pink-600" />}
                        {activity.type === "book" && <BookOpen className="h-4 w-4 text-green-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                        <p className="text-xs text-gray-600">{activity.result}</p>
                        <p className="text-xs text-gray-500">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-green-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
                <CardTitle className="text-green-700">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <Link href="/tests">
                    <Button variant="outline" size="sm" className="w-full justify-start text-blue-600 hover:bg-blue-50">
                      <Brain className="h-4 w-4 mr-2" />
                      Take a Test
                    </Button>
                  </Link>
                  <Link href="/games">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-orange-600 hover:bg-orange-50"
                    >
                      <Gamepad2 className="h-4 w-4 mr-2" />
                      Play Games
                    </Button>
                  </Link>
                  <Link href="/recommendations">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-green-600 hover:bg-green-50"
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      Get Recommendations
                    </Button>
                  </Link>
                  <Link href="/analytics">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-purple-600 hover:bg-purple-50"
                    >
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
