"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, TrendingUp, BarChart3, Calendar, Target, Download, Share } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import Link from "next/link"

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d")
  const [selectedMetric, setSelectedMetric] = useState("all")

  // Sample data for charts - Türkçe içerik
  const moodTrendData = [
    { date: "01/01", mood: 3.2, stress: 6.5, happiness: 7.1 },
    { date: "08/01", mood: 3.8, stress: 5.8, happiness: 7.5 },
    { date: "15/01", mood: 4.1, stress: 5.2, happiness: 7.8 },
    { date: "22/01", mood: 3.9, stress: 5.9, happiness: 7.3 },
    { date: "29/01", mood: 4.3, stress: 4.8, happiness: 8.1 },
    { date: "05/02", mood: 4.0, stress: 5.1, happiness: 7.9 },
    { date: "12/02", mood: 4.2, stress: 4.9, happiness: 8.0 },
  ]

  const testScoresData = [
    { test: "Stres", score: 65, category: "Orta" },
    { test: "Kaygı", score: 45, category: "Düşük" },
    { test: "Mutluluk", score: 78, category: "Yüksek" },
    { test: "Uyku", score: 60, category: "Orta" },
    { test: "Duygusal Zeka", score: 82, category: "Yüksek" },
  ]

  const activityData = [
    { name: "Tamamlanan Testler", value: 12, color: "#3B82F6" },
    { name: "Öğrenme Modülleri", value: 8, color: "#10B981" },
    { name: "Puanlanan Kitaplar", value: 8, color: "#F59E0B" },
    { name: "İzlenen Filmler", value: 15, color: "#8B5CF6" },
  ]

  const radarData = [
    { subject: "Duygusal Zeka", A: 82, fullMark: 100 },
    { subject: "Stres Yönetimi", A: 65, fullMark: 100 },
    { subject: "Sosyal Beceriler", A: 75, fullMark: 100 },
    { subject: "Öz Farkındalık", A: 88, fullMark: 100 },
    { subject: "Dayanıklılık", A: 70, fullMark: 100 },
    { subject: "Farkındalık", A: 85, fullMark: 100 },
  ]

  const correlationData = [
    { factor: "Egzersiz", correlation: 0.72, impact: "Yüksek" },
    { factor: "Uyku Kalitesi", correlation: 0.68, impact: "Yüksek" },
    { factor: "Sosyal Etkileşim", correlation: 0.54, impact: "Orta" },
    { factor: "İş Stresi", correlation: -0.61, impact: "Yüksek" },
    { factor: "Ekran Süresi", correlation: -0.43, impact: "Orta" },
    { factor: "Meditasyon", correlation: 0.59, impact: "Orta" },
  ]

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EF4444", "#06B6D4"]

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
            <nav className="hidden md:flex space-x-8">
              <Link href="/profile" className="text-gray-600 hover:text-blue-600 transition-colors">
                Profil
              </Link>
              <Link href="/tests" className="text-gray-600 hover:text-blue-600 transition-colors">
                Testler
              </Link>
              <Link href="/learn" className="text-gray-600 hover:text-blue-600 transition-colors">
                Öğren
              </Link>
              <Link href="/discover" className="text-gray-600 hover:text-blue-600 transition-colors">
                Keşfet
              </Link>
              <Link href="/recommendations" className="text-gray-600 hover:text-blue-600 transition-colors">
                Öneriler
              </Link>
              <Link href="/analytics" className="text-blue-600 font-medium">
                Analitik
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Analitik Paneli</h2>
              <p className="text-gray-600">Psikolojik sağlığın ve ilerlemen hakkında detaylı içgörüler.</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Dışa Aktar
              </Button>
              <Button variant="outline" size="sm">
                <Share className="h-4 w-4 mr-2" />
                Paylaş
              </Button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Zaman aralığı seç" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Son 7 gün</SelectItem>
              <SelectItem value="30d">Son 30 gün</SelectItem>
              <SelectItem value="90d">Son 3 ay</SelectItem>
              <SelectItem value="1y">Son yıl</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedMetric} onValueChange={setSelectedMetric}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Metrik seç" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tüm Metrikler</SelectItem>
              <SelectItem value="mood">Ruh Hali</SelectItem>
              <SelectItem value="stress">Stres</SelectItem>
              <SelectItem value="happiness">Mutluluk</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-blue-600">4.2</p>
                  <p className="text-sm text-gray-600">Ort. Ruh Hali</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
              <div className="flex items-center mt-2">
                <Badge variant="secondary" className="text-xs">
                  +0.3 bu hafta
                </Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-green-600">78%</p>
                  <p className="text-sm text-gray-600">Mutluluk</p>
                </div>
                <Target className="h-8 w-8 text-green-600" />
              </div>
              <div className="flex items-center mt-2">
                <Badge variant="secondary" className="text-xs">
                  +5% bu ay
                </Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-orange-600">52</p>
                  <p className="text-sm text-gray-600">Stres Seviyesi</p>
                </div>
                <BarChart3 className="h-8 w-8 text-orange-600" />
              </div>
              <div className="flex items-center mt-2">
                <Badge variant="secondary" className="text-xs">
                  -8 bu hafta
                </Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-purple-600">45</p>
                  <p className="text-sm text-gray-600">Aktif Günler</p>
                </div>
                <Calendar className="h-8 w-8 text-purple-600" />
              </div>
              <div className="flex items-center mt-2">
                <Badge variant="secondary" className="text-xs">
                  Seri: 7 gün
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Tabs */}
        <Tabs defaultValue="trends" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="trends">Trendler</TabsTrigger>
            <TabsTrigger value="tests">Test Sonuçları</TabsTrigger>
            <TabsTrigger value="activity">Aktivite</TabsTrigger>
            <TabsTrigger value="insights">İçgörüler</TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Ruh Hali ve İyi Oluş Trendleri</CardTitle>
                <CardDescription>Zaman içinde duygusal durumunu takip et</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={moodTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="mood" stroke="#3B82F6" strokeWidth={2} name="Ruh Hali" />
                      <Line type="monotone" dataKey="stress" stroke="#EF4444" strokeWidth={2} name="Stres" />
                      <Line type="monotone" dataKey="happiness" stroke="#10B981" strokeWidth={2} name="Mutluluk" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tests" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Son Test Puanları</CardTitle>
                  <CardDescription>En son değerlendirme sonuçların</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={testScoresData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="test" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="score" fill="#3B82F6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Psikolojik Profil</CardTitle>
                  <CardDescription>Farklı alanlardaki güçlü yönlerin</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} />
                        <Radar name="Puan" dataKey="A" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Aktivite Dağılımı</CardTitle>
                  <CardDescription>Platformda zamanını nasıl geçiriyorsun</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={activityData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {activityData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Haftalık Aktivite</CardTitle>
                  <CardDescription>Hafta boyunca katılım düzenin</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"].map((day, index) => {
                      const activity = Math.floor(Math.random() * 100) + 20
                      return (
                        <div key={day} className="flex items-center justify-between">
                          <span className="text-sm font-medium w-20">{day}</span>
                          <div className="flex-1 mx-4">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${activity}%` }}></div>
                            </div>
                          </div>
                          <span className="text-sm text-gray-600 w-12">{activity}%</span>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Korelasyon Analizi</CardTitle>
                  <CardDescription>İyi oluşunu etkileyen faktörler</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {correlationData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium">{item.factor}</span>
                            <Badge variant={item.impact === "Yüksek" ? "default" : "secondary"}>{item.impact}</Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${item.correlation > 0 ? "bg-green-500" : "bg-red-500"}`}
                                style={{ width: `${Math.abs(item.correlation) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">
                              {item.correlation > 0 ? "+" : ""}
                              {item.correlation}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI İçgörüleri</CardTitle>
                  <CardDescription>Verilerine dayalı kişiselleştirilmiş öneriler</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-medium text-blue-800 mb-2">Ruh Hali Deseni</h4>
                      <p className="text-sm text-blue-700">
                        Ruh halin hafta sonları ve egzersiz seanslarından sonra iyileşme eğiliminde. Hafta içi daha
                        fazla fiziksel aktivite planlamayı düşün.
                      </p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-medium text-green-800 mb-2">Stres Yönetimi</h4>
                      <p className="text-sm text-green-700">
                        Farkındalık uygulamalarına başladığından beri stres seviyen %15 azaldı. Günlük meditasyona devam
                        et.
                      </p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <h4 className="font-medium text-orange-800 mb-2">Uyku Etkisi</h4>
                      <p className="text-sm text-orange-700">
                        Kötü uyku kalitesi yüksek stresle ilişkili. Genel sağlığın için uyku hijyenini iyileştirmeye
                        odaklan.
                      </p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <h4 className="font-medium text-purple-800 mb-2">Öğrenme İlerlemesi</h4>
                      <p className="text-sm text-purple-700">
                        Öğrenme modüllerinin %68'ini tamamladın. Duygusal zeka kursunu bitirmek EQ puanlarını
                        artırabilir.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
