"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  User,
  Brain,
  BookOpen,
  Film,
  Settings,
  Award,
  TrendingUp,
  Target,
  Lightbulb,
  Heart,
  Star,
  Zap,
  Flower,
  Users,
} from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "Alex Johnson",
    age: "28",
    gender: "prefer-not-to-say",
    interests: "Cognitive Psychology, Mindfulness, Personal Development",
    psychologyLevel: "intermediate",
    relationshipStatus: "in-relationship", // New field
    partnerSupport: true, // New field
  })

  const testResults = [
    { name: "Stress Level", score: 65, category: "Moderate", color: "bg-yellow-500" },
    { name: "Anxiety", score: 45, category: "Low", color: "bg-green-500" },
    { name: "Happiness", score: 78, category: "High", color: "bg-blue-500" },
    { name: "Sleep Quality", score: 60, category: "Fair", color: "bg-orange-500" },
    { name: "Emotional Intelligence", score: 82, category: "High", color: "bg-purple-500" },
  ]

  const achievements = [
    {
      name: "First Test Completed",
      icon: Brain,
      earned: true,
      description: "Complete your first psychological assessment",
    },
    { name: "Week Streak", icon: TrendingUp, earned: true, description: "Use the app for 7 consecutive days" },
    { name: "Book Lover", icon: BookOpen, earned: false, description: "Rate 10 books in recommendations" },
    { name: "Movie Buff", icon: Film, earned: true, description: "Watch and rate 5 recommended movies" },
    { name: "Psychology Explorer", icon: Award, earned: false, description: "Complete all learning modules" },
    { name: "Bias Detective", icon: Target, earned: true, description: "Score 80% or higher in Bias Detective game" },
    { name: "Memory Master", icon: Lightbulb, earned: false, description: "Achieve perfect score in Memory Palace" },
    { name: "Mindful Warrior", icon: Heart, earned: true, description: "Complete 30 daily challenges" },
    { name: "Level 10 Achiever", icon: Star, earned: false, description: "Reach level 10 in the gamification system" },
    { name: "Streak Champion", icon: Zap, earned: false, description: "Maintain a 30-day activity streak" },
  ]

  // Show cycle tracking for users who menstruate or have partners who menstruate
  const showCycleTracking =
    profile.gender === "female" || (profile.relationshipStatus === "in-relationship" && profile.partnerSupport)

  const showPartnerSupport =
    profile.relationshipStatus === "in-relationship" && profile.gender !== "female" && profile.partnerSupport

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
              <Link href="/profile" className="text-blue-600 font-medium">
                Profile
              </Link>
              <Link href="/tests" className="text-gray-600 hover:text-blue-600 transition-colors">
                Tests
              </Link>
              <Link href="/learn" className="text-gray-600 hover:text-blue-600 transition-colors">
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
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>Profile Information</span>
                  </CardTitle>
                  <CardDescription>Manage your personal information and preferences</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
                  <Settings className="h-4 w-4 mr-2" />
                  {isEditing ? "Save" : "Edit"}
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      disabled={!isEditing}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      value={profile.age}
                      disabled={!isEditing}
                      onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="gender">Gender (Optional)</Label>
                  <Select value={profile.gender} disabled={!isEditing}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="non-binary">Non-binary</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="relationship-status">Relationship Status (Optional)</Label>
                  <Select value={profile.relationshipStatus} disabled={!isEditing}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="in-relationship">In a relationship</SelectItem>
                      <SelectItem value="married">Married</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="psychology-level">Psychology Interest Level</Label>
                  <Select value={profile.psychologyLevel} disabled={!isEditing}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="interests">Interests</Label>
                  <Textarea
                    id="interests"
                    value={profile.interests}
                    disabled={!isEditing}
                    onChange={(e) => setProfile({ ...profile, interests: e.target.value })}
                    placeholder="What aspects of psychology interest you most?"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Test Results */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5" />
                  <span>Latest Test Results</span>
                </CardTitle>
                <CardDescription>Your most recent psychological assessments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {testResults.map((test, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{test.name}</span>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">{test.category}</Badge>
                          <span className="text-sm font-medium">{test.score}/100</span>
                        </div>
                      </div>
                      <Progress value={test.score} className="h-2" />
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Link href="/tests">
                    <Button variant="outline" className="w-full">
                      Take More Tests
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5" />
                  <span>Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`flex items-start space-x-3 p-3 rounded-lg ${
                        achievement.earned ? "bg-green-50 border border-green-200" : "bg-gray-50"
                      }`}
                    >
                      <achievement.icon
                        className={`h-5 w-5 mt-1 ${achievement.earned ? "text-green-600" : "text-gray-400"}`}
                      />
                      <div className="flex-1">
                        <span
                          className={`text-sm font-medium ${achievement.earned ? "text-green-800" : "text-gray-600"}`}
                        >
                          {achievement.name}
                        </span>
                        <p className={`text-xs mt-1 ${achievement.earned ? "text-green-700" : "text-gray-500"}`}>
                          {achievement.description}
                        </p>
                      </div>
                      {achievement.earned && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                          Earned
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cycle Tracking - for users who menstruate */}
            {showCycleTracking && profile.gender === "female" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Flower className="h-5 w-5 text-pink-600" />
                    <span>Regl Döngüsü</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Döngü Günü</span>
                      <span className="font-medium">15/28</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Mevcut Faz</span>
                      <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                        Ovülasyon
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Sonraki Döngü</span>
                      <span className="font-medium">13 gün</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Ruh Hali Ortalaması</span>
                      <div className="flex items-center space-x-1">
                        <span className="font-medium">4.2/5</span>
                        <span className="text-lg">😊</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Link href="/profile/cycle-tracker">
                      <Button variant="outline" className="w-full">
                        Detaylı Takip
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Partner Support - for users in relationships */}
            {showPartnerSupport && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-purple-600" />
                    <span>Partner Desteği</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Partnerinin Döngü Günü</span>
                      <span className="font-medium">15/28</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Mevcut Faz</span>
                      <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                        Ovülasyon
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Bugünün Önerisi</span>
                      <span className="font-medium text-green-600">Destekleyici ol</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Ruh Hali</span>
                      <div className="flex items-center space-x-1">
                        <span className="font-medium">4.2/5</span>
                        <span className="text-lg">😊</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Link href="/profile/partner-support">
                      <Button variant="outline" className="w-full">
                        Destek Rehberi
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Your Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Tests Completed</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Learning Modules</span>
                    <span className="font-medium">8/15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Books Rated</span>
                    <span className="font-medium">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Movies Rated</span>
                    <span className="font-medium">15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Days Active</span>
                    <span className="font-medium">45</span>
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
