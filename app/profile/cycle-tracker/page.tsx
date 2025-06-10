"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Brain,
  ArrowLeft,
  Heart,
  CalendarIcon,
  Plus,
  Moon,
  Flower,
  Droplets,
  Activity,
  AlertCircle,
  Lightbulb,
  Target,
} from "lucide-react"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"
import Link from "next/link"

export default function CycleTrackerPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [currentSymptoms, setCurrentSymptoms] = useState<string[]>([])
  const [currentMood, setCurrentMood] = useState<number | null>(null)
  const [currentFlow, setCurrentFlow] = useState<string>("")
  const [notes, setNotes] = useState("")
  const [activeTab, setActiveTab] = useState("calendar")

  // Cycle phases
  const cyclePhases = {
    menstrual: { name: "Menstrüel Faz", color: "bg-red-500", days: [1, 2, 3, 4, 5] },
    follicular: { name: "Foliküler Faz", color: "bg-green-500", days: [6, 7, 8, 9, 10, 11, 12, 13] },
    ovulation: { name: "Ovülasyon", color: "bg-yellow-500", days: [14, 15] },
    luteal: { name: "Luteal Faz", color: "bg-purple-500", days: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28] },
  }

  // Sample cycle data
  const cycleData = [
    {
      date: "2024-01-01",
      day: 1,
      phase: "menstrual",
      mood: 2,
      energy: 3,
      flow: "heavy",
      symptoms: ["kramp", "yorgunluk"],
      notes: "Ağır kanama, karın ağrısı",
    },
    {
      date: "2024-01-02",
      day: 2,
      phase: "menstrual",
      mood: 2,
      energy: 2,
      flow: "heavy",
      symptoms: ["kramp", "baş ağrısı"],
      notes: "Daha iyi hissediyorum",
    },
    {
      date: "2024-01-08",
      day: 8,
      phase: "follicular",
      mood: 4,
      energy: 4,
      flow: "none",
      symptoms: [],
      notes: "Enerjim yüksek",
    },
    {
      date: "2024-01-14",
      day: 14,
      phase: "ovulation",
      mood: 5,
      energy: 5,
      flow: "none",
      symptoms: ["ovülasyon ağrısı"],
      notes: "Kendimi harika hissediyorum",
    },
    {
      date: "2024-01-20",
      day: 20,
      phase: "luteal",
      mood: 3,
      energy: 3,
      flow: "none",
      symptoms: ["şişkinlik"],
      notes: "Biraz gergin",
    },
    {
      date: "2024-01-25",
      day: 25,
      phase: "luteal",
      mood: 2,
      energy: 2,
      flow: "none",
      symptoms: ["PMS", "hassaslık", "iştah artışı"],
      notes: "PMS belirtileri başladı",
    },
  ]

  // Chart data for mood and energy correlation
  const chartData = cycleData.map((entry) => ({
    day: entry.day,
    mood: entry.mood,
    energy: entry.energy,
    phase: entry.phase,
  }))

  // Symptoms list
  const symptomsList = [
    "Kramp",
    "Baş ağrısı",
    "Yorgunluk",
    "Şişkinlik",
    "Hassaslık",
    "PMS",
    "Ovülasyon ağrısı",
    "Mide bulantısı",
    "İştah artışı",
    "Uykusuzluk",
    "Gerginlik",
    "Depresif hisler",
    "Konsantrasyon zorluğu",
  ]

  const flowTypes = [
    { value: "none", label: "Yok", color: "bg-gray-200" },
    { value: "spotting", label: "Lekelenme", color: "bg-pink-200" },
    { value: "light", label: "Hafif", color: "bg-red-300" },
    { value: "medium", label: "Orta", color: "bg-red-500" },
    { value: "heavy", label: "Ağır", color: "bg-red-700" },
  ]

  const moodLabels = ["Çok Kötü", "Kötü", "Normal", "İyi", "Mükemmel"]
  const moodEmojis = ["😢", "😕", "😐", "😊", "😄"]

  // Calculate current cycle day and phase
  const getCurrentCycleInfo = () => {
    const lastPeriod = new Date("2024-01-01") // This would come from user data
    const today = new Date()
    const daysDiff = Math.floor((today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24))
    const cycleDay = (daysDiff % 28) + 1

    let currentPhase = "menstrual"
    if (cycleDay >= 6 && cycleDay <= 13) currentPhase = "follicular"
    else if (cycleDay >= 14 && cycleDay <= 15) currentPhase = "ovulation"
    else if (cycleDay >= 16) currentPhase = "luteal"

    return { cycleDay, currentPhase }
  }

  const { cycleDay, currentPhase } = getCurrentCycleInfo()

  // Get phase-specific recommendations
  const getPhaseRecommendations = (phase: string) => {
    const recommendations = {
      menstrual: {
        mood: "Bu dönemde kendinize karşı nazik olun. Dinlenmeye öncelik verin.",
        nutrition: "Demir açısından zengin besinler tüketin. Bol su için.",
        exercise: "Hafif yoga veya yürüyüş yapın. Ağır egzersizlerden kaçının.",
        selfcare: "Sıcak banyo alın, meditasyon yapın, sevdiğiniz kitabı okuyun.",
      },
      follicular: {
        mood: "Enerjiniz yükseliyor! Yeni projelere başlamak için ideal zaman.",
        nutrition: "Protein ve karmaşık karbonhidratları artırın.",
        exercise: "Kardio ve güç antrenmanları için mükemmel dönem.",
        selfcare: "Sosyal aktivitelere katılın, yaratıcı projeler üstlenin.",
      },
      ovulation: {
        mood: "En enerjik döneminizdeyiz! Sosyal aktiviteler için ideal.",
        nutrition: "Antioksidan açısından zengin meyve ve sebzeler tüketin.",
        exercise: "Yoğun antrenmanlar yapabilirsiniz.",
        selfcare: "İletişim kurma, önemli konuşmalar için ideal zaman.",
      },
      luteal: {
        mood: "Sakinleşme zamanı. Kendinizi zorlamayın.",
        nutrition: "Magnezyum ve B vitamini açısından zengin besinler.",
        exercise: "Pilates, yoga gibi sakin egzersizler tercih edin.",
        selfcare: "Erken uyuyun, stresli durumlardan kaçının.",
      },
    }
    return recommendations[phase as keyof typeof recommendations]
  }

  const currentRecommendations = getPhaseRecommendations(currentPhase)

  const handleSaveEntry = () => {
    if (selectedDate) {
      console.log("Saving cycle entry:", {
        date: selectedDate,
        mood: currentMood,
        flow: currentFlow,
        symptoms: currentSymptoms,
        notes: notes,
      })
      // Reset form
      setCurrentMood(null)
      setCurrentFlow("")
      setCurrentSymptoms([])
      setNotes("")
    }
  }

  const toggleSymptom = (symptom: string) => {
    setCurrentSymptoms((prev) => (prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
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
            <Link href="/profile">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Profile Dön
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Regl Döngüsü Takibi</h2>
          <p className="text-gray-600">
            Döngünü takip et, ruh halinle ilişkisini keşfet ve kişiselleştirilmiş öneriler al.
          </p>
        </div>

        {/* Current Cycle Status */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Flower className="h-5 w-5 text-pink-600" />
              <span>Mevcut Döngü Durumu</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600 mb-1">{cycleDay}</div>
                <div className="text-sm text-gray-600">Döngü Günü</div>
              </div>
              <div className="text-center">
                <div
                  className={`inline-block px-3 py-1 rounded-full text-white text-sm font-medium ${cyclePhases[currentPhase as keyof typeof cyclePhases].color}`}
                >
                  {cyclePhases[currentPhase as keyof typeof cyclePhases].name}
                </div>
                <div className="text-sm text-gray-600 mt-1">Mevcut Faz</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">{28 - cycleDay > 0 ? 28 - cycleDay : 0}</div>
                <div className="text-sm text-gray-600">Sonraki Döngüye</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{Math.abs(14 - cycleDay)}</div>
                <div className="text-sm text-gray-600">{cycleDay < 14 ? "Ovülasyona" : "Ovülasyondan"}</div>
              </div>
            </div>

            {/* Cycle Progress */}
            <div className="mt-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Döngü İlerlemesi</span>
                <span>{Math.round((cycleDay / 28) * 100)}%</span>
              </div>
              <Progress value={(cycleDay / 28) * 100} className="h-3" />
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="calendar">Takvim</TabsTrigger>
            <TabsTrigger value="tracking">Takip</TabsTrigger>
            <TabsTrigger value="analysis">Analiz</TabsTrigger>
            <TabsTrigger value="recommendations">Öneriler</TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Calendar */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CalendarIcon className="h-5 w-5 text-pink-600" />
                    <span>Döngü Takvimi</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                    components={{
                      Day: ({ date, ...props }) => {
                        const entry = cycleData.find((e) => new Date(e.date).toDateString() === date.toDateString())
                        return (
                          <div className="relative">
                            <button {...props} />
                            {entry && (
                              <div className="absolute bottom-0 right-0 flex space-x-1">
                                <div
                                  className={`w-2 h-2 rounded-full ${cyclePhases[entry.phase as keyof typeof cyclePhases].color}`}
                                />
                                {entry.flow !== "none" && <div className="w-2 h-2 rounded-full bg-red-500" />}
                              </div>
                            )}
                          </div>
                        )
                      },
                    }}
                  />

                  {/* Legend */}
                  <div className="mt-4 space-y-2">
                    <h4 className="font-medium text-sm">Faz Renkleri:</h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {Object.entries(cyclePhases).map(([key, phase]) => (
                        <div key={key} className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${phase.color}`} />
                          <span>{phase.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Daily Entry Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Plus className="h-5 w-5 text-green-600" />
                    <span>Günlük Kayıt</span>
                  </CardTitle>
                  <CardDescription>{selectedDate?.toLocaleDateString("tr-TR")} için bilgilerini kaydet</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Mood Selection */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Ruh Hali</label>
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5].map((mood) => (
                        <button
                          key={mood}
                          onClick={() => setCurrentMood(mood)}
                          className={`p-2 rounded-lg border-2 transition-all ${
                            currentMood === mood ? "border-pink-500 bg-pink-50" : "border-gray-200"
                          }`}
                        >
                          <div className="text-xl mb-1">{moodEmojis[mood - 1]}</div>
                          <div className="text-xs text-gray-600">{moodLabels[mood - 1]}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Flow Selection */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Kanama Durumu</label>
                    <Select value={currentFlow} onValueChange={setCurrentFlow}>
                      <SelectTrigger>
                        <SelectValue placeholder="Kanama durumunu seç" />
                      </SelectTrigger>
                      <SelectContent>
                        {flowTypes.map((flow) => (
                          <SelectItem key={flow.value} value={flow.value}>
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded-full ${flow.color}`} />
                              <span>{flow.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Symptoms */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Belirtiler</label>
                    <div className="grid grid-cols-2 gap-2">
                      {symptomsList.map((symptom) => (
                        <button
                          key={symptom}
                          onClick={() => toggleSymptom(symptom)}
                          className={`p-2 text-xs rounded-lg border transition-all ${
                            currentSymptoms.includes(symptom)
                              ? "border-pink-500 bg-pink-50 text-pink-700"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {symptom}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Notlar</label>
                    <Textarea
                      placeholder="Bugün nasıl hissediyorsun? Özel notlar..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <Button onClick={handleSaveEntry} className="w-full">
                    Kaydet
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tracking" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Recent Entries */}
              <Card>
                <CardHeader>
                  <CardTitle>Son Kayıtlar</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {cycleData
                      .slice()
                      .reverse()
                      .map((entry, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <div
                                className={`w-3 h-3 rounded-full ${cyclePhases[entry.phase as keyof typeof cyclePhases].color}`}
                              />
                              <span className="font-medium">Gün {entry.day}</span>
                              <Badge variant="outline" className="text-xs">
                                {cyclePhases[entry.phase as keyof typeof cyclePhases].name}
                              </Badge>
                            </div>
                            <span className="text-sm text-gray-500">
                              {new Date(entry.date).toLocaleDateString("tr-TR")}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center space-x-1">
                              <span>Ruh Hali:</span>
                              <span>{moodEmojis[entry.mood - 1]}</span>
                            </div>
                            {entry.flow !== "none" && (
                              <div className="flex items-center space-x-1">
                                <Droplets className="h-3 w-3 text-red-500" />
                                <span>{flowTypes.find((f) => f.value === entry.flow)?.label}</span>
                              </div>
                            )}
                          </div>
                          {entry.symptoms.length > 0 && (
                            <div className="mt-2">
                              <div className="flex flex-wrap gap-1">
                                {entry.symptoms.map((symptom, i) => (
                                  <Badge key={i} variant="secondary" className="text-xs">
                                    {symptom}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          {entry.notes && <p className="text-sm text-gray-600 mt-2">{entry.notes}</p>}
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Cycle Statistics */}
              <Card>
                <CardHeader>
                  <CardTitle>Döngü İstatistikleri</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Ortalama Döngü Süresi</span>
                      <span className="font-medium">28 gün</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Ortalama Kanama Süresi</span>
                      <span className="font-medium">5 gün</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Son Döngü</span>
                      <span className="font-medium">01.01.2024</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Sonraki Tahmini</span>
                      <span className="font-medium">29.01.2024</span>
                    </div>

                    <div className="pt-4 border-t">
                      <h4 className="font-medium mb-3">En Sık Belirtiler</h4>
                      <div className="space-y-2">
                        {["Kramp", "Yorgunluk", "PMS", "Şişkinlik"].map((symptom, index) => {
                          const percentage = [85, 70, 60, 45][index]
                          return (
                            <div key={symptom} className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span>{symptom}</span>
                                <span>{percentage}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-pink-500 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            {/* Mood and Energy Correlation */}
            <Card>
              <CardHeader>
                <CardTitle>Ruh Hali ve Enerji Korelasyonu</CardTitle>
                <CardDescription>Döngü boyunca ruh hali ve enerji seviyelerindeki değişimler</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis domain={[1, 5]} />
                      <Tooltip
                        formatter={(value: any, name: string) => [value, name === "mood" ? "Ruh Hali" : "Enerji"]}
                        labelFormatter={(label) => `Döngü Günü: ${label}`}
                      />
                      <Area
                        type="monotone"
                        dataKey="mood"
                        stackId="1"
                        stroke="#EC4899"
                        fill="#EC4899"
                        fillOpacity={0.3}
                        name="mood"
                      />
                      <Area
                        type="monotone"
                        dataKey="energy"
                        stackId="2"
                        stroke="#8B5CF6"
                        fill="#8B5CF6"
                        fillOpacity={0.3}
                        name="energy"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Phase Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Faz Analizi</CardTitle>
                  <CardDescription>Her fazdaki ortalama ruh hali durumun</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(cyclePhases).map(([key, phase]) => {
                      const phaseData = cycleData.filter((entry) => entry.phase === key)
                      const avgMood =
                        phaseData.length > 0
                          ? phaseData.reduce((sum, entry) => sum + entry.mood, 0) / phaseData.length
                          : 0

                      return (
                        <div key={key} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded-full ${phase.color}`} />
                              <span className="font-medium">{phase.name}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <span className="text-sm">{avgMood.toFixed(1)}/5</span>
                              <span className="text-lg">{moodEmojis[Math.round(avgMood) - 1] || "😐"}</span>
                            </div>
                          </div>
                          <Progress value={(avgMood / 5) * 100} className="h-2" />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Insights */}
              <Card>
                <CardHeader>
                  <CardTitle>Kişisel İçgörüler</CardTitle>
                  <CardDescription>Verilerine dayalı özel analizler</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start space-x-2">
                        <Lightbulb className="h-4 w-4 text-blue-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-blue-800 text-sm">En İyi Dönem</h4>
                          <p className="text-xs text-blue-700">
                            Ovülasyon döneminde en yüksek enerji ve ruh haline sahipsin. Bu dönemde önemli kararlar
                            alabilirsin.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex items-start space-x-2">
                        <AlertCircle className="h-4 w-4 text-orange-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-orange-800 text-sm">Dikkat Edilmesi Gerekenler</h4>
                          <p className="text-xs text-orange-700">
                            Luteal fazda ruh halinde düşüş gözlemleniyor. Bu dönemde kendine daha fazla zaman ayır.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-start space-x-2">
                        <Target className="h-4 w-4 text-green-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-green-800 text-sm">Öneriler</h4>
                          <p className="text-xs text-green-700">
                            Menstrüel fazda yoga ve meditasyon yaparak ruh halini iyileştirebilirsin.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-6">
            {/* Current Phase Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div
                    className={`w-4 h-4 rounded-full ${cyclePhases[currentPhase as keyof typeof cyclePhases].color}`}
                  />
                  <span>{cyclePhases[currentPhase as keyof typeof cyclePhases].name} Önerileri</span>
                </CardTitle>
                <CardDescription>Mevcut fazın için özel öneriler</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-pink-50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Heart className="h-4 w-4 text-pink-600" />
                        <h4 className="font-medium text-pink-800">Ruh Hali</h4>
                      </div>
                      <p className="text-sm text-pink-700">{currentRecommendations?.mood}</p>
                    </div>

                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Activity className="h-4 w-4 text-green-600" />
                        <h4 className="font-medium text-green-800">Egzersiz</h4>
                      </div>
                      <p className="text-sm text-green-700">{currentRecommendations?.exercise}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Droplets className="h-4 w-4 text-orange-600" />
                        <h4 className="font-medium text-orange-800">Beslenme</h4>
                      </div>
                      <p className="text-sm text-orange-700">{currentRecommendations?.nutrition}</p>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Moon className="h-4 w-4 text-purple-600" />
                        <h4 className="font-medium text-purple-800">Öz Bakım</h4>
                      </div>
                      <p className="text-sm text-purple-700">{currentRecommendations?.selfcare}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Phase-by-Phase Guide */}
            <Card>
              <CardHeader>
                <CardTitle>Döngü Rehberi</CardTitle>
                <CardDescription>Her faz için detaylı bilgiler ve öneriler</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(cyclePhases).map(([key, phase]) => {
                    const recommendations = getPhaseRecommendations(key)
                    return (
                      <div key={key} className="border rounded-lg p-4">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className={`w-4 h-4 rounded-full ${phase.color}`} />
                          <h3 className="font-medium">{phase.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {phase.days[0]}-{phase.days[phase.days.length - 1]} günler
                          </Badge>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <h4 className="font-medium text-gray-800 mb-1">Ruh Hali & Enerji</h4>
                            <p className="text-gray-600 mb-3">{recommendations?.mood}</p>

                            <h4 className="font-medium text-gray-800 mb-1">Beslenme</h4>
                            <p className="text-gray-600">{recommendations?.nutrition}</p>
                          </div>

                          <div>
                            <h4 className="font-medium text-gray-800 mb-1">Egzersiz</h4>
                            <p className="text-gray-600 mb-3">{recommendations?.exercise}</p>

                            <h4 className="font-medium text-gray-800 mb-1">Öz Bakım</h4>
                            <p className="text-gray-600">{recommendations?.selfcare}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
