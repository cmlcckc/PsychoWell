"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Brain, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function StressTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResults, setShowResults] = useState(false)

  const questions = [
    {
      id: 0,
      question: "In the last month, how often have you been upset because of something that happened unexpectedly?",
      options: [
        { value: "0", label: "Never", score: 0 },
        { value: "1", label: "Almost never", score: 1 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "3", label: "Fairly often", score: 3 },
        { value: "4", label: "Very often", score: 4 },
      ],
    },
    {
      id: 1,
      question:
        "In the last month, how often have you felt that you were unable to control the important things in your life?",
      options: [
        { value: "0", label: "Never", score: 0 },
        { value: "1", label: "Almost never", score: 1 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "3", label: "Fairly often", score: 3 },
        { value: "4", label: "Very often", score: 4 },
      ],
    },
    {
      id: 2,
      question: "In the last month, how often have you felt nervous and stressed?",
      options: [
        { value: "0", label: "Never", score: 0 },
        { value: "1", label: "Almost never", score: 1 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "3", label: "Fairly often", score: 3 },
        { value: "4", label: "Very often", score: 4 },
      ],
    },
    {
      id: 3,
      question:
        "In the last month, how often have you felt confident about your ability to handle your personal problems?",
      options: [
        { value: "4", label: "Never", score: 4 },
        { value: "3", label: "Almost never", score: 3 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "1", label: "Fairly often", score: 1 },
        { value: "0", label: "Very often", score: 0 },
      ],
    },
    {
      id: 4,
      question: "In the last month, how often have you felt that things were going your way?",
      options: [
        { value: "4", label: "Never", score: 4 },
        { value: "3", label: "Almost never", score: 3 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "1", label: "Fairly often", score: 1 },
        { value: "0", label: "Very often", score: 0 },
      ],
    },
    {
      id: 5,
      question:
        "In the last month, how often have you found that you could not cope with all the things that you had to do?",
      options: [
        { value: "0", label: "Never", score: 0 },
        { value: "1", label: "Almost never", score: 1 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "3", label: "Fairly often", score: 3 },
        { value: "4", label: "Very often", score: 4 },
      ],
    },
    {
      id: 6,
      question: "In the last month, how often have you been able to control irritations in your life?",
      options: [
        { value: "4", label: "Never", score: 4 },
        { value: "3", label: "Almost never", score: 3 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "1", label: "Fairly often", score: 1 },
        { value: "0", label: "Very often", score: 0 },
      ],
    },
    {
      id: 7,
      question: "In the last month, how often have you felt that you were on top of things?",
      options: [
        { value: "4", label: "Never", score: 4 },
        { value: "3", label: "Almost never", score: 3 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "1", label: "Fairly often", score: 1 },
        { value: "0", label: "Very often", score: 0 },
      ],
    },
    {
      id: 8,
      question:
        "In the last month, how often have you been angered because of things that happened that were outside of your control?",
      options: [
        { value: "0", label: "Never", score: 0 },
        { value: "1", label: "Almost never", score: 1 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "3", label: "Fairly often", score: 3 },
        { value: "4", label: "Very often", score: 4 },
      ],
    },
    {
      id: 9,
      question:
        "In the last month, how often have you felt difficulties were piling up so high that you could not overcome them?",
      options: [
        { value: "0", label: "Never", score: 0 },
        { value: "1", label: "Almost never", score: 1 },
        { value: "2", label: "Sometimes", score: 2 },
        { value: "3", label: "Fairly often", score: 3 },
        { value: "4", label: "Very often", score: 4 },
      ],
    },
  ]

  const calculateScore = () => {
    let totalScore = 0
    questions.forEach((question) => {
      const answer = answers[question.id]
      if (answer) {
        const option = question.options.find((opt) => opt.value === answer)
        if (option) {
          totalScore += option.score
        }
      }
    })
    return totalScore
  }

  const getStressLevel = (score: number) => {
    if (score <= 13)
      return {
        level: "Low",
        color: "text-green-600",
        bg: "bg-green-50",
        description: "Your stress levels appear to be well-managed.",
      }
    if (score <= 26)
      return {
        level: "Moderate",
        color: "text-yellow-600",
        bg: "bg-yellow-50",
        description: "You may be experiencing moderate stress levels.",
      }
    return {
      level: "High",
      color: "text-red-600",
      bg: "bg-red-50",
      description: "You may be experiencing high stress levels. Consider seeking support.",
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleAnswerChange = (value: string) => {
    setAnswers({ ...answers, [currentQuestion]: value })
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (showResults) {
    const score = calculateScore()
    const stressLevel = getStressLevel(score)
    const percentageScore = Math.round((score / 40) * 100)

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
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
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Stress Assessment Complete</CardTitle>
              <CardDescription>Here are your results based on the Perceived Stress Scale</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className={`p-6 ${stressLevel.bg} rounded-lg text-center`}>
                <div className={`text-3xl font-bold ${stressLevel.color} mb-2`}>{stressLevel.level} Stress</div>
                <div className="text-lg font-medium text-gray-700 mb-2">
                  Score: {score}/40 ({percentageScore}%)
                </div>
                <p className="text-gray-600">{stressLevel.description}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Recommendations</h3>
                <div className="grid gap-4">
                  {score <= 13 ? (
                    <>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800">Maintain Your Balance</h4>
                        <p className="text-blue-700 text-sm mt-1">
                          Continue your current stress management practices and consider sharing your strategies with
                          others.
                        </p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg">
                        <h4 className="font-medium text-green-800">Build Resilience</h4>
                        <p className="text-green-700 text-sm mt-1">
                          Explore mindfulness practices and maintain your support network.
                        </p>
                      </div>
                    </>
                  ) : score <= 26 ? (
                    <>
                      <div className="p-4 bg-yellow-50 rounded-lg">
                        <h4 className="font-medium text-yellow-800">Stress Management Techniques</h4>
                        <p className="text-yellow-700 text-sm mt-1">
                          Try relaxation techniques like deep breathing, meditation, or regular exercise.
                        </p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800">Time Management</h4>
                        <p className="text-blue-700 text-sm mt-1">
                          Consider organizing your schedule and setting realistic goals.
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-4 bg-red-50 rounded-lg">
                        <h4 className="font-medium text-red-800">Seek Support</h4>
                        <p className="text-red-700 text-sm mt-1">
                          Consider talking to a mental health professional or counselor.
                        </p>
                      </div>
                      <div className="p-4 bg-orange-50 rounded-lg">
                        <h4 className="font-medium text-orange-800">Immediate Relief</h4>
                        <p className="text-orange-700 text-sm mt-1">
                          Practice immediate stress relief techniques and prioritize self-care.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="flex space-x-4">
                <Link href="/tests" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Take Another Test
                  </Button>
                </Link>
                <Link href="/recommendations" className="flex-1">
                  <Button className="w-full">View Resources</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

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
            <Link href="/tests">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Tests
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold text-gray-900">Stress Level Assessment</h2>
            <span className="text-sm text-gray-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-xl">{questions[currentQuestion].question}</CardTitle>
            <CardDescription>
              Please select the option that best describes your experience in the last month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup value={answers[currentQuestion] || ""} onValueChange={handleAnswerChange} className="space-y-3">
              {questions[currentQuestion].options.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8 max-w-2xl mx-auto">
          <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          <Button onClick={handleNext} disabled={!answers[currentQuestion]}>
            {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </main>
    </div>
  )
}
