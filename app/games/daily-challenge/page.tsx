"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, ArrowLeft, Play, Pause, RotateCcw, CheckCircle, Heart, Target } from "lucide-react"
import Link from "next/link"

export default function DailyChallengeGame() {
  const [currentChallenge, setCurrentChallenge] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes in seconds
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [challengeComplete, setChallengeComplete] = useState(false)
  const [breathCount, setBreathCount] = useState(0)
  const [currentPhase, setCurrentPhase] = useState<"inhale" | "hold" | "exhale" | "pause">("inhale")
  const [phaseTime, setPhaseTime] = useState(4)

  const challenges = [
    {
      id: 1,
      title: "5-Minute Mindful Breathing",
      description: "Practice deep breathing to reduce stress and increase awareness",
      type: "breathing",
      duration: 300,
      xpReward: 50,
      steps: [
        "Find a comfortable seated position",
        "Close your eyes or soften your gaze",
        "Begin breathing naturally",
        "Follow the guided breathing pattern",
        "Notice thoughts without judgment",
        "Return focus to your breath",
      ],
      instructions:
        "Follow the breathing guide: Inhale for 4 seconds, hold for 4 seconds, exhale for 6 seconds, pause for 2 seconds.",
    },
    {
      id: 2,
      title: "Gratitude Reflection",
      description: "Identify and appreciate positive aspects of your life",
      type: "reflection",
      duration: 180,
      xpReward: 40,
      steps: [
        "Think of 3 things you're grateful for today",
        "Reflect on why each one matters to you",
        "Consider how they make you feel",
        "Write them down mentally or physically",
        "Share gratitude with someone if possible",
      ],
      instructions: "Take time to genuinely feel appreciation for each item on your gratitude list.",
    },
    {
      id: 3,
      title: "Body Scan Meditation",
      description: "Increase body awareness and release physical tension",
      type: "meditation",
      duration: 420,
      xpReward: 60,
      steps: [
        "Lie down or sit comfortably",
        "Start with your toes",
        "Notice sensations without changing them",
        "Move attention up through your body",
        "Spend 30 seconds on each body part",
        "End with full body awareness",
      ],
      instructions: "Systematically focus on each part of your body, noticing any sensations, tension, or relaxation.",
    },
  ]

  const currentChallengeData = challenges[currentChallenge]

  // Breathing pattern timing
  const breathingPattern = [
    { phase: "inhale", duration: 4, instruction: "Breathe in slowly..." },
    { phase: "hold", duration: 4, instruction: "Hold your breath..." },
    { phase: "exhale", duration: 6, instruction: "Breathe out slowly..." },
    { phase: "pause", duration: 2, instruction: "Pause naturally..." },
  ]

  // Timer effect
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      setChallengeComplete(true)
      setIsActive(false)
    }
  }, [isActive, timeLeft])

  // Breathing guide effect
  useEffect(() => {
    if (isActive && currentChallengeData.type === "breathing") {
      const timer = setTimeout(() => {
        setPhaseTime(phaseTime - 1)
        if (phaseTime <= 1) {
          const currentIndex = breathingPattern.findIndex((p) => p.phase === currentPhase)
          const nextIndex = (currentIndex + 1) % breathingPattern.length
          const nextPhase = breathingPattern[nextIndex]
          setCurrentPhase(nextPhase.phase as any)
          setPhaseTime(nextPhase.duration)

          if (nextPhase.phase === "inhale") {
            setBreathCount(breathCount + 1)
          }
        }
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isActive, phaseTime, currentPhase, currentChallengeData.type])

  const startChallenge = () => {
    setIsActive(true)
    setTimeLeft(currentChallengeData.duration)
  }

  const pauseChallenge = () => {
    setIsActive(!isActive)
  }

  const resetChallenge = () => {
    setIsActive(false)
    setTimeLeft(currentChallengeData.duration)
    setCompletedSteps([])
    setChallengeComplete(false)
    setBreathCount(0)
    setCurrentPhase("inhale")
    setPhaseTime(4)
  }

  const toggleStep = (stepIndex: number) => {
    if (completedSteps.includes(stepIndex)) {
      setCompletedSteps(completedSteps.filter((i) => i !== stepIndex))
    } else {
      setCompletedSteps([...completedSteps, stepIndex])
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getPhaseColor = () => {
    switch (currentPhase) {
      case "inhale":
        return "bg-blue-500"
      case "hold":
        return "bg-yellow-500"
      case "exhale":
        return "bg-green-500"
      case "pause":
        return "bg-gray-400"
      default:
        return "bg-blue-500"
    }
  }

  const getCurrentInstruction = () => {
    return breathingPattern.find((p) => p.phase === currentPhase)?.instruction || ""
  }

  if (challengeComplete) {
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
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <CardTitle className="text-3xl">Challenge Complete!</CardTitle>
              <CardDescription>You've successfully completed today's mindfulness challenge</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">+{currentChallengeData.xpReward}</div>
                <div className="text-lg text-gray-600 mb-4">XP Earned</div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{formatTime(currentChallengeData.duration)}</div>
                  <div className="text-sm text-blue-800">Time Practiced</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{breathCount}</div>
                  <div className="text-sm text-purple-800">Mindful Breaths</div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Benefits You've Gained</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Reduced stress and anxiety</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Improved focus and awareness</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Enhanced emotional regulation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Better mind-body connection</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button onClick={resetChallenge} className="flex-1">
                  Practice Again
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50">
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
                Exit Challenge
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Challenge Header */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <Target className="h-6 w-6 text-yellow-600" />
              <span>Daily Challenge</span>
            </h2>
            <Badge className="bg-yellow-100 text-yellow-800">+{currentChallengeData.xpReward} XP</Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Challenge Area */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">{currentChallengeData.title}</CardTitle>
                <CardDescription>{currentChallengeData.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Timer and Controls */}
                <div className="text-center space-y-4">
                  <div className="text-6xl font-bold text-gray-900">{formatTime(timeLeft)}</div>
                  <div className="flex justify-center space-x-4">
                    {!isActive ? (
                      <Button onClick={startChallenge} size="lg" className="bg-yellow-600 hover:bg-yellow-700">
                        <Play className="h-5 w-5 mr-2" />
                        Start Challenge
                      </Button>
                    ) : (
                      <Button onClick={pauseChallenge} size="lg" variant="outline">
                        <Pause className="h-5 w-5 mr-2" />
                        Pause
                      </Button>
                    )}
                    <Button onClick={resetChallenge} size="lg" variant="outline">
                      <RotateCcw className="h-5 w-5 mr-2" />
                      Reset
                    </Button>
                  </div>
                </div>

                {/* Breathing Guide */}
                {currentChallengeData.type === "breathing" && isActive && (
                  <div className="text-center space-y-4">
                    <div className="relative">
                      <div
                        className={`w-32 h-32 rounded-full ${getPhaseColor()} mx-auto transition-all duration-1000 flex items-center justify-center`}
                      >
                        <Heart className="h-12 w-12 text-white" />
                      </div>
                      <div className="mt-4">
                        <div className="text-lg font-semibold text-gray-700">{getCurrentInstruction()}</div>
                        <div className="text-sm text-gray-500">{phaseTime} seconds</div>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{breathCount}</div>
                      <div className="text-sm text-gray-600">Breath Cycles</div>
                    </div>
                  </div>
                )}

                {/* Instructions */}
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <h3 className="font-semibold text-yellow-800 mb-2">Instructions</h3>
                  <p className="text-yellow-700 text-sm">{currentChallengeData.instructions}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Steps Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Challenge Steps</CardTitle>
                <CardDescription>Track your progress through each step</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {currentChallengeData.steps.map((step, index) => (
                    <div
                      key={index}
                      className={`flex items-start space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        completedSteps.includes(index)
                          ? "bg-green-50 border border-green-200"
                          : "bg-gray-50 hover:bg-gray-100"
                      }`}
                      onClick={() => toggleStep(index)}
                    >
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                          completedSteps.includes(index) ? "border-green-500 bg-green-500" : "border-gray-300"
                        }`}
                      >
                        {completedSteps.includes(index) && <CheckCircle className="h-4 w-4 text-white" />}
                      </div>
                      <span
                        className={`text-sm ${completedSteps.includes(index) ? "text-green-800" : "text-gray-700"}`}
                      >
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progress</span>
                    <span>
                      {completedSteps.length}/{currentChallengeData.steps.length}
                    </span>
                  </div>
                  <Progress value={(completedSteps.length / currentChallengeData.steps.length) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
