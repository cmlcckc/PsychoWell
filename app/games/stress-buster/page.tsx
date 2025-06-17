"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Header } from "@/components/layout/header"
import { Target, AlertTriangle, CheckCircle, XCircle, Trophy, Timer, Zap } from "lucide-react"
import Link from "next/link"

export default function StressBusterGame() {
  const [currentScenario, setCurrentScenario] = useState(0)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [timeLeft, setTimeLeft] = useState(20)
  const [gameState, setGameState] = useState<"playing" | "correct" | "incorrect" | "finished">("playing")
  const [selectedSolution, setSelectedSolution] = useState<string | null>(null)
  const [stressLevel, setStressLevel] = useState(5)
  const [showFeedback, setShowFeedback] = useState(false)

  const scenarios = [
    {
      id: 1,
      title: "Work Deadline Pressure",
      situation:
        "You have 3 major projects due tomorrow and your boss just added another urgent task. You feel overwhelmed and your heart is racing.",
      stressLevel: 8,
      stressIndicators: ["Racing heart", "Sweaty palms", "Difficulty concentrating", "Feeling overwhelmed"],
      solutions: [
        {
          id: "a",
          text: "Panic and try to do everything at once",
          isCorrect: false,
          explanation: "This will increase stress and reduce efficiency.",
          stressChange: +2,
        },
        {
          id: "b",
          text: "Prioritize tasks and communicate with your boss about realistic timelines",
          isCorrect: true,
          explanation: "This is a healthy approach that addresses the root cause.",
          stressChange: -3,
        },
        {
          id: "c",
          text: "Call in sick to avoid the situation",
          isCorrect: false,
          explanation: "Avoidance doesn't solve the problem and may create more stress later.",
          stressChange: +1,
        },
        {
          id: "d",
          text: "Work all night without breaks",
          isCorrect: false,
          explanation: "This can lead to burnout and poor quality work.",
          stressChange: +2,
        },
      ],
      category: "Work Stress",
      difficulty: "Medium",
    },
    {
      id: 2,
      title: "Social Anxiety at Party",
      situation:
        "You're at a party where you don't know many people. Everyone seems to be having fun, but you feel anxious and want to leave.",
      stressLevel: 6,
      stressIndicators: ["Rapid breathing", "Muscle tension", "Negative self-talk", "Urge to escape"],
      solutions: [
        {
          id: "a",
          text: "Leave immediately without saying goodbye",
          isCorrect: false,
          explanation: "This reinforces avoidance behavior and doesn't help build social skills.",
          stressChange: +1,
        },
        {
          id: "b",
          text: "Use deep breathing and find one person to have a conversation with",
          isCorrect: true,
          explanation: "This combines coping strategies with gradual exposure.",
          stressChange: -2,
        },
        {
          id: "c",
          text: "Drink alcohol to feel more relaxed",
          isCorrect: false,
          explanation: "Using substances to cope can lead to dependency and doesn't address the underlying anxiety.",
          stressChange: 0,
        },
        {
          id: "d",
          text: "Stand in the corner and check your phone constantly",
          isCorrect: false,
          explanation: "This is avoidance behavior that maintains anxiety.",
          stressChange: +1,
        },
      ],
      category: "Social Anxiety",
      difficulty: "Easy",
    },
    {
      id: 3,
      title: "Financial Worries",
      situation:
        "You just received an unexpected large bill and you're not sure how you'll pay it. You keep thinking about worst-case scenarios.",
      stressLevel: 7,
      stressIndicators: ["Catastrophic thinking", "Sleep problems", "Stomach upset", "Irritability"],
      solutions: [
        {
          id: "a",
          text: "Ignore the bill and hope it goes away",
          isCorrect: false,
          explanation: "Avoidance will make the problem worse and increase stress.",
          stressChange: +3,
        },
        {
          id: "b",
          text: "Create a budget, explore payment options, and seek financial advice",
          isCorrect: true,
          explanation: "Taking action and seeking support are effective stress management strategies.",
          stressChange: -4,
        },
        {
          id: "c",
          text: "Worry constantly about all the things that could go wrong",
          isCorrect: false,
          explanation: "Rumination increases anxiety and doesn't solve the problem.",
          stressChange: +2,
        },
        {
          id: "d",
          text: "Borrow money from multiple sources without a plan",
          isCorrect: false,
          explanation: "This could create more financial stress in the long term.",
          stressChange: +1,
        },
      ],
      category: "Financial Stress",
      difficulty: "Medium",
    },
    {
      id: 4,
      title: "Relationship Conflict",
      situation:
        "You had a big argument with your partner and they're not speaking to you. You feel hurt and don't know how to fix things.",
      stressLevel: 6,
      stressIndicators: ["Emotional pain", "Rumination", "Loss of appetite", "Difficulty sleeping"],
      solutions: [
        {
          id: "a",
          text: "Give them the silent treatment back",
          isCorrect: false,
          explanation: "This escalates the conflict and doesn't resolve the underlying issues.",
          stressChange: +2,
        },
        {
          id: "b",
          text: "Take time to cool down, then approach them calmly to discuss the issue",
          isCorrect: true,
          explanation: "This shows emotional regulation and commitment to resolving the conflict.",
          stressChange: -3,
        },
        {
          id: "c",
          text: "Vent to all your friends about how wrong your partner is",
          isCorrect: false,
          explanation: "This can damage your partner's reputation and doesn't solve the problem.",
          stressChange: +1,
        },
        {
          id: "d",
          text: "Pretend nothing happened and act normal",
          isCorrect: false,
          explanation: "Avoiding the issue doesn't resolve it and may lead to resentment.",
          stressChange: +1,
        },
      ],
      category: "Relationship Stress",
      difficulty: "Hard",
    },
    {
      id: 5,
      title: "Health Anxiety",
      situation:
        "You found a small lump and immediately started googling symptoms. Now you're convinced you have a serious illness.",
      stressLevel: 9,
      stressIndicators: ["Panic attacks", "Obsessive thoughts", "Physical symptoms", "Avoidance of activities"],
      solutions: [
        {
          id: "a",
          text: "Continue researching online and assume the worst",
          isCorrect: false,
          explanation: "This feeds health anxiety and increases stress without providing reliable information.",
          stressChange: +3,
        },
        {
          id: "b",
          text: "Schedule an appointment with a healthcare professional",
          isCorrect: true,
          explanation: "Getting professional medical advice is the most appropriate response.",
          stressChange: -4,
        },
        {
          id: "c",
          text: "Ignore it completely and hope it goes away",
          isCorrect: false,
          explanation: "Ignoring health concerns can be dangerous and increase anxiety.",
          stressChange: +2,
        },
        {
          id: "d",
          text: "Ask friends and family for medical advice",
          isCorrect: false,
          explanation: "Non-professionals cannot provide reliable medical guidance.",
          stressChange: +1,
        },
      ],
      category: "Health Anxiety",
      difficulty: "Hard",
    },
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
    setLives(lives - 1)
    setGameState("incorrect")
    setStressLevel(Math.min(10, stressLevel + 1))
    if (lives <= 1) {
      setGameState("finished")
    }
  }

  const handleSolutionSelect = (solutionId: string) => {
    if (gameState !== "playing") return

    setSelectedSolution(solutionId)
    const solution = currentScenarioData.solutions.find((s) => s.id === solutionId)

    if (solution?.isCorrect) {
      const timeBonus = timeLeft * 5
      const stressReduction = Math.abs(solution.stressChange) * 20
      setScore(score + 100 + timeBonus + stressReduction)
      setGameState("correct")
      setStressLevel(Math.max(1, stressLevel + solution.stressChange))
    } else {
      setLives(lives - 1)
      setGameState("incorrect")
      setStressLevel(Math.min(10, stressLevel + (solution?.stressChange || 1)))
      if (lives <= 1) {
        setGameState("finished")
      }
    }
    setShowFeedback(true)
  }

  const handleNext = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1)
      setSelectedSolution(null)
      setGameState("playing")
      setShowFeedback(false)
      setTimeLeft(20)
    } else {
      setGameState("finished")
    }
  }

  const resetGame = () => {
    setCurrentScenario(0)
    setScore(0)
    setLives(3)
    setGameState("playing")
    setSelectedSolution(null)
    setStressLevel(5)
    setTimeLeft(20)
    setShowFeedback(false)
  }

  const getStressColor = () => {
    if (stressLevel <= 3) return "text-green-600"
    if (stressLevel <= 6) return "text-yellow-600"
    if (stressLevel <= 8) return "text-orange-600"
    return "text-red-600"
  }

  const getStressBgColor = () => {
    if (stressLevel <= 3) return "bg-green-100"
    if (stressLevel <= 6) return "bg-yellow-100"
    if (stressLevel <= 8) return "bg-orange-100"
    return "bg-red-100"
  }

  if (gameState === "finished") {
    const finalStressLevel = stressLevel
    const xpEarned = Math.floor(score / 10)

    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-orange-50 to-yellow-100 border-orange-200 shadow-xl">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-3xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Stress Management Complete!
              </CardTitle>
              <CardDescription>You've learned valuable stress-busting techniques</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">{score}</div>
                <div className="text-lg text-gray-600 mb-4">Total Score</div>
                <div className={`text-xl font-semibold ${getStressColor()} mb-2`}>
                  Final Stress Level: {finalStressLevel}/10
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">+{xpEarned}</div>
                  <div className="text-sm text-blue-800">XP Earned</div>
                </div>
                <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{scenarios.length}</div>
                  <div className="text-sm text-green-800">Scenarios Completed</div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Stress Management Tips Learned</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Prioritization and communication skills</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Deep breathing and gradual exposure</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Problem-solving and seeking support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Professional help when needed</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button onClick={resetGame} className="flex-1 bg-gradient-to-r from-orange-500 to-red-600">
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
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-red-100">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Game Stats */}
        <Card className="mb-6 bg-gradient-to-r from-orange-50 to-yellow-100 border-orange-200 shadow-lg">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-orange-600" />
                  <span className="font-medium text-orange-700">Stress Buster</span>
                </div>
                <Badge className="bg-orange-100 text-orange-800">Scenario {currentScenario + 1}/5</Badge>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Zap className="h-4 w-4 text-purple-600" />
                  <span className="font-medium text-purple-700">{score} pts</span>
                </div>
                <div className={`flex items-center space-x-2 px-2 py-1 rounded ${getStressBgColor()}`}>
                  <AlertTriangle className={`h-4 w-4 ${getStressColor()}`} />
                  <span className={`font-medium ${getStressColor()}`}>Stress: {stressLevel}/10</span>
                </div>
                <div className="flex space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className={`w-3 h-3 rounded-full ${i < lives ? "bg-red-500" : "bg-gray-300"}`} />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3">
              <Progress value={((currentScenario + 1) / scenarios.length) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Main Game Area */}
        <Card className="bg-gradient-to-br from-white to-orange-50 border-orange-200 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <Badge variant="outline" className="border-orange-300 text-orange-700">
                {currentScenarioData.category}
              </Badge>
              <div className="flex items-center space-x-2">
                <Timer className="h-4 w-4 text-red-600" />
                <Badge className={timeLeft <= 5 ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"}>
                  {timeLeft}s
                </Badge>
              </div>
            </div>
            <CardTitle className="text-2xl text-gray-800">{currentScenarioData.title}</CardTitle>
            <CardDescription className="text-base">{currentScenarioData.situation}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Stress Indicators */}
            <div className="p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border border-red-200">
              <h4 className="font-semibold text-red-800 mb-2 flex items-center">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Stress Indicators
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {currentScenarioData.stressIndicators.map((indicator, index) => (
                  <div key={index} className="text-sm text-red-700 flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                    {indicator}
                  </div>
                ))}
              </div>
            </div>

            {/* Solutions */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-gray-800">How would you handle this situation?</h3>
              <div className="space-y-3">
                {currentScenarioData.solutions.map((solution) => (
                  <button
                    key={solution.id}
                    onClick={() => handleSolutionSelect(solution.id)}
                    disabled={gameState !== "playing"}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
                      selectedSolution === solution.id
                        ? showFeedback
                          ? solution.isCorrect
                            ? "border-green-500 bg-green-50 text-green-800"
                            : "border-red-500 bg-red-50 text-red-800"
                          : "border-orange-500 bg-orange-50 text-orange-800"
                        : "border-gray-200 hover:border-orange-300 hover:bg-orange-50"
                    } ${gameState !== "playing" ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex-1">{solution.text}</span>
                      {showFeedback &&
                        selectedSolution === solution.id &&
                        (solution.isCorrect ? (
                          <CheckCircle className="h-5 w-5 text-green-600 ml-2" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-600 ml-2" />
                        ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback */}
            {showFeedback && selectedSolution && (
              <div
                className={`p-4 rounded-lg border ${
                  gameState === "correct" ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                }`}
              >
                <div className="flex items-center space-x-2 mb-2">
                  {gameState === "correct" ? (
                    <div className="text-green-600 font-semibold">✅ Great Choice!</div>
                  ) : (
                    <div className="text-red-600 font-semibold">❌ Not the best approach</div>
                  )}
                  {gameState === "correct" && (
                    <Badge className="bg-green-100 text-green-800">+{100 + timeLeft * 5} points</Badge>
                  )}
                </div>
                <p className={`text-sm ${gameState === "correct" ? "text-green-700" : "text-red-700"}`}>
                  {currentScenarioData.solutions.find((s) => s.id === selectedSolution)?.explanation}
                </p>
                <div className="mt-2 text-xs">
                  <span className={`font-medium ${getStressColor()}`}>Stress Level: {stressLevel}/10</span>
                </div>
              </div>
            )}

            {/* Next Button */}
            {showFeedback && gameState !== "finished" && (
              <div className="text-center">
                <Button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                >
                  {currentScenario < scenarios.length - 1 ? "Next Scenario" : "Finish Game"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
