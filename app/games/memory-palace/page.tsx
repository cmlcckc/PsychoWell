"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, ArrowLeft, CheckCircle, XCircle, Clock, Star } from "lucide-react"
import Link from "next/link"

export default function MemoryPalaceGame() {
  const [gameState, setGameState] = useState<"menu" | "study" | "test" | "results">("menu")
  const [currentLevel, setCurrentLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [studyTime, setStudyTime] = useState(15)
  const [currentCard, setCurrentCard] = useState(0)
  const [userAnswers, setUserAnswers] = useState<string[]>([])
  const [showingAnswer, setShowingAnswer] = useState(false)

  const psychologyFacts = [
    {
      id: 1,
      question: "What is the term for the tendency to remember the first items in a list?",
      answer: "Primacy Effect",
      category: "Memory",
      difficulty: "Easy",
    },
    {
      id: 2,
      question: "Which part of the brain is primarily responsible for forming new memories?",
      answer: "Hippocampus",
      category: "Neuropsychology",
      difficulty: "Medium",
    },
    {
      id: 3,
      question: "What psychological phenomenon describes why we remember incomplete tasks better?",
      answer: "Zeigarnik Effect",
      category: "Cognitive Psychology",
      difficulty: "Hard",
    },
    {
      id: 4,
      question: "What is the maximum number of items most people can hold in working memory?",
      answer: "7 plus or minus 2",
      category: "Memory",
      difficulty: "Medium",
    },
    {
      id: 5,
      question: "Which neurotransmitter is most associated with pleasure and reward?",
      answer: "Dopamine",
      category: "Neuropsychology",
      difficulty: "Easy",
    },
    {
      id: 6,
      question: "What term describes the false memory of having predicted an event after it occurred?",
      answer: "Hindsight Bias",
      category: "Cognitive Biases",
      difficulty: "Medium",
    },
    {
      id: 7,
      question: "What is the psychological term for the fear of missing out?",
      answer: "FOMO",
      category: "Social Psychology",
      difficulty: "Easy",
    },
    {
      id: 8,
      question: "Which psychologist developed the hierarchy of needs?",
      answer: "Abraham Maslow",
      category: "Personality Psychology",
      difficulty: "Medium",
    },
  ]

  const [currentFacts, setCurrentFacts] = useState<typeof psychologyFacts>([])

  useEffect(() => {
    // Select facts based on level
    const factsPerLevel = Math.min(3 + currentLevel, 8)
    const selectedFacts = psychologyFacts.slice(0, factsPerLevel)
    setCurrentFacts(selectedFacts)
  }, [currentLevel])

  // Timer effects
  useEffect(() => {
    if (gameState === "study" && studyTime > 0) {
      const timer = setTimeout(() => setStudyTime(studyTime - 1), 1000)
      return () => clearTimeout(timer)
    } else if (gameState === "study" && studyTime === 0) {
      setGameState("test")
      setTimeLeft(30)
    }
  }, [gameState, studyTime])

  useEffect(() => {
    if (gameState === "test" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (gameState === "test" && timeLeft === 0) {
      handleSubmitAnswer("")
    }
  }, [gameState, timeLeft])

  const startGame = () => {
    setGameState("study")
    setCurrentCard(0)
    setUserAnswers([])
    setScore(0)
    setStudyTime(15)
    setShowingAnswer(false)
  }

  const nextCard = () => {
    if (currentCard < currentFacts.length - 1) {
      setCurrentCard(currentCard + 1)
      setShowingAnswer(false)
    } else {
      setGameState("test")
      setCurrentCard(0)
      setTimeLeft(30)
    }
  }

  const handleSubmitAnswer = (answer: string) => {
    const newAnswers = [...userAnswers, answer]
    setUserAnswers(newAnswers)

    // Calculate score
    const correct = answer.toLowerCase().trim() === currentFacts[currentCard].answer.toLowerCase().trim()
    if (correct) {
      const timeBonus = Math.floor(timeLeft / 5) * 10
      const difficultyMultiplier =
        currentFacts[currentCard].difficulty === "Hard" ? 3 : currentFacts[currentCard].difficulty === "Medium" ? 2 : 1
      setScore(score + 100 * difficultyMultiplier + timeBonus)
    }

    if (currentCard < currentFacts.length - 1) {
      setCurrentCard(currentCard + 1)
      setTimeLeft(30)
    } else {
      setGameState("results")
    }
  }

  const resetGame = () => {
    setGameState("menu")
    setCurrentCard(0)
    setUserAnswers([])
    setScore(0)
    setTimeLeft(30)
    setStudyTime(15)
    setShowingAnswer(false)
  }

  const getScoreRating = () => {
    const maxScore = currentFacts.reduce((sum, fact) => {
      const difficultyMultiplier = fact.difficulty === "Hard" ? 3 : fact.difficulty === "Medium" ? 2 : 1
      return sum + 100 * difficultyMultiplier + 60 // Max time bonus
    }, 0)

    const percentage = (score / maxScore) * 100

    if (percentage >= 90) return { rating: "Memory Master", color: "text-purple-600", stars: 5 }
    if (percentage >= 75) return { rating: "Sharp Mind", color: "text-blue-600", stars: 4 }
    if (percentage >= 60) return { rating: "Good Recall", color: "text-green-600", stars: 3 }
    if (percentage >= 40) return { rating: "Learning Brain", color: "text-yellow-600", stars: 2 }
    return { rating: "Memory Trainee", color: "text-gray-600", stars: 1 }
  }

  if (gameState === "menu") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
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
                  Back Home
                </Button>
              </Link>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-10 w-10 text-green-600" />
              </div>
              <CardTitle className="text-3xl">Memory Palace</CardTitle>
              <CardDescription>Train your memory with psychology facts and concepts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <h3 className="text-xl font-semibold">How to Play</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>1. Study psychology facts for 15 seconds each</p>
                  <p>2. Answer questions about what you learned</p>
                  <p>3. Earn points based on accuracy and speed</p>
                  <p>4. Build your memory palace with each level!</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">Level {currentLevel}</div>
                  <div className="text-sm text-blue-800">{currentFacts.length} Facts</div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">850</div>
                  <div className="text-sm text-green-800">Best Score</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">+75</div>
                  <div className="text-sm text-purple-800">XP Reward</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">Select Difficulty</h4>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((level) => (
                    <Button
                      key={level}
                      variant={currentLevel === level ? "default" : "outline"}
                      onClick={() => setCurrentLevel(level)}
                      className="flex flex-col h-16"
                    >
                      <span className="font-semibold">Level {level}</span>
                      <span className="text-xs">{3 + level} facts</span>
                    </Button>
                  ))}
                </div>
              </div>

              <Button onClick={startGame} className="w-full" size="lg">
                Start Memory Training
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  if (gameState === "study") {
    const currentFact = currentFacts[currentCard]

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <Link href="/" className="flex items-center space-x-2">
                  <Brain className="h-8 w-8 text-blue-600" />
                  <h1 className="text-2xl font-bold text-gray-900">PsychWell</h1>
                </Link>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline">Study Phase</Badge>
                <Badge className="bg-green-100 text-green-800">{studyTime}s</Badge>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold text-gray-900">Study Time</h2>
              <span className="text-sm text-gray-600">
                Card {currentCard + 1} of {currentFacts.length}
              </span>
            </div>
            <Progress value={((currentCard + 1) / currentFacts.length) * 100} className="h-2" />
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{currentFact.category}</Badge>
                <Badge
                  variant={
                    currentFact.difficulty === "Easy"
                      ? "default"
                      : currentFact.difficulty === "Medium"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {currentFact.difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-6xl font-bold text-green-600 mb-4">{studyTime}</div>
                <div className="text-lg text-gray-600">seconds to study</div>
              </div>

              <div className="p-6 bg-gray-50 rounded-lg text-center">
                <h3 className="text-lg font-semibold mb-4">{currentFact.question}</h3>
                {showingAnswer ? (
                  <div className="text-2xl font-bold text-green-600">{currentFact.answer}</div>
                ) : (
                  <Button onClick={() => setShowingAnswer(true)} variant="outline">
                    Reveal Answer
                  </Button>
                )}
              </div>

              <div className="text-center">
                <Button onClick={nextCard} disabled={studyTime > 0}>
                  {currentCard < currentFacts.length - 1 ? "Next Card" : "Start Test"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  if (gameState === "test") {
    const currentFact = currentFacts[currentCard]

    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <Link href="/" className="flex items-center space-x-2">
                  <Brain className="h-8 w-8 text-blue-600" />
                  <h1 className="text-2xl font-bold text-gray-900">PsychWell</h1>
                </Link>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline">Test Phase</Badge>
                <Badge className={timeLeft <= 10 ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"}>
                  <Clock className="h-3 w-3 mr-1" />
                  {timeLeft}s
                </Badge>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold text-gray-900">Memory Test</h2>
              <span className="text-sm text-gray-600">
                Question {currentCard + 1} of {currentFacts.length}
              </span>
            </div>
            <Progress value={((currentCard + 1) / currentFacts.length) * 100} className="h-2" />
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{currentFact.category}</Badge>
                <div className="text-lg font-bold text-orange-600">Score: {score}</div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold text-center">{currentFact.question}</h3>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Type your answer here..."
                  className="w-full p-4 border-2 border-gray-300 rounded-lg text-center text-lg focus:border-orange-500 focus:outline-none"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleSubmitAnswer((e.target as HTMLInputElement).value)
                    }
                  }}
                />
                <Button
                  onClick={() => {
                    const input = document.querySelector("input") as HTMLInputElement
                    handleSubmitAnswer(input.value)
                  }}
                  className="w-full"
                  size="lg"
                >
                  Submit Answer
                </Button>
              </div>

              <div className="text-center text-sm text-gray-600">Press Enter or click Submit to answer</div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  if (gameState === "results") {
    const rating = getScoreRating()
    const correctAnswers = userAnswers.filter(
      (answer, index) => answer.toLowerCase().trim() === currentFacts[index].answer.toLowerCase().trim(),
    ).length
    const xpEarned = Math.floor(score / 10)

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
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
                <Brain className="h-10 w-10 text-purple-600" />
              </div>
              <CardTitle className="text-3xl">Memory Training Complete!</CardTitle>
              <CardDescription>Here's how your memory performed</CardDescription>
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
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {correctAnswers}/{currentFacts.length}
                  </div>
                  <div className="text-sm text-green-800">Correct Answers</div>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">+{xpEarned}</div>
                  <div className="text-sm text-blue-800">XP Earned</div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Review Your Answers</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {currentFacts.map((fact, index) => {
                    const userAnswer = userAnswers[index] || "No answer"
                    const isCorrect = userAnswer.toLowerCase().trim() === fact.answer.toLowerCase().trim()

                    return (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">{fact.question}</span>
                          {isCorrect ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                        <div className="text-xs space-y-1">
                          <div>
                            Your answer:{" "}
                            <span className={isCorrect ? "text-green-700" : "text-red-700"}>{userAnswer}</span>
                          </div>
                          {!isCorrect && (
                            <div>
                              Correct answer: <span className="text-green-700">{fact.answer}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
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

  return null
}
