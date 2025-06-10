"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Brain, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function QuickTestPage() {
  const params = useParams()
  const testId = params.testId as string

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResults, setShowResults] = useState(false)

  const tests = {
    "mood-check": {
      title: "Hızlı Ruh Hali Testi",
      description: "Günlük ruh halini değerlendir",
      questions: [
        {
          id: 0,
          question: "Bugün genel olarak nasıl hissediyorsun?",
          options: [
            { value: "1", label: "Çok kötü", score: 1 },
            { value: "2", label: "Kötü", score: 2 },
            { value: "3", label: "Normal", score: 3 },
            { value: "4", label: "İyi", score: 4 },
            { value: "5", label: "Mükemmel", score: 5 },
          ],
        },
        {
          id: 1,
          question: "Enerji seviyeni nasıl değerlendirirsin?",
          options: [
            { value: "1", label: "Çok düşük", score: 1 },
            { value: "2", label: "Düşük", score: 2 },
            { value: "3", label: "Orta", score: 3 },
            { value: "4", label: "Yüksek", score: 4 },
            { value: "5", label: "Çok yüksek", score: 5 },
          ],
        },
        {
          id: 2,
          question: "Bugün ne kadar motive hissediyorsun?",
          options: [
            { value: "1", label: "Hiç motive değilim", score: 1 },
            { value: "2", label: "Az motive", score: 2 },
            { value: "3", label: "Orta düzeyde", score: 3 },
            { value: "4", label: "Oldukça motive", score: 4 },
            { value: "5", label: "Çok motive", score: 5 },
          ],
        },
        {
          id: 3,
          question: "Sosyal etkileşimlere ne kadar açıksın?",
          options: [
            { value: "1", label: "Hiç açık değilim", score: 1 },
            { value: "2", label: "Az açığım", score: 2 },
            { value: "3", label: "Orta düzeyde", score: 3 },
            { value: "4", label: "Oldukça açığım", score: 4 },
            { value: "5", label: "Çok açığım", score: 5 },
          ],
        },
        {
          id: 4,
          question: "Genel yaşam memnuniyetin nasıl?",
          options: [
            { value: "1", label: "Çok düşük", score: 1 },
            { value: "2", label: "Düşük", score: 2 },
            { value: "3", label: "Orta", score: 3 },
            { value: "4", label: "Yüksek", score: 4 },
            { value: "5", label: "Çok yüksek", score: 5 },
          ],
        },
      ],
    },
    "stress-level": {
      title: "Stres Seviyesi Ölçümü",
      description: "Mevcut stres seviyeni belirle",
      questions: [
        {
          id: 0,
          question: "Son bir haftada ne sıklıkla stresli hissettin?",
          options: [
            { value: "0", label: "Hiçbir zaman", score: 0 },
            { value: "1", label: "Nadiren", score: 1 },
            { value: "2", label: "Bazen", score: 2 },
            { value: "3", label: "Sık sık", score: 3 },
            { value: "4", label: "Çok sık", score: 4 },
          ],
        },
        {
          id: 1,
          question: "Uyku kaliteniz nasıl?",
          options: [
            { value: "0", label: "Çok iyi", score: 0 },
            { value: "1", label: "İyi", score: 1 },
            { value: "2", label: "Orta", score: 2 },
            { value: "3", label: "Kötü", score: 3 },
            { value: "4", label: "Çok kötü", score: 4 },
          ],
        },
        {
          id: 2,
          question: "Konsantrasyon problemi yaşıyor musun?",
          options: [
            { value: "0", label: "Hiç", score: 0 },
            { value: "1", label: "Nadiren", score: 1 },
            { value: "2", label: "Bazen", score: 2 },
            { value: "3", label: "Sık sık", score: 3 },
            { value: "4", label: "Sürekli", score: 4 },
          ],
        },
      ],
    },
    "focus-test": {
      title: "Dikkat ve Odaklanma Testi",
      description: "Konsantrasyon yeteneğini test et",
      questions: [
        {
          id: 0,
          question: "Bir görevi tamamlarken ne sıklıkla dikkatiniz dağılır?",
          options: [
            { value: "0", label: "Hiçbir zaman", score: 0 },
            { value: "1", label: "Nadiren", score: 1 },
            { value: "2", label: "Bazen", score: 2 },
            { value: "3", label: "Sık sık", score: 3 },
            { value: "4", label: "Çok sık", score: 4 },
          ],
        },
        {
          id: 1,
          question: "Uzun süreli okuma yaparken odaklanabilir misin?",
          options: [
            { value: "4", label: "Çok kolay", score: 4 },
            { value: "3", label: "Kolay", score: 3 },
            { value: "2", label: "Orta", score: 2 },
            { value: "1", label: "Zor", score: 1 },
            { value: "0", label: "Çok zor", score: 0 },
          ],
        },
      ],
    },
  }

  const currentTest = tests[testId as keyof typeof tests]

  if (!currentTest) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-bold mb-2">Test Bulunamadı</h2>
            <p className="text-gray-600 mb-4">Aradığınız test mevcut değil.</p>
            <Link href="/discover">
              <Button>Keşfet Sayfasına Dön</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const calculateScore = () => {
    let totalScore = 0
    currentTest.questions.forEach((question) => {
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

  const getResultInterpretation = (score: number, testType: string) => {
    switch (testType) {
      case "mood-check":
        if (score >= 20)
          return { level: "Mükemmel", color: "text-green-600", description: "Ruh halin çok iyi durumda!" }
        if (score >= 15) return { level: "İyi", color: "text-blue-600", description: "Genel olarak iyi hissediyorsun." }
        if (score >= 10) return { level: "Orta", color: "text-yellow-600", description: "Ruh halin normal seviyede." }
        return {
          level: "Düşük",
          color: "text-red-600",
          description: "Ruh halini iyileştirmek için destek alabilirsin.",
        }

      case "stress-level":
        if (score <= 5)
          return { level: "Düşük", color: "text-green-600", description: "Stres seviyen normal aralıkta." }
        if (score <= 10) return { level: "Orta", color: "text-yellow-600", description: "Hafif stres belirtileri var." }
        return { level: "Yüksek", color: "text-red-600", description: "Stres yönetimi teknikleri önerilir." }

      case "focus-test":
        if (score >= 7)
          return { level: "Mükemmel", color: "text-green-600", description: "Odaklanma yeteneğin çok iyi!" }
        if (score >= 4)
          return { level: "İyi", color: "text-blue-600", description: "Konsantrasyon becerilerin iyi durumda." }
        return {
          level: "Geliştirilmeli",
          color: "text-orange-600",
          description: "Odaklanma egzersizleri faydalı olabilir.",
        }

      default:
        return { level: "Değerlendirildi", color: "text-gray-600", description: "Test tamamlandı." }
    }
  }

  const handleNext = () => {
    if (currentQuestion < currentTest.questions.length - 1) {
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

  const progress = ((currentQuestion + 1) / currentTest.questions.length) * 100

  if (showResults) {
    const score = calculateScore()
    const result = getResultInterpretation(score, testId)
    const maxScore = currentTest.questions.reduce((sum, q) => sum + Math.max(...q.options.map((o) => o.score)), 0)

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
              <CardTitle className="text-2xl">Test Tamamlandı</CardTitle>
              <CardDescription>{currentTest.title} sonuçların hazır</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className={`p-6 bg-gray-50 rounded-lg text-center`}>
                <div className={`text-3xl font-bold ${result.color} mb-2`}>{result.level}</div>
                <div className="text-lg font-medium text-gray-700 mb-2">
                  Puan: {score}/{maxScore}
                </div>
                <p className="text-gray-600">{result.description}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Öneriler</h3>
                <div className="grid gap-4">
                  {testId === "mood-check" && score < 15 && (
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-800">Ruh Hali İyileştirme</h4>
                      <p className="text-blue-700 text-sm mt-1">
                        Günlük meditasyon, egzersiz ve sosyal aktiviteler ruh halini iyileştirebilir.
                      </p>
                    </div>
                  )}
                  {testId === "stress-level" && score > 10 && (
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <h4 className="font-medium text-orange-800">Stres Yönetimi</h4>
                      <p className="text-orange-700 text-sm mt-1">
                        Nefes egzersizleri, zaman yönetimi ve profesyonel destek faydalı olabilir.
                      </p>
                    </div>
                  )}
                  {testId === "focus-test" && score < 4 && (
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <h4 className="font-medium text-purple-800">Odaklanma Geliştirme</h4>
                      <p className="text-purple-700 text-sm mt-1">
                        Pomodoro tekniği, meditasyon ve dikkat egzersizleri konsantrasyonu artırır.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex space-x-4">
                <Link href="/discover" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Başka Test Yap
                  </Button>
                </Link>
                <Link href="/profile/mood-tracker" className="flex-1">
                  <Button className="w-full">Ruh Hali Takibi</Button>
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
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <Brain className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">PsychWell</h1>
              </Link>
            </div>
            <Link href="/discover">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Keşfet'e Dön
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold text-gray-900">{currentTest.title}</h2>
            <span className="text-sm text-gray-600">
              Soru {currentQuestion + 1} / {currentTest.questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-xl">{currentTest.questions[currentQuestion].question}</CardTitle>
            <CardDescription>Size en uygun seçeneği işaretleyin.</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup value={answers[currentQuestion] || ""} onValueChange={handleAnswerChange} className="space-y-3">
              {currentTest.questions[currentQuestion].options.map((option) => (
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

        <div className="flex justify-between mt-8 max-w-2xl mx-auto">
          <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Önceki
          </Button>
          <Button onClick={handleNext} disabled={!answers[currentQuestion]}>
            {currentQuestion === currentTest.questions.length - 1 ? "Testi Bitir" : "Sonraki"}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </main>
    </div>
  )
}
