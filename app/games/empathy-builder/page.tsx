"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Header } from "@/components/layout/header"
import { Users, Heart, Star, Trophy, Timer, Eye, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function EmpathyBuilderGame() {
  const [currentScenario, setCurrentScenario] = useState(0)
  const [score, setScore] = useState(0)
  const [empathyLevel, setEmpathyLevel] = useState(5)
  const [timeLeft, setTimeLeft] = useState(25)
  const [gameState, setGameState] = useState<"playing" | "feedback" | "finished">("playing")
  const [selectedPerspective, setSelectedPerspective] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const scenarios = [
    {
      id: 1,
      title: "The Struggling Student",
      situation: "Maria is a college student who has been missing classes and her grades are dropping. Her professor is frustrated and considering failing her.",
      character: "👩‍🎓",
      perspectives: [
        {
          id: "student",
          name: "Maria (Student)",
          viewpoint: "I'm working two jobs to pay for school and support my family. I barely have time to sleep, let alone study. I want to succeed but I'm overwhelmed.",
          emotions: ["Overwhelmed", "Exhausted", "Determined", "Worried"],
          isMainPerspective: true,
          empathyPoints: 3
        },
        {
          id: "professor",
          name: "Professor Johnson",
          viewpoint: "I have 200 students and can't make exceptions for everyone. Maria seems disengaged and I'm worried she's not taking her education seriously.",
          emotions: ["Frustrated", "Concerned", "Professional duty", "Disappointed"],
          isMainPerspective: false,
          empathyPoints: 2
        },
        {
          id: "classmate",
          name: "Sarah (Classmate)",
          viewpoint: "I see Maria rushing in late looking exhausted. I want to help but don't know how to approach her without seeming intrusive.",
          emotions: ["Concerned", "Hesitant", "Caring", "Uncertain"],
          isMainPerspective: false,
          empathyPoints: 2
        },
        {
          id: "family",
          name: "Maria's Mother",
          viewpoint: "I feel guilty that my daughter has to work so hard. I wish I could help more financially, but I'm also struggling.",
          emotions: ["Guilty", "Proud", "Worried", "Helpless"],
          isMainPerspective: false,
          empathyPoints: 3
        }
      ],
      category: "Educational Challenges",
      difficulty: "Medium"
    },
    {
      id: 2,
      title: "The Workplace Conflict",
      situation: "Tom, a new employee, made a mistake that cost the company money. His manager, Lisa, is under pressure from upper management to address the situation.",
      character: "👨‍💼",
      perspectives: [
        {
          id: "employee",
          name: "Tom (New Employee)",
          viewpoint: "I'm still learning and made an honest mistake. I'm terrified I'll lose my job and disappoint my family who are counting on this income.",
          emotions: ["Anxious", "Regretful", "Scared", "Determined to improve"],
          isMainPerspective: true,
          empathyPoints: 3
        },
        {
          id: "manager",
          name: "Lisa (Manager)",
          viewpoint: "I need to address this mistake but I also remember being new once. I'm getting pressure from above but want to be fair to Tom.",
          emotions: ["Pressured", "Conflicted", "Responsible", "Understanding"],
          isMainPerspective: false,
          empathyPoints: 3
        },
        {
          id: "coworker",
          name: "Mike (Coworker)",
          viewpoint: "I've been here 5 years and never made such a costly mistake. But I also remember how stressful it was being new.",
          emotions: ["Judgmental", "Sympathetic", "Protective of company", "Remembering own struggles"],
          isMainPerspective: false,
          empathyPoints: 2
        },
        {
          id: "client",
          name: "Affected Client",
          viewpoint: "This mistake impacted my business. I'm frustrated but I understand that people make mistakes. I want assurance it won't happen again.",
          emotions: ["Frustrated", "Understanding", "Concerned", "Hopeful"],
          isMainPerspective: false,
          empathyPoints: 2
        }
      ],
      category: "Workplace Dynamics",
      difficulty: "Hard"
    },
    {
      id: 3,
      title: "The Family Disagreement",
      situation: "Teenage Alex wants to pursue art instead of the pre-med track their parents have planned. The family is having heated discussions about Alex's future.",
      character: "🎨",
      perspectives: [
        {
          id: "teenager",
          name: "Alex (Teenager)",
          viewpoint: "Art is my passion and I'm good at it. I feel like my parents don't understand me and are trying to control my life.",
          emotions: ["Passionate", "Frustrated", "Misunderstood", "Rebellious"],
          isMainPerspective: true,
          empathyPoints: 3
        },
        {
          id: "parents",
          name: "Alex's Parents",
          viewpoint: "We want Alex to have financial security. We've seen too many artists struggle. We're scared they'll regret this decision later.",
          emotions: ["Worried", "Protective", "Practical", "Loving but firm"],
          isMainPerspective: false,
          empathyPoints: 3
        },
        {
          id: "sibling",
          name: "Jordan (Sibling)",
          viewpoint: "I'm caught in the middle. I support Alex's dreams but I also see how worried our parents are. I wish everyone could find a compromise.",
          emotions: ["Torn", "Supportive", "Peacemaker", "Stressed"],
          isMainPerspective: false,
          empathyPoints: 2
        },
        {
          id: "teacher",
          name: "Art Teacher",
          viewpoint: "Alex has real talent, but I also understand the parents' concerns. I've seen both success stories and struggles in the art world.",
          emotions: ["Encouraging", "Realistic", "Supportive", "Experienced"],
          isMainPerspective: false,
          empathyPoints: 2
        }
      ],
      category: "Family Dynamics",
      difficulty: "Medium"
    }
  ]

  const currentScenarioData = scenarios[currentScenario]

  useEffect(() => {
    if (gameState === "playing" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && gameState === "playing") {
      handleTimeUp()
    }
  }, [timeLeft, gameState])

  const handleTimeUp = () => {
    setGameState("feedback")
    setShowFeedback(true)
  }

  const handlePerspectiveSelect = (perspectiveId: string) => {
    if (gameState !== "playing") return

    setSelectedPerspective(perspectiveId)
    const perspective = currentScenarioData.perspectives.find(p => p.id === perspectiveId)
    
    if (perspective) {
      const timeBonus = timeLeft * 2
      const empathyBonus = perspective.empathyPoints * 30
      const newScore = score + 50 + timeBonus + empathyBonus
      setScore(newScore)
      setEmpathyLevel(Math.min(10, empathyLevel + perspective.empathyPoints))
      setGameState("feedback")
      setShowFeedback(true)
    }
  }

  const handleNext = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1)
      setSelectedPerspective(null)
      setGameState("playing")
      setShowFeedback(false)
      setTimeLeft(25)
    } else {
      setGameState("finished")
    }
  }

  const resetGame = () => {
    setCurrentScenario(0)
    setScore(0)
    setEmpathyLevel(5)
    setGameState("playing")
    setSelectedPerspective(null)
    setTimeLeft(25)
    setShowFeedback(false)
  }

  const getEmpathyColor = () => {
    if (empathyLevel <= 3) return "text-red-600"
    if (empathyLevel <= 6) return "text-yellow-600"
    if (empathyLevel <= 8) return "text-blue-600"
    return "text-green-600"
  }

  const getEmpathyBgColor = () => {
    if (empathyLevel <= 3) return "bg-red-100"
    if (empathyLevel <= 6) return "bg-yellow-100"
    if (empathyLevel <= 8) return "bg-blue-100"
    return "bg-green-100"
  }

  if (gameState === "finished") {
    const xpEarned = Math.floor(score / 10)

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200 shadow-xl">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-3xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Empathy Journey Complete!
              </CardTitle>
              <CardDescription>You've developed deeper understanding of different perspectives</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{score}</div>
                <div className="text-lg text-gray-600 mb-4">Total Score</div>
                <div className={`text-xl font-semibold ${getEmpathyColor()} mb-2`}>
                  Empathy Level: {empathyLevel}/10
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">+{xpEarned}</div>
                  <div className="text-sm text-purple-800">XP Earned</div>
                </div>
                <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{scenarios.length}</div>
                  <div className="text-sm text-green-800">Perspectives Explored</div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Empathy Skills Developed</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Eye className="h-5 w-5 text-blue-600" />
                    <span className="text-sm">Perspective-taking abilities</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="h-5 w-5 text-red-600" />
                    <span className="text-sm">Emotional understanding</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MessageCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Communication awareness</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-purple-600" />
                    <span className="text-sm">Social connection skills</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button onClick={resetGame} className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600">
                  Practice Again
                </Button>
                <Link href="/games" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Back to Games
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Game Stats */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-100 border-blue-200 shadow-lg">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-blue-700">Empathy Builder</span>
                </div>
                <Badge className="bg-blue-100 text-blue-800">Scenario {currentScenario + 1}/3</Badge>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-purple-600" />
                  <span className="font-medium text-purple-700">{score} pts</span>
                </div>
                <div className={`flex items-center space-x-2 px-2 py-1 rounded ${getEmpathyBgColor()}`}>
                  <Heart className={`h-4 w-4 ${getEmpathyColor()}`} />
                  <span className={`font-medium ${getEmpathyColor()}`}>Empathy: {empathyLevel}/10</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Timer className="h-4 w-4 text-orange-600" />
                  <Badge className={timeLeft <= 5 ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"}>
                    {timeLeft}s
                  </Badge>
                </div>
              </div>
            </div>
            <div className="mt-3">
              <Progress value={((currentScenario + 1) / scenarios.length) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Main Game Area */}
        <Card className="bg-gradient-to-br from-white to-blue-50 border-blue-200 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <Badge variant="outline" className="border-blue-300 text-blue-700">
                {currentScenarioData.category}
              </Badge>
              <div className="text-4xl">{currentScenarioData.character}</div>
            </div>
            <CardTitle className="text-2xl text-gray-800">{currentScenarioData.title}</CardTitle>
            <CardDescription className="text-base">{currentScenarioData.situation}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Instruction */}
            <div className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border border-indigo-200">
              <h4 className="font-semibold text-indigo-800 mb-2 flex items-center">
                <Eye className="h-4 w-4 mr-2" />
                Choose a perspective to explore
              </h4>
              <p className="text-sm text-indigo-700">
                Try to understand the situation from different viewpoints. Each perspective offers unique insights and emotions.
              </p>
            </div>

            {/* Perspectives */}
            <div className="grid md:grid-cols-2 gap-4">
              {currentScenarioData.perspectives.map((perspective) => (
                <button
                  key={perspective.id}
                  onClick={() => handlePerspectiveSelect(perspective.id)}
                  disabled={gameState !== "playing"}
                  className={`p-4 text-left rounded-lg border-2 transition-all duration-300 ${
                    selectedPerspective === perspective.id
                      ? "border-blue-500 bg-blue-50 text-blue-800"
                      : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                  } ${gameState !== "playing" ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-lg">{perspective.name}</h4>
                      {perspective.isMainPerspective && (
                        <Badge className="bg-purple-100 text-purple-800 text-xs">Main Character</Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-700">{perspective.viewpoint}</p>
                    <div className="flex flex-wrap gap-1">
                      {perspective.emotions.map((emotion, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {emotion}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Empathy Points: +{perspective.empathyPoints}</span>
                      {selectedPerspective === perspective.id && (
                        <div className="text-blue-600">✓ Selected</div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Feedback */}
            {showFeedback && selectedPerspective && (
              <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="text-green-600 font-semibold">🎯 Great Perspective Choice!</div>
                  <Badge className="bg-green-100 text-green-800">
                    +{50 + timeLeft * 2 + (currentScenarioData.perspectives.find(p => p.id === selectedPerspective)?.empathyPoints || 0) * 30} points
                  </Badge>
                </div>
                <p className="text-sm text-green-700 mb-3">
                  You've gained deeper understanding by exploring {currentScenarioData.perspectives.find(p => p.id === selectedPerspective)?.name}'s perspective.
                </p>
                <div className="text-xs text-green\
