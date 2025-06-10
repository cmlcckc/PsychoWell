"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Brain,
  ArrowLeft,
  Heart,
  Users,
  Lightbulb,
  MessageCircle,
  Calendar,
  Gift,
  Coffee,
  BookOpen,
  AlertCircle,
  CheckCircle,
  Star,
} from "lucide-react"
import Link from "next/link"

export default function PartnerSupportPage() {
  const [activeTab, setActiveTab] = useState("understanding")
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [partnerConsent, setPartnerConsent] = useState(true)

  // Sample partner cycle data (with consent)
  const partnerCycleInfo = {
    currentDay: 15,
    phase: "ovulation",
    mood: 4,
    energy: 5,
    symptoms: ["ovülasyon ağrısı"],
    nextPeriod: 13,
  }

  const cyclePhases = {
    menstrual: {
      name: "Menstrüel Faz",
      color: "bg-red-500",
      emoji: "🌙",
      description: "Dinlenme ve destek zamanı",
    },
    follicular: {
      name: "Foliküler Faz",
      color: "bg-green-500",
      emoji: "🌱",
      description: "Enerji artışı dönemi",
    },
    ovulation: {
      name: "Ovülasyon",
      color: "bg-yellow-500",
      emoji: "☀️",
      description: "En enerjik dönem",
    },
    luteal: {
      name: "Luteal Faz",
      color: "bg-purple-500",
      emoji: "🌸",
      description: "Sakinleşme zamanı",
    },
  }

  const currentPhase = cyclePhases[partnerCycleInfo.phase as keyof typeof cyclePhases]

  // Support suggestions based on cycle phase
  const getSupportSuggestions = (phase: string) => {
    const suggestions = {
      menstrual: {
        emotional: [
          "Ekstra sabırlı ve anlayışlı ol",
          "Dinleme becerilerini kullan, çözüm önerme",
          "Fiziksel yakınlık konusunda hassas davran",
          "Duygusal destek sağla, yargılama",
        ],
        practical: [
          "Sıcak su torbası veya ısı pedi hazırla",
          "Sevdiği rahatlatıcı çayları al",
          "Ev işlerinde ekstra yardım et",
          "Ağrı kesici ilaçları hatırlat",
        ],
        activities: [
          "Evde film izleme gecesi düzenle",
          "Hafif masaj öner (isterse)",
          "Rahatlatıcı müzik çal",
          "Sevdiği yemekleri hazırla",
        ],
        avoid: [
          "Yoğun fiziksel aktivite planları",
          "Stresli konuları tartışma",
          "Eleştiri veya baskı yapma",
          "Ruh halini kişisel algılama",
        ],
      },
      follicular: {
        emotional: [
          "Enerjisini destekle ve teşvik et",
          "Yeni fikirlere açık ol",
          "Pozitif yaklaşımını takdir et",
          "Sosyal aktivitelere katılımını destekle",
        ],
        practical: [
          "Birlikte spor yapmayı öner",
          "Yeni hobiler keşfetmeyi destekle",
          "Sağlıklı beslenme planları yap",
          "Enerji verici aktiviteler planla",
        ],
        activities: ["Açık hava aktiviteleri", "Yeni yerler keşfetme", "Yaratıcı projeler", "Sosyal buluşmalar"],
        avoid: [
          "Enerjisini kısıtlayıcı davranışlar",
          "Aşırı koruyucu olmak",
          "Pasif aktiviteler zorlamak",
          "Motivasyonunu kırmak",
        ],
      },
      ovulation: {
        emotional: [
          "Kendine güvenini destekle",
          "İletişim becerilerini takdir et",
          "Sosyal enerjisini anlayışla karşıla",
          "Pozitif ruh halini paylaş",
        ],
        practical: [
          "Özel anlar için plan yap",
          "Romantik jestlerde bulun",
          "Birlikte kaliteli zaman geçir",
          "Enerjisini doğru yönlendir",
        ],
        activities: ["Romantik akşam yemekleri", "Özel geziler", "Dans etme", "Derin sohbetler"],
        avoid: [
          "Enerjisini görmezden gelmek",
          "Sosyal planları iptal etmek",
          "İlgisizlik göstermek",
          "Rutine sıkışmak",
        ],
      },
      luteal: {
        emotional: [
          "Duygu değişimlerine anlayış göster",
          "Ekstra sabır ve empati göster",
          "Stres faktörlerini azalt",
          "Duygusal güvenlik sağla",
        ],
        practical: [
          "Rahatlatıcı ortam hazırla",
          "Sağlıklı atıştırmalıklar al",
          "Uyku düzenini destekle",
          "Stresli durumları üstlen",
        ],
        activities: ["Sakin aktiviteler", "Yoga veya meditasyon", "Kitap okuma", "Rahatlatıcı banyolar"],
        avoid: [
          "Büyük kararlar almaya zorlamak",
          "Stresli konuları gündeme getirmek",
          "Eleştiri yapmak",
          "Yoğun sosyal programlar",
        ],
      },
    }
    return suggestions[phase as keyof typeof suggestions]
  }

  const currentSuggestions = getSupportSuggestions(partnerCycleInfo.phase)

  const educationalContent = [
    {
      title: "Hormonal Değişimler Nasıl Çalışır?",
      description: "Menstrüel döngü boyunca hormon seviyelerindeki değişimler ve bunların ruh haline etkileri",
      readTime: "5 dk",
      category: "Bilim",
    },
    {
      title: "Etkili İletişim Teknikleri",
      description: "Döngünün farklı fazlarında nasıl daha iyi iletişim kurabileceğinizi öğrenin",
      readTime: "7 dk",
      category: "İletişim",
    },
    {
      title: "PMS ve PMDD Anlayışı",
      description: "Premenstrüel sendrom ve bozukluğu hakkında bilmeniz gerekenler",
      readTime: "6 dk",
      category: "Sağlık",
    },
    {
      title: "Destekleyici Partner Olmak",
      description: "Pratik ipuçları ve yapılacaklar listesi",
      readTime: "4 dk",
      category: "İlişkiler",
    },
  ]

  const quickTips = [
    {
      icon: Coffee,
      title: "Sıcak İçecek Hazırla",
      description: "Sevdiği çayı veya sıcak çikolatayı hazırla",
      phase: "menstrual",
    },
    {
      icon: Gift,
      title: "Küçük Sürpriz",
      description: "Sevdiği çiçek veya küçük bir hediye al",
      phase: "all",
    },
    {
      icon: MessageCircle,
      title: "Dinle ve Anla",
      description: "Çözüm önermeye çalışma, sadece dinle",
      phase: "luteal",
    },
    {
      icon: Heart,
      title: "Fiziksel Yakınlık",
      description: "Sarılma, el tutma gibi destekleyici dokunuşlar",
      phase: "all",
    },
  ]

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
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Partner Desteği</h2>
          <p className="text-gray-600">
            Partnerinin döngüsünü anlayarak daha destekleyici ve anlayışlı bir ilişki kurun.
          </p>
        </div>

        {/* Privacy and Consent Notice */}
        <Card className="mb-8 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-blue-800">
              <AlertCircle className="h-5 w-5" />
              <span>Gizlilik ve Onay</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-blue-700 text-sm">
                Bu özellik yalnızca partnerinizin açık onayı ile kullanılabilir. Tüm veriler güvenli şekilde saklanır ve
                yalnızca sizinle paylaşılır. Partneriniz istediği zaman bu paylaşımı durdurabilir.
              </p>
              <div className="flex items-center space-x-2">
                <Switch id="partner-consent" checked={partnerConsent} onCheckedChange={setPartnerConsent} />
                <Label htmlFor="partner-consent" className="text-sm text-blue-700">
                  Partnerim bu bilgilerin benimle paylaşılmasına onay verdi
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="notifications" checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
                <Label htmlFor="notifications" className="text-sm text-blue-700">
                  Destekleyici hatırlatıcılar al
                </Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {partnerConsent && (
          <>
            {/* Current Status */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-purple-600" />
                  <span>Partnerinin Mevcut Durumu</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl mb-2">{currentPhase.emoji}</div>
                    <div className="text-lg font-bold text-purple-600 mb-1">Gün {partnerCycleInfo.currentDay}</div>
                    <div className="text-sm text-gray-600">Döngü Günü</div>
                  </div>
                  <div className="text-center">
                    <div
                      className={`inline-block px-3 py-1 rounded-full text-white text-sm font-medium ${currentPhase.color}`}
                    >
                      {currentPhase.name}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{currentPhase.description}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{partnerCycleInfo.nextPeriod}</div>
                    <div className="text-sm text-gray-600">Sonraki Döngüye</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <span className="text-lg font-bold text-green-600">{partnerCycleInfo.mood}/5</span>
                      <span className="text-lg">😊</span>
                    </div>
                    <div className="text-sm text-gray-600">Ruh Hali</div>
                  </div>
                </div>

                {/* Quick Tips for Today */}
                <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                  <h4 className="font-medium text-purple-800 mb-3">Bugün İçin Hızlı İpuçları</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {quickTips
                      .filter((tip) => tip.phase === partnerCycleInfo.phase || tip.phase === "all")
                      .slice(0, 4)
                      .map((tip, index) => (
                        <div key={index} className="flex items-center space-x-3 p-2 bg-white rounded-lg">
                          <tip.icon className="h-4 w-4 text-purple-600" />
                          <div>
                            <div className="text-sm font-medium text-purple-800">{tip.title}</div>
                            <div className="text-xs text-purple-600">{tip.description}</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="understanding">Anlayış</TabsTrigger>
                <TabsTrigger value="support">Destek</TabsTrigger>
                <TabsTrigger value="education">Eğitim</TabsTrigger>
                <TabsTrigger value="calendar">Takvim</TabsTrigger>
              </TabsList>

              <TabsContent value="understanding" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Current Phase Understanding */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <div className={`w-4 h-4 rounded-full ${currentPhase.color}`} />
                        <span>{currentPhase.name} Anlayışı</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <h4 className="font-medium text-blue-800 mb-2">Bu Dönemde Neler Oluyor?</h4>
                          <p className="text-sm text-blue-700">
                            {partnerCycleInfo.phase === "ovulation" &&
                              "Ovülasyon döneminde estrojen seviyeleri zirveye çıkar. Bu, enerji artışı, pozitif ruh hali ve sosyal etkileşim isteği yaratır."}
                            {partnerCycleInfo.phase === "menstrual" &&
                              "Menstrüel fazda hormon seviyeleri düşüktür. Bu, yorgunluk, hassaslık ve dinlenme ihtiyacı yaratabilir."}
                            {partnerCycleInfo.phase === "follicular" &&
                              "Foliküler fazda estrojen yavaşça artar. Enerji ve motivasyon artışı gözlemlenir."}
                            {partnerCycleInfo.phase === "luteal" &&
                              "Luteal fazda progesteron yükselir. Bu, ruh hali değişimleri ve PMS belirtilerine neden olabilir."}
                          </p>
                        </div>

                        <div className="p-3 bg-green-50 rounded-lg">
                          <h4 className="font-medium text-green-800 mb-2">Nasıl Hissediyor Olabilir?</h4>
                          <ul className="text-sm text-green-700 space-y-1">
                            {partnerCycleInfo.phase === "ovulation" && (
                              <>
                                <li>• Kendine güvenli ve enerjik</li>
                                <li>• Sosyal ve iletişim odaklı</li>
                                <li>• Yaratıcı ve motive</li>
                                <li>• Fiziksel olarak güçlü</li>
                              </>
                            )}
                            {partnerCycleInfo.phase === "menstrual" && (
                              <>
                                <li>• Yorgun ve hassas</li>
                                <li>• Dinlenme ihtiyacı içinde</li>
                                <li>• Duygusal olarak kırılgan</li>
                                <li>• Fiziksel rahatsızlık</li>
                              </>
                            )}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Empathy Building */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Empati Geliştirme</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-3 bg-yellow-50 rounded-lg">
                          <h4 className="font-medium text-yellow-800 mb-2">Perspektif Değiştirme</h4>
                          <p className="text-sm text-yellow-700">
                            Hormonal değişimler, ruh halindeki dalgalanmaları kontrol edilemez hale getirebilir. Bu,
                            kişisel bir seçim değil, biyolojik bir süreçtir.
                          </p>
                        </div>

                        <div className="p-3 bg-purple-50 rounded-lg">
                          <h4 className="font-medium text-purple-800 mb-2">Hatırlanması Gerekenler</h4>
                          <ul className="text-sm text-purple-700 space-y-1">
                            <li>• Her kadının döngüsü farklıdır</li>
                            <li>• Belirtiler aylık değişebilir</li>
                            <li>• Destek ihtiyaçları kişiseldir</li>
                            <li>• Sabır ve anlayış en değerli hediyedir</li>
                          </ul>
                        </div>

                        <div className="p-3 bg-red-50 rounded-lg">
                          <h4 className="font-medium text-red-800 mb-2">Yaygın Yanlış Anlamalar</h4>
                          <ul className="text-sm text-red-700 space-y-1">
                            <li>• "Sadece bahane" - Değil, gerçek bir deneyim</li>
                            <li>• "Kontrol edebilir" - Hormonal değişimler güçlüdür</li>
                            <li>• "Abartıyor" - Herkesin deneyimi farklıdır</li>
                            <li>• "Geçer gider" - Destek her zaman önemlidir</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="support" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Emotional Support */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Heart className="h-5 w-5 text-red-500" />
                        <span>Duygusal Destek</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentSuggestions?.emotional.map((suggestion, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-red-600 mt-0.5" />
                            <span className="text-sm text-red-700">{suggestion}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Practical Support */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Lightbulb className="h-5 w-5 text-yellow-500" />
                        <span>Pratik Destek</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentSuggestions?.practical.map((suggestion, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                            <span className="text-sm text-yellow-700">{suggestion}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Activity Suggestions */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Star className="h-5 w-5 text-green-500" />
                        <span>Aktivite Önerileri</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentSuggestions?.activities.map((activity, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                            <span className="text-sm text-green-700">{activity}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Things to Avoid */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <AlertCircle className="h-5 w-5 text-orange-500" />
                        <span>Kaçınılması Gerekenler</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentSuggestions?.avoid.map((avoid, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
                            <AlertCircle className="h-4 w-4 text-orange-600 mt-0.5" />
                            <span className="text-sm text-orange-700">{avoid}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="education" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {educationalContent.map((content, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline">{content.category}</Badge>
                          <span className="text-xs text-gray-500">{content.readTime}</span>
                        </div>
                        <CardTitle className="text-lg">{content.title}</CardTitle>
                        <CardDescription>{content.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" className="w-full">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Oku
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="calendar" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <span>Döngü Takvimi ve Hatırlatıcılar</span>
                    </CardTitle>
                    <CardDescription>Partnerinin döngüsünü takip et ve destekleyici hatırlatıcılar al</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Upcoming Events */}
                      <div>
                        <h4 className="font-medium mb-3">Yaklaşan Önemli Günler</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                              <div>
                                <span className="font-medium text-yellow-800">Ovülasyon Sonu</span>
                                <p className="text-xs text-yellow-600">Enerji seviyesi düşmeye başlayabilir</p>
                              </div>
                            </div>
                            <span className="text-sm text-yellow-600">2 gün</span>
                          </div>

                          <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                              <div>
                                <span className="font-medium text-purple-800">Luteal Faz Başlangıcı</span>
                                <p className="text-xs text-purple-600">Ekstra anlayış gösterme zamanı</p>
                              </div>
                            </div>
                            <span className="text-sm text-purple-600">3 gün</span>
                          </div>

                          <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                              <div>
                                <span className="font-medium text-red-800">Sonraki Döngü</span>
                                <p className="text-xs text-red-600">Ekstra destek ve anlayış gerekebilir</p>
                              </div>
                            </div>
                            <span className="text-sm text-red-600">13 gün</span>
                          </div>
                        </div>
                      </div>

                      {/* Notification Settings */}
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800 mb-3">Hatırlatıcı Ayarları</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-blue-700">PMS döneminde hatırlatıcı</span>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-blue-700">Döngü başlangıcında bildirim</span>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-blue-700">Günlük destek önerileri</span>
                            <Switch defaultChecked />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </>
        )}

        {!partnerConsent && (
          <Card className="text-center py-12">
            <CardContent>
              <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">Partner Onayı Gerekli</h3>
              <p className="text-gray-600 mb-6">
                Bu özelliği kullanabilmek için partnerinizin onayına ihtiyacınız var. Gizlilik ve güven bizim için çok
                önemli.
              </p>
              <Button onClick={() => setPartnerConsent(true)}>Partner Onayını Aldım</Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
