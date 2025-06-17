"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Header } from "@/components/layout/header"
import { useUserStore } from "@/lib/store"
import { Brain, Zap, Target, Puzzle, Heart, Users, Clock, Star, Trophy, Gamepad2, Play } from "lucide-react"
import Link from "next/link"

export default function GamesPage() {
  const { user } = useUserStore()

  const games = [
    {
      id: "bias-detective",
      title: "Bias Detective",
      description: "Spot cognitive biases in real-world scenarios and improve your critical thinking",
      icon: Zap,
      difficulty: "Medium",
      duration: "10-15 min",
      xp: 100,
      category: "Cognitive",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-100",
      iconColor: "text-purple-600",
      players: "Single player",
      completed: user.completedTests.includes("bias-detective") ? 100 : 0,
    },
    {
      id: "memory-palace",
      title: "Memory Palace",
      description: "Build your memory palace and enhance recall with psychology facts",
      icon: Brain,
      difficulty: "Easy",
      duration: "5-10 min",
      xp: 75,
      category: "Memory",
      color: "from-green-500 to-blue-500",
      bgColor: "bg-gradient-to-br from-green-50 to-blue-100",
      iconColor: "text-green-600",
      players: "Single player",
      completed: user.completedTests.includes("memory-palace") ? 85 : 0,
    },
    {
      id: "emotion-matcher",
      title: "Emotion Matcher",
      description: "Recognize emotions from facial expressions and improve emotional intelligence",
      icon: Heart,
      difficulty: "Easy",
      duration: "3-5 min",
      xp: 50,
      category: "Emotional Intelligence",
      color: "from-red-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-red-50 to-pink-100",
      iconColor: "text-red-600",
      players: "Single player",
      completed: 0,
    },
    {
      id: "stress-buster",
      title: "Stress Buster",
      description: "Identify stress factors and learn effective coping strategies",
      icon: Target,
      difficulty: "Medium",
      duration: "8-12 min",
      xp: 90,
      category: "Stress Management",
      color: "from-orange-500 to-yellow-500",
      bgColor: "bg-gradient-to-br from-orange-50 to-yellow-100",
      iconColor: "text-orange-600",
      players: "Single player",
      completed: 0,
    },
    {
      id: "empathy-builder",
      title: "Empathy Builder",
      description: "Understand different perspectives and build empathy through scenarios",
      icon: Users,
      difficulty: "Medium",
      duration: "12-18 min",
      xp: 120,
      category: "Social",
      color: "from-blue-500 to-indigo-500",
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-100",
      iconColor: "text-blue-600",
      players: "Multiplayer",
      completed: 0,
    },
    {
      id: "mindfulness-quest",
      title: "Mindfulness Quest",
      description: "Practice mindfulness in daily life scenarios and reduce anxiety",
      icon: Clock,
      difficulty: "Easy",
      duration: "5-8 min",
      xp: 60,
      category: "Mindfulness",
      color: "from-teal-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-teal-50 to-cyan-100",
      iconColor: "text-teal-600",
      players: "Single player",
      completed: 0,
    },
    {
      id: "logic-puzzle",
      title: "Logic Puzzle",
      description: "Solve psychology-based logic problems and enhance reasoning skills",
      icon: Puzzle,
      difficulty: "Hard",
      duration: "15-25 min",
      xp: 150,
      category: "Problem Solving",
      color: "from-violet-500 to-purple-500",
      bgColor: "bg-gradient-to-br from-violet-50 to-purple-100",
      iconColor: "text-violet-600",
      players: "Single player",
      completed: 0,
    },
    {
      id: "daily-challenge",
      title: "Daily Challenge",
      description: "A new psychology challenge every day to keep your mind sharp",
      icon: Trophy,
      difficulty: "Variable",
      duration: "5-15 min",
      xp: 80,
      category: "Daily",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-gradient-to-br from-yellow-50 to-orange-100",
      iconColor: "text-yellow-600",
      players: "Single player",
      completed: 0,
    },
  ]

  const completedGames = games.filter((game) => game.completed > 0).length
  const totalXP = games.reduce((sum, game) => (game.completed > 0 ? sum + game.xp : sum), 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Psychology Games
          </h2>
          <p className="text-gray-600 text-lg">
            Enhance your psychology knowledge, develop skills, and earn XP through fun interactive games!
          </p>
        </div>

        {/* Stats Overview */}
        <Card className="mb-8 border-indigo-200 shadow-lg bg-gradient-to-r from-indigo-50 to-purple-50">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">{games.length}</div>
                <div className="text-sm text-blue-700 font-medium">Total Games</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">{completedGames}</div>
                <div className="text-sm text-green-700 font-medium">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">{totalXP}</div>
                <div className="text-sm text-purple-700 font-medium">Total XP</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-1">{user.streak}</div>
                <div className="text-sm text-orange-700 font-medium">Day Streak</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Overall Progress</span>
                <span>
                  {completedGames}/{games.length} games
                </span>
              </div>
              <Progress value={(completedGames / games.length) * 100} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Games Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <Card
              key={game.id}
              className={`${game.bgColor} border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer`}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${game.color} shadow-md`}>
                    <game.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {game.difficulty}
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800 text-xs">+{game.xp} XP</Badge>
                  </div>
                </div>
                <CardTitle className="text-lg font-semibold group-hover:text-purple-700 transition-colors">
                  {game.title}
                </CardTitle>
                <CardDescription className="text-sm">{game.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Game Info */}
                  <div className="grid grid-cols-2 gap-4 text-xs text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{game.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>{game.players}</span>
                    </div>
                  </div>

                  {/* Progress */}
                  {game.completed > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Progress</span>
                        <span>{game.completed}%</span>
                      </div>
                      <Progress value={game.completed} className="h-2" />
                    </div>
                  )}

                  {/* Category */}
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {game.category}
                    </Badge>
                    {game.completed === 100 && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                  </div>

                  {/* Action Button */}
                  <Link href={`/games/${game.id}`}>
                    <Button
                      className={`w-full bg-gradient-to-r ${game.color} hover:opacity-90 text-white font-medium`}
                      size="sm"
                    >
                      <Play className="h-3 w-3 mr-1" />
                      {game.completed > 0 ? "Continue" : "Start Game"}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Coming Soon Section */}
        <Card className="mt-8 border-indigo-200 shadow-lg bg-gradient-to-r from-indigo-50 to-purple-50">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-indigo-700">
              <Gamepad2 className="h-5 w-5 text-indigo-600" />
              <span>Coming Soon</span>
            </CardTitle>
            <CardDescription className="text-indigo-600">New games in development</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 border-2 border-dashed border-indigo-300 rounded-lg text-center bg-white/50">
                <h4 className="font-medium text-indigo-700 mb-2">Couples Therapy Simulator</h4>
                <p className="text-sm text-indigo-600 mb-3">Understanding relationship dynamics game</p>
                <Badge variant="outline" className="border-indigo-300 text-indigo-600">
                  In Development
                </Badge>
              </div>

              <div className="p-4 border-2 border-dashed border-purple-300 rounded-lg text-center bg-white/50">
                <h4 className="font-medium text-purple-700 mb-2">Trauma Recovery Journey</h4>
                <p className="text-sm text-purple-600 mb-3">Safe trauma processing simulation</p>
                <Badge variant="outline" className="border-purple-300 text-purple-600">
                  Planning
                </Badge>
              </div>

              <div className="p-4 border-2 border-dashed border-pink-300 rounded-lg text-center bg-white/50">
                <h4 className="font-medium text-pink-700 mb-2">Group Therapy Experience</h4>
                <p className="text-sm text-pink-600 mb-3">Multiplayer group dynamics</p>
                <Badge variant="outline" className="border-pink-300 text-pink-600">
                  Research
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
