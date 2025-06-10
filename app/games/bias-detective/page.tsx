"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, ArrowLeft, CheckCircle, XCircle, Star, Zap, Target, Award } from "lucide-react"
import Link from "next/link"

export default function BiasDetectiveGame() {
  const [currentScenario, setCurrentScenario] = useState(0)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [gameState, setGameState] = useState<"playing" | "correct" | "incorrect" | "finished">("playing")
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [streak, setStreak] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [showExplanation, setShowExplanation] = useState(false)

  const scenarios = [
    {
      id: 1,
      title: "The Job Interview",
      scenario:
        "Sarah interviews two candidates. The first candidate, Mike, went to the same university as Sarah and shares her love for hiking. The second candidate, Lisa, has better qualifications but went to a different school. Sarah feels more comfortable with Mike and rates him higher.",
      question: "Which cognitive bias is Sarah most likely experiencing?",
      options: [
        { id: "a", text: "Confirmation Bias", isCorrect: false },
        { id: "b", text: "Similarity Bias", isCorrect: true },
        { id: "c", text: "Anchoring Bias", isCorrect: false },
        { id: "d", text: "Availability Heuristic", isCorrect: false },
      ],
      explanation:
        "Similarity bias occurs when we favor people who are similar to us in background, interests, or experiences. Sarah is unconsciously preferring Mike because of their shared university and hiking interest, despite Lisa having better qualifications.",
      difficulty: "Easy",
      points: 100,
    },
    {
      id: 2,
      title: "The Investment Decision",
      scenario:
        "Tom reads a news article about a tech company's stock rising 20% in one day. He immediately decides to invest his savings in tech stocks, believing they're all performing well, without researching other companies or market trends.",
      question: "What bias is influencing Tom's decision?",
      options: [
        { id: "a", text: "Availability Heuristic", isCorrect: true },
        { id: "b", text: "Loss Aversion", isCorrect: false },
        { id: "c", text: "Overconfidence Bias", isCorrect: false },
        { id: "d", text: "Sunk Cost Fallacy", isCorrect: false },
      ],
      explanation:
        "The availability heuristic causes us to overestimate the likelihood of events based on how easily we can recall examples. Tom's decision is heavily influenced by the recent, memorable news about one tech stock's success.",
      difficulty: "Medium",
      points: 150,
    },
    {
      id: 3,
      title: "The Restaurant Review",
      scenario:
        "Emma spent $200 on a fancy dinner that turned out to be disappointing. Instead of leaving, she orders dessert and coffee, thinking 'I've already spent so much, I might as well make the most of it,' even though she's not enjoying the experience.",
      question: "Which bias is Emma demonstrating?",
      options: [
        { id: "a", text: "Loss Aversion", isCorrect: false },
        { id: "b", text: "Sunk Cost Fallacy", isCorrect: true },
        { id: "c", text: "Status Quo Bias", isCorrect: false },
        { id: "d", text: "Endowment Effect", isCorrect: false },
      ],
      explanation:
        "The sunk cost fallacy occurs when we continue investing in something because of previously invested resources (time, money, effort), even when it's no longer beneficial. Emma continues spending because she's already invested $200.",
      difficulty: "Medium",
      points: 150,
    },
    {
      id: 4,
      title: "The Medical Diagnosis",
      scenario:
        "Dr. Martinez sees a patient with chest pain. The first thing that comes to mind is heart attack because he just attended a cardiology conference. He focuses on cardiac tests and initially overlooks other potential causes like acid reflux or muscle strain.",
      question: "What cognitive bias might be affecting Dr. Martinez?",
      options: [
        { id: "a", text: "Anchoring Bias", isCorrect: true },
        { id: "b", text: "Hindsight Bias", isCorrect: false },
        { id: "c", text: "Confirmation Bias", isCorrect: false },
        { id: "d", text: "Representativeness Heuristic", isCorrect: false },
      ],
      explanation:
        "Anchoring bias occurs when we rely too heavily on the first piece of information encountered. Dr. Martinez is anchored to the heart attack diagnosis due to the recent cardiology conference, affecting his diagnostic process.",
      difficulty: "Hard",
      points: 200,
    },
    {
      id: 5,
      title: "The Social Media Echo",
      scenario:
        "Alex only follows news sources and social media accounts that align with his political views. When he sees a post that contradicts his beliefs, he quickly scrolls past it or looks for reasons why it might be wrong, while sharing posts that support his existing opinions.",
      question: "Which bias is Alex exhibiting?",
      options: [
        { id: "a", text: "Confirmation Bias", isCorrect: true },
        { id: "b", text: "Bandwagon Effect", isCorrect: false },
        { id: "c", text: "Halo Effect", isCorrect: false },
        { id: "d", text: "Recency Bias", isCorrect: false },
      ],
      explanation:
        "Confirmation bias is the tendency to search for, interpret, and recall information that confirms our pre-existing beliefs while giving disproportionately less consideration to alternative possibilities.",
      difficulty: "Easy",
      points: 100,
    },
  ]

  // Timer effect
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
    setStreak(0)
    if (lives <= 1) {
      setGameState("finished")
    }
  }

  const handleAnswerSelect = (optionId: string) => {
    if (gameState !== "playing") return

    setSelectedAnswer(optionId)
    const currentScenarioData = scenarios[currentScenario]
    const selectedOption = currentScenarioData.options.find((opt) => opt.id === optionId)

    if (selectedOption?.isCorrect) {
      setScore(score + currentScenarioData.points + streak * 10) // Bonus for streak
      setStreak(streak + 1)
      setGameState("correct")
    } else {
      setLives(lives - 1)
      setStreak(0)
      setGameState("incorrect")
      if (lives <= 1) {
        setGameState("finished")
      }
    }
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1)
      setSelectedAnswer(null)
      setGameState("playing")
      setShowExplanation(false)
      setTimeLeft(30)
    } else {
      setGameState("finished")
    }
  }

  const resetGame = () => {
    setCurrentScenario(0)
    setScore(0)
    setLives(3)
    setGameState("playing")
    setSelectedAnswer(null)
    setStreak(0)
    setTimeLeft(30)
    setShowExplanation(false)
  }

  const getScoreRating = () => {
    const maxScore = scenarios.reduce((sum, scenario) => sum + scenario.points, 0)
    const percentage = (score / maxScore) * 100

    if (percentage >= 90) return { rating: "Bias Master", color: "text-purple-600", stars: 5 }
    if (percentage >= 75) return { rating: "Expert Detective", color: "text-blue-600", stars: 4 }
    if (percentage >= 60) return { rating: "Good Observer", color: "text-green-600", stars: 3 }
    if (percentage >= 40) return { rating: "Learning Detective", color: "text-yellow-600", stars: 2 }
    return { rating: "Novice Spotter", color: "text-gray-600", stars: 1 }
  }

  if (gameState === "finished") {
    const rating = getScoreRating()
    const xpEarned = Math.floor(score / 10)

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <Link href="/" className="flex items-center space-x-2">
                  <Brain className="h-8 w-8 text-blue-600" />
                  <h1 className="text-2xl font-bold text-gray-900">PsychWell</h1>
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-purple-600" />
              </div>
              <CardTitle className="text-3xl">Game Complete!</CardTitle>
              <CardDescription>You've finished the Bias Detective challenge</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">{score}</div>
                <div className="text-lg text-gray-600 mb-4">Total Score</div>
                <div className={`text-xl font-semibold ${rating.color} mb-2`}>{rating.rating}</div>
                <div className="flex justify-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-6 w-6 ${i < rating.stars ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">+{xpEarned}</div>
                  <div className="text-sm text-blue-800">XP Earned</div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{streak}</div>
                  <div className="text-sm text-green-800">Best Streak</div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Performance Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Scenarios Completed:</span>
                    <span className="font-medium">
                      {currentScenario + 1}/{scenarios.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Accuracy:</span>
                    <span className="font-medium">
                      {Math.round((score / scenarios.reduce((sum, s) => sum + s.points, 0)) * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lives Remaining:</span>
                    <span className="font-medium">{lives}/3</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button onClick={resetGame} className="flex-1">
                  Play Again
                </Button>
                <Link href="/" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Back Home
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  const currentScenarioData = scenarios[currentScenario]
  const progress = ((currentScenario + 1) / scenarios.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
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
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Exit Game
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Game Stats */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <Zap className="h-6 w-6 text-purple-600" />
              <span>Bias Detective</span>
            </h2>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-blue-600" />
                <span className="font-medium">{score} pts</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm">Streak:</span>
                <Badge variant={streak > 0 ? "default" : "secondary"}>{streak}</Badge>
              </div>
              <div className="flex space-x-1">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className={`w-3 h-3 rounded-full ${i < lives ? "bg-red-500" : "bg-gray-300"}`} />
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">
              Scenario {currentScenario + 1} of {scenarios.length}
            </span>
            <div className="flex items-center space-x-2">
              <span className="text-sm">Time:</span>
              <Badge variant={timeLeft <= 10 ? "destructive" : "outline"}>{timeLeft}s</Badge>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Game Card */}
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="outline">{currentScenarioData.difficulty}</Badge>
              <Badge className="bg-purple-100 text-purple-800">+{currentScenarioData.points} pts</Badge>
            </div>
            <CardTitle className="text-xl">{currentScenarioData.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700 leading-relaxed">{currentScenarioData.scenario}</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">{currentScenarioData.question}</h3>
                <div className="space-y-3">
                  {currentScenarioData.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleAnswerSelect(option.id)}
                      disabled={gameState !== "playing"}
                      className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                        selectedAnswer === option.id
                          ? gameState === "correct" && option.isCorrect
                            ? "border-green-500 bg-green-50"
                            : gameState === "incorrect" && option.isCorrect
                              ? "border-green-500 bg-green-50"
                              : gameState === "incorrect" && selectedAnswer === option.id
                                ? "border-red-500 bg-red-50"
                                : "border-purple-500 bg-purple-50"
                          : "border-gray-200 hover:border-purple-300 hover:bg-purple-50"
                      } ${gameState !== "playing" ? "cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option.text}</span>
                        {showExplanation && option.isCorrect && <CheckCircle className="h-5 w-5 text-green-600" />}
                        {showExplanation && selectedAnswer === option.id && !option.isCorrect && (
                          <XCircle className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {showExplanation && (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">Explanation</h4>
                  <p className="text-blue-700 text-sm">{currentScenarioData.explanation}</p>
                </div>
              )}

              {gameState !== "playing" && gameState !== "finished" && (
                <div className="flex justify-center">
                  <Button onClick={handleNext} className="px-8">
                    {currentScenario < scenarios.length - 1 ? "Next Scenario" : "Finish Game"}
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
