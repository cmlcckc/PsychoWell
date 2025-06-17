"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Header } from "@/components/layout/header"
import { Heart, Star, Trophy, Timer, Target, Zap } from "lucide-react"
import Link from "next/link"

export default function EmotionMatcherGame() {
  const [currentRound, setCurrentRound] = useState(0)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [timeLeft, setTimeLeft] = useState(10)
  const [gameState, setGameState] = useState<"playing" | "correct" | "incorrect" | "finished">("playing")
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null)
  const [streak, setStreak] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)

  const emotions = [
    {
      id: 1,
      face: "😊",
      emotion: "Happy",
      description: "Feeling joy and contentment",
      color: "text-yellow-500",
      bgColor: "bg-yellow-100",
      scenario: "Just received great news about a promotion at work",
    },
    {
      id: 2,
      face: "😢",
      emotion: "Sad",
      description: "Feeling sorrow or disappointment",
      color: "text-blue-500",
      bgColor: "bg-blue-100",
      scenario: "Lost a beloved pet after many years together",
    },
    {
      id: 3,
      face: "😠",
      emotion: "Angry",
      description: "Feeling frustrated or irritated",
      color: "text-red-500",
      bgColor: "bg-red-100",
      scenario: "Someone cut in line after waiting for 30 minutes",
    },
    {
      id: 4,
      face: "😨",
      emotion: "Fearful",
      description: "Feeling scared or anxious",
      color: "text-purple-500",
      bgColor: "bg-purple-100",
      scenario: "Walking alone in a dark alley at night",
    },
    {
      id: 5,
      face: "🤢",
      emotion: "Disgusted",
      description: "Feeling repulsed or revolted",
      color: "text-green-500",
      bgColor: "bg-green-100",
      scenario: "Found spoiled food in the refrigerator",
    },
    {
      id: 6,
      face: "😲",
      emotion: "Surprised",
      description: "Feeling shocked or amazed",
      color: "text-orange-500",
      bgColor: "bg-orange-100",
      scenario: "Unexpected surprise birthday party from friends",
    },
    {
      id: 7,
      face: "😔",
      emotion: "Disappointed",
      description: "Feeling let down or discouraged",
      color: "text-gray-500",
      bgColor: "bg-gray-100",
      scenario: "Favorite restaurant was closed when arrived",
    },
    {
      id: 8,
      face: "😍",
      emotion: "Love",
      description: "Feeling deep affection",
      color: "text-pink-500",
      bgColor: "bg-pink-100",
      scenario: "Seeing partner after a long time apart",
    },
  ]

  const [currentEmotion, setCurrentEmotion] = useState(emotions[0])
  const [options, setOptions] = useState<string[]>([])

  useEffect(() => {
    generateRound()
  }, [currentRound])

  useEffect(() => {
    if (gameState === "playing" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && gameState === "playing") {
      handleTimeUp()
    }
  }, [timeLeft, gameState])

  const generateRound = () => {
    const emotion = emotions[currentRound % emotions.length]
    setCurrentEmotion(emotion)

    // Generate 4 options including the correct one
    const correctAnswer = emotion.emotion
    const wrongAnswers = emotions
      .filter((e) => e.emotion !== correctAnswer)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((e) => e.emotion)

    const allOptions = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5)
    setOptions(allOptions)
    setTimeLeft(10)
    setSelectedEmotion(null)
    setShowFeedback(false)
  }

  const handleTimeUp = () => {
    setLives(lives - 1)
    setGameState("incorrect")
    setStreak(0)
    setShowFeedback(true)
    if (lives <= 1) {
      setGameState("finished")
    }
  }

  const handleEmotionSelect = (emotion: string) => {
    if (gameState !== "playing") return

    setSelectedEmotion(emotion)

    if (emotion === currentEmotion.emotion) {
      const timeBonus = timeLeft * 10
      const streakBonus = streak * 20
      setScore(score + 100 + timeBonus + streakBonus)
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
    setShowFeedback(true)
  }

  const handleNext = () => {
    if (currentRound < emotions.length - 1) {
      setCurrentRound(currentRound + 1)
      setGameState("playing")
    } else {
      setGameState("finished")
    }
  }

  const resetGame = () => {
    setCurrentRound(0)
    setScore(0)
    setLives(3)
    setGameState("playing")
    setSelectedEmotion(null)
    setStreak(0)
    setTimeLeft(10)
    setShowFeedback(false)
  }

  const getScoreRating = () => {
    if (score >= 800) return { rating: "Emotion Expert", color: "text-purple-600", stars: 5 }
    if (score >= 600) return { rating: "Empathy Master", color: "text-blue-600", stars: 4 }
    if (score >= 400) return { rating: "Good Reader", color: "text-green-600", stars: 3 }
    if (score >= 200) return { rating: "Learning", color: "text-yellow-600", stars: 2 }
    return { rating: "Beginner", color: "text-gray-600", stars: 1 }
  }

  if (gameState === "finished") {
    const rating = getScoreRating()
    const xpEarned = Math.floor(score / 10)

    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-pink-50 to-purple-100 border-pink-200 shadow-xl">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-3xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Game Complete!
              </CardTitle>
              <CardDescription>You've mastered emotion recognition!</CardDescription>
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
                <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">+{xpEarned}</div>
                  <div className="text-sm text-blue-800">XP Earned</div>
                </div>
                <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{streak}</div>
                  <div className="text-sm text-green-800">Best Streak</div>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button onClick={resetGame} className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600">
                  Play Again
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
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Game Stats */}
        <Card className="mb-6 bg-gradient-to-r from-pink-50 to-purple-100 border-pink-200 shadow-lg">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-pink-600" />
                  <span className="font-medium text-pink-700">Emotion Matcher</span>
                </div>
                <Badge className="bg-pink-100 text-pink-800">Round {currentRound + 1}/8</Badge>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4 text-purple-600" />
                  <span className="font-medium text-purple-700">{score} pts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="h-4 w-4 text-orange-600" />
                  <Badge variant={streak > 0 ? "default" : "secondary"}>{streak}</Badge>
                </div>
                <div className="flex space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <Heart key={i} className={`w-4 h-4 ${i < lives ? "text-red-500 fill-current" : "text-gray-300"}`} />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3">
              <Progress value={((currentRound + 1) / emotions.length) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Main Game Area */}
        <Card className="bg-gradient-to-br from-white to-pink-50 border-pink-200 shadow-xl">
          <CardHeader className="text-center">
            <div className="flex items-center justify-between mb-4">
              <Badge variant="outline" className="border-pink-300 text-pink-700">
                Emotional Intelligence
              </Badge>
              <div className="flex items-center space-x-2">
                <Timer className="h-4 w-4 text-orange-600" />
                <Badge className={timeLeft <= 3 ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"}>
                  {timeLeft}s
                </Badge>
              </div>
            </div>
            <CardTitle className="text-2xl text-gray-800">What emotion is this person feeling?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Emotion Display */}
            <div className="text-center">
              <div className="text-8xl mb-4 animate-pulse">{currentEmotion.face}</div>
              <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                <p className="text-gray-700 font-medium">{currentEmotion.scenario}</p>
              </div>
            </div>

            {/* Options */}
            <div className="grid grid-cols-2 gap-4">
              {options.map((option) => {
                const isSelected = selectedEmotion === option
                const isCorrect = option === currentEmotion.emotion
                const emotionData = emotions.find((e) => e.emotion === option)

                return (
                  <button
                    key={option}
                    onClick={() => handleEmotionSelect(option)}
                    disabled={gameState !== "playing"}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                      showFeedback
                        ? isCorrect
                          ? "border-green-500 bg-green-50 text-green-800"
                          : isSelected
                            ? "border-red-500 bg-red-50 text-red-800"
                            : "border-gray-200 bg-gray-50"
                        : isSelected
                          ? "border-purple-500 bg-purple-50 text-purple-800"
                          : "border-gray-200 hover:border-purple-300 hover:bg-purple-50"
                    } ${gameState !== "playing" ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`text-2xl ${emotionData?.color || "text-gray-500"}`}>
                        {emotionData?.face || "😐"}
                      </span>
                      <div className="text-left">
                        <div className="font-semibold">{option}</div>
                        <div className="text-xs opacity-75">{emotionData?.description}</div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Feedback */}
            {showFeedback && (
              <div
                className={`p-4 rounded-lg ${
                  gameState === "correct" ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
                }`}
              >
                <div className="flex items-center space-x-2 mb-2">
                  {gameState === "correct" ? (
                    <div className="text-green-600 font-semibold">✅ Correct!</div>
                  ) : (
                    <div className="text-red-600 font-semibold">❌ Incorrect</div>
                  )}
                  {gameState === "correct" && (
                    <Badge className="bg-green-100 text-green-800">+{100 + timeLeft * 10 + streak * 20} points</Badge>
                  )}
                </div>
                <p className={`text-sm ${gameState === "correct" ? "text-green-700" : "text-red-700"}`}>
                  {gameState === "correct"
                    ? `Great job! This expression shows ${currentEmotion.emotion.toLowerCase()}.`
                    : `The correct answer was ${currentEmotion.emotion}. ${currentEmotion.description}.`}
                </p>
              </div>
            )}

            {/* Next Button */}
            {showFeedback && gameState !== "finished" && (
              <div className="text-center">
                <Button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  {currentRound < emotions.length - 1 ? "Next Emotion" : "Finish Game"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
