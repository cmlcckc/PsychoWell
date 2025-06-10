"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Brain, ArrowLeft, Heart, TrendingUp, CalendarIcon, Plus } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import Link from "next/link"

export default function MoodTrackerPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [currentMood, setCurrentMood] = useState<number | null>(null)
  const [moodNote, setMoodNote] = useState("")
  const [showAddEntry, setShowAddEntry] = useState(false)

  const moodLabels = ["Çok Kötü", "Kötü", "Normal", "İyi", "Mükemmel"]
  const moodEmojis = ["😢", "😕", "😐", "😊", "😄"]
  const moodColors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500", "bg-blue-500"]

  // Sample mood data for the last 30 days
  const moodData = [
    { date: "2024-01-01", mood: 3, note: "Normal bir gün" },
    { date: "2024-01-02", mood: 4, note: "İş yerinde güzel bir proje tamamladım" },
    { date: "2024-01-03", mood: 2, note: "Biraz stresli hissediyorum" },
    { date: "2024-01-04", mood: 3, note: "Arkadaşlarla güzel vakit geçirdim" },
    { date: "2024-01-05", mood: 5, note: "Harika bir gün! Yeni bir hobi keşfettim" },
    { date: "2024-01-06", mood: 3, note: "Sakin bir pazar günü" },
    { date: "2024-01-07", mood: 4, note: "Meditasyon yapmaya başladım" },
    { date: "2024-01-08", mood: 3, note: "İş yoğunluğu arttı" },
    { date: "2024-01-09", mood: 4, note: "Spor yapmak iyi geldi" },
    { date: "2024-01-10", mood: 2, note: "Uyku düzenim bozuldu" },
    { date: "2024-01-11", mood: 3, note: "Kitap okumaya zaman ayırdım" },
    { date: "2024-01-12", mood: 4, note: "Ailemi ziyaret ettim" },
    { date: "2024-01-13", mood: 5, note: "Çok verimli bir gün geçirdim" },
    { date: "2024-01-14", mood: 3, note: "Rutin bir gün" },
  ]

  const chartData = moodData.map((entry) => ({
    date: new Date(entry.date).toLocaleDateString("tr-TR", { day: "2-digit", month: "2-digit" }),
    mood: entry.mood,
  }))

  const averageMood = moodData.reduce((sum, entry) => sum + entry.mood, 0) / moodData.length
  const moodTrend = moodData.slice(-7).reduce((sum, entry) => sum + entry.mood, 0) / 7

  const handleSaveMoodEntry = () => {
    if (currentMood && selectedDate) {
      // Here you would save the mood entry to your database
      console.log("Saving mood entry:", {
        date: selectedDate,
        mood: currentMood,
        note: moodNote,
      })
      setShowAddEntry(false)
      setCurrentMood(null)
      setMoodNote("")
    }
  }

  const getMoodForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    return moodData.find((entry) => entry.date === dateStr)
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
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Ruh Hali Takibi</h2>
          <p className="text-gray-600">Günlük ruh halini kaydet ve zaman içindeki değişimleri izle.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Mood Entry and Calendar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Mood Entry */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  <span>Bugün Nasıl Hissediyorsun?</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((mood) => (
                      <button
                        key={mood}
                        onClick={() => setCurrentMood(mood)}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          currentMood === mood ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="text-2xl mb-1">{moodEmojis[mood - 1]}</div>
                        <div className="text-xs text-gray-600">{moodLabels[mood - 1]}</div>
                      </button>
                    ))}
                  </div>

                  {currentMood && (
                    <div className="space-y-3">
                      <Textarea
                        placeholder="Bu ruh halinle ilgili not ekle (isteğe bağlı)..."
                        value={moodNote}
                        onChange={(e) => setMoodNote(e.target.value)}
                        rows={3}
                      />
                      <Button onClick={handleSaveMoodEntry} className="w-full">
                        <Plus className="h-4 w-4 mr-2" />
                        Ruh Hali Kaydını Kaydet
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CalendarIcon className="h-5 w-5 text-blue-600" />
                  <span>Ruh Hali Takvimi</span>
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
                      const moodEntry = getMoodForDate(date)
                      return (
                        <div className="relative">
                          <button {...props} />
                          {moodEntry && (
                            <div
                              className={`absolute bottom-0 right-0 w-2 h-2 rounded-full ${moodColors[moodEntry.mood - 1]}`}
                            />
                          )}
                        </div>
                      )
                    },
                  }}
                />
                <div className="mt-4 text-sm text-gray-600">
                  <p>Renkli noktalar geçmiş ruh hali kayıtlarını gösterir</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts and Analytics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mood Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span>Ruh Hali Trendi</span>
                </CardTitle>
                <CardDescription>Son 14 günlük ruh hali değişimlerin</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[1, 5]} />
                      <Tooltip
                        formatter={(value: any) => [moodLabels[value - 1], "Ruh Hali"]}
                        labelFormatter={(label) => `Tarih: ${label}`}
                      />
                      <Line
                        type="monotone"
                        dataKey="mood"
                        stroke="#3B82F6"
                        strokeWidth={3}
                        dot={{ fill: "#3B82F6", strokeWidth: 2, r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Mood Statistics */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Ruh Hali İstatistikleri</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Ortalama Ruh Hali</span>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{averageMood.toFixed(1)}/5</span>
                        <span className="text-2xl">{moodEmojis[Math.round(averageMood) - 1]}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Bu Hafta Ortalama</span>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{moodTrend.toFixed(1)}/5</span>
                        <Badge variant={moodTrend > averageMood ? "default" : "secondary"}>
                          {moodTrend > averageMood ? "↗ Yükseliş" : "→ Stabil"}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Toplam Kayıt</span>
                      <span className="font-medium">{moodData.length} gün</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">En İyi Gün</span>
                      <span className="font-medium">
                        {new Date(
                          moodData.find((entry) => entry.mood === Math.max(...moodData.map((e) => e.mood)))?.date || "",
                        ).toLocaleDateString("tr-TR")}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Ruh Hali Dağılımı</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map((mood) => {
                      const count = moodData.filter((entry) => entry.mood === mood).length
                      const percentage = (count / moodData.length) * 100

                      return (
                        <div key={mood} className="space-y-1">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">{moodEmojis[mood - 1]}</span>
                              <span className="text-sm">{moodLabels[mood - 1]}</span>
                            </div>
                            <span className="text-sm font-medium">{count} gün</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${moodColors[mood - 1]}`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Entries */}
            <Card>
              <CardHeader>
                <CardTitle>Son Kayıtlar</CardTitle>
                <CardDescription>Son ruh hali kayıtların ve notların</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {moodData
                    .slice()
                    .reverse()
                    .slice(0, 10)
                    .map((entry, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl">{moodEmojis[entry.mood - 1]}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium">{moodLabels[entry.mood - 1]}</span>
                            <span className="text-sm text-gray-500">
                              {new Date(entry.date).toLocaleDateString("tr-TR")}
                            </span>
                          </div>
                          {entry.note && <p className="text-sm text-gray-600">{entry.note}</p>}
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
