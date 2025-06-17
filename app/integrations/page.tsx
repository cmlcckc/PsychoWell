"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, ArrowLeft, Film, BookOpen, Globe, Database, Zap, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function IntegrationsPage() {
  const integrations = [
    {
      id: "imdb",
      name: "IMDb",
      description: "Film ve dizi puanları, yorumları ve detaylı bilgiler",
      icon: Film,
      status: "active",
      category: "entertainment",
      features: [
        "Otomatik puan çekme",
        "Detaylı film bilgileri",
        "Kullanıcı yorumları",
        "Tür ve tema analizi",
        "Psikolojik içerik etiketleme",
      ],
      technical: {
        api: "IMDb API v3.0",
        rateLimit: "1000 istek/saat",
        dataFormat: "JSON",
        authentication: "API Key",
        caching: "24 saat",
      },
    },
    {
      id: "goodreads",
      name: "Goodreads",
      description: "Kitap puanları, incelemeler ve okuyucu önerileri",
      icon: BookOpen,
      status: "active",
      category: "books",
      features: [
        "Kitap puanları ve incelemeler",
        "Yazar bilgileri",
        "Benzer kitap önerileri",
        "Okuma listesi entegrasyonu",
        "Psikoloji kategorisi filtreleme",
      ],
      technical: {
        api: "Goodreads API v2.0",
        rateLimit: "500 istek/saat",
        dataFormat: "XML/JSON",
        authentication: "OAuth 2.0",
        caching: "12 saat",
      },
    },
    {
      id: "spotify",
      name: "Spotify",
      description: "Ruh haline göre müzik önerileri ve playlist oluşturma",
      icon: Zap,
      status: "planned",
      category: "music",
      features: [
        "Ruh hali bazlı playlist",
        "Meditasyon müzikleri",
        "Dinleme alışkanlıkları analizi",
        "Terapi müzikleri koleksiyonu",
        "Günlük ruh hali takibi",
      ],
      technical: {
        api: "Spotify Web API",
        rateLimit: "100 istek/dakika",
        dataFormat: "JSON",
        authentication: "OAuth 2.0",
        caching: "1 saat",
      },
    },
    {
      id: "youtube",
      name: "YouTube",
      description: "Psikoloji eğitim videoları ve meditasyon içerikleri",
      icon: Globe,
      status: "development",
      category: "education",
      features: [
        "Eğitim videoları",
        "Meditasyon rehberleri",
        "Uzman röportajları",
        "İçerik kalite filtreleme",
        "Otomatik altyazı desteği",
      ],
      technical: {
        api: "YouTube Data API v3",
        rateLimit: "10,000 istek/gün",
        dataFormat: "JSON",
        authentication: "API Key",
        caching: "6 saat",
      },
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "development":
        return "bg-yellow-100 text-yellow-800"
      case "planned":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Aktif"
      case "development":
        return "Geliştiriliyor"
      case "planned":
        return "Planlandı"
      default:
        return "Bilinmiyor"
    }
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
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Ana Sayfaya Dön
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Üçüncü Taraf Entegrasyonları</h2>
          <p className="text-gray-600">Dış platformlardan veri çekerek daha zengin öneriler ve analizler sunuyoruz.</p>
        </div>

        {/* Integration Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600 mb-1">2</div>
              <div className="text-sm text-gray-600">Aktif Entegrasyon</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600 mb-1">1</div>
              <div className="text-sm text-gray-600">Geliştiriliyor</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">1</div>
              <div className="text-sm text-gray-600">Planlandı</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600 mb-1">99.9%</div>
              <div className="text-sm text-gray-600">Uptime</div>
            </CardContent>
          </Card>
        </div>

        {/* Integrations List */}
        <div className="space-y-6">
          {integrations.map((integration) => (
            <Card key={integration.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <integration.icon className="h-6 w-6 text-gray-700" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{integration.name}</CardTitle>
                      <CardDescription>{integration.description}</CardDescription>
                    </div>
                  </div>
                  <Badge className={getStatusColor(integration.status)}>{getStatusText(integration.status)}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="features" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="features">Özellikler</TabsTrigger>
                    <TabsTrigger value="technical">Teknik Detaylar</TabsTrigger>
                  </TabsList>

                  <TabsContent value="features" className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-3">Sunulan Özellikler</h4>
                        <ul className="space-y-2">
                          {integration.features.map((feature, index) => (
                            <li key={index} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium mb-3">Kullanım Alanları</h4>
                        <div className="space-y-2">
                          {integration.id === "imdb" && (
                            <div className="text-sm text-gray-600">
                              <p>• Film önerilerinde puan ve yorum analizi</p>
                              <p>• Psikolojik tema filtreleme</p>
                              <p>• Ruh haline uygun içerik önerisi</p>
                              <p>• Kullanıcı tercih analizi</p>
                            </div>
                          )}
                          {integration.id === "goodreads" && (
                            <div className="text-sm text-gray-600">
                              <p>• Kitap önerilerinde kalite kontrolü</p>
                              <p>• Okuyucu yorumları analizi</p>
                              <p>• Psikoloji kategorisi zenginleştirme</p>
                              <p>• Okuma listesi senkronizasyonu</p>
                            </div>
                          )}
                          {integration.id === "spotify" && (
                            <div className="text-sm text-gray-600">
                              <p>• Ruh hali bazlı müzik terapi</p>
                              <p>• Meditasyon playlist'leri</p>
                              <p>• Dinleme alışkanlıkları analizi</p>
                              <p>• Günlük ruh hali korelasyonu</p>
                            </div>
                          )}
                          {integration.id === "youtube" && (
                            <div className="text-sm text-gray-600">
                              <p>• Eğitim içeriği kalite kontrolü</p>
                              <p>• Uzman onaylı video önerileri</p>
                              <p>• Meditasyon rehberleri</p>
                              <p>• Otomatik içerik kategorilendirme</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="technical" className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">API Bilgileri</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">API Versiyonu:</span>
                            <span className="font-medium">{integration.technical.api}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Rate Limit:</span>
                            <span className="font-medium">{integration.technical.rateLimit}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Veri Formatı:</span>
                            <span className="font-medium">{integration.technical.dataFormat}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Kimlik Doğrulama:</span>
                            <span className="font-medium">{integration.technical.authentication}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Cache Süresi:</span>
                            <span className="font-medium">{integration.technical.caching}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-3">Veri İşleme</h4>
                        <div className="space-y-3">
                          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <h5 className="font-medium text-blue-800 text-sm mb-1">Veri Toplama</h5>
                            <p className="text-xs text-blue-700">
                              API'den gelen veriler otomatik olarak işlenir ve kişiselleştirme için kullanılır.
                            </p>
                          </div>

                          <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                            <h5 className="font-medium text-green-800 text-sm mb-1">Kalite Kontrolü</h5>
                            <p className="text-xs text-green-700">
                              Tüm içerikler psikoloji uzmanları tarafından belirlenen kriterlere göre filtrelenir.
                            </p>
                          </div>

                          <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                            <h5 className="font-medium text-purple-800 text-sm mb-1">Gizlilik</h5>
                            <p className="text-xs text-purple-700">
                              Kişisel veriler hiçbir zaman üçüncü taraf API'lere gönderilmez.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>

                {integration.status === "active" && (
                  <div className="mt-4 flex space-x-2">
                    <Button size="sm">Ayarları Düzenle</Button>
                    <Button size="sm" variant="outline">
                      Test Et
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Development Roadmap */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="h-5 w-5 text-blue-600" />
              <span>Geliştirme Yol Haritası</span>
            </CardTitle>
            <CardDescription>Entegrasyon geliştirme süreçleri ve tahmini süreler</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div>
                  <h4 className="font-medium text-green-800">IMDb & Goodreads Entegrasyonu</h4>
                  <p className="text-sm text-green-700">Temel özellikler tamamlandı</p>
                </div>
                <Badge className="bg-green-100 text-green-800">Tamamlandı</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div>
                  <h4 className="font-medium text-yellow-800">YouTube Eğitim İçerikleri</h4>
                  <p className="text-sm text-yellow-700">API entegrasyonu ve içerik filtreleme - 2 hafta</p>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">Geliştiriliyor</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div>
                  <h4 className="font-medium text-blue-800">Spotify Müzik Terapisi</h4>
                  <p className="text-sm text-blue-700">Ruh hali analizi ve playlist oluşturma - 3 hafta</p>
                </div>
                <Badge className="bg-blue-100 text-blue-800">Planlandı</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div>
                  <h4 className="font-medium text-gray-800">Podcast Platformları</h4>
                  <p className="text-sm text-gray-700">Psikoloji podcast'leri entegrasyonu - 4 hafta</p>
                </div>
                <Badge className="bg-gray-100 text-gray-800">Araştırma</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
