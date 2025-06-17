"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, ArrowLeft, Shield, Lock, Eye, UserCheck, Database } from "lucide-react"
import Link from "next/link"

export default function PrivacyPage() {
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

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Gizlilik ve Veri Güvenliği</h2>
          <p className="text-gray-600">
            Kişisel verilerinizin güvenliği bizim için en önemli önceliktir. İşte verilerinizi nasıl koruduğumuz.
          </p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Genel Bakış</TabsTrigger>
            <TabsTrigger value="data-collection">Veri Toplama</TabsTrigger>
            <TabsTrigger value="security">Güvenlik</TabsTrigger>
            <TabsTrigger value="rights">Haklarınız</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  <span>Gizlilik İlkelerimiz</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <Lock className="h-4 w-4 text-green-600" />
                      <h4 className="font-medium text-green-800">Şeffaflık</h4>
                    </div>
                    <p className="text-sm text-green-700">
                      Hangi verileri topladığımızı, neden topladığımızı ve nasıl kullandığımızı açık bir şekilde
                      belirtiyoruz.
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <UserCheck className="h-4 w-4 text-blue-600" />
                      <h4 className="font-medium text-blue-800">Kontrol</h4>
                    </div>
                    <p className="text-sm text-blue-700">
                      Verileriniz üzerinde tam kontrole sahipsiniz. İstediğiniz zaman görüntüleyebilir, düzenleyebilir
                      veya silebilirsiniz.
                    </p>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <Database className="h-4 w-4 text-purple-600" />
                      <h4 className="font-medium text-purple-800">Minimalizm</h4>
                    </div>
                    <p className="text-sm text-purple-700">
                      Sadece hizmetimizi sunmak için gerekli olan minimum veriyi topluyoruz.
                    </p>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <Eye className="h-4 w-4 text-orange-600" />
                      <h4 className="font-medium text-orange-800">Gizlilik</h4>
                    </div>
                    <p className="text-sm text-orange-700">
                      Kişisel verilerinizi hiçbir zaman üçüncü taraflarla paylaşmıyoruz veya satmıyoruz.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Özel Özellikler için Gizlilik</CardTitle>
                <CardDescription>Hassas özelliklerimiz için ek güvenlik önlemleri</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-pink-50 rounded-lg border border-pink-200">
                  <h4 className="font-medium text-pink-800 mb-2">🌸 Regl Döngüsü Takibi</h4>
                  <ul className="text-sm text-pink-700 space-y-1">
                    <li>• Tamamen isteğe bağlı - istediğiniz zaman açıp kapatabilirsiniz</li>
                    <li>• Veriler cihazınızda şifrelenerek saklanır</li>
                    <li>• Partner paylaşımı sadece açık onayınızla gerçekleşir</li>
                    <li>• İstediğiniz zaman tüm verileri silebilirsiniz</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-800 mb-2">🧠 Psikolojik Değerlendirmeler</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Test sonuçları anonim olarak saklanır</li>
                    <li>• Kişisel kimlik bilgileriyle ilişkilendirilmez</li>
                    <li>• Sadece genel istatistikler için kullanılır</li>
                    <li>• Profesyonel destek gerektiğinde yönlendirme yapılır</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data-collection" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Hangi Verileri Topluyoruz?</CardTitle>
                <CardDescription>Topladığımız veri türleri ve kullanım amaçları</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-3">Zorunlu Veriler</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">E-posta adresi</span>
                        <Badge variant="outline">Hesap oluşturma</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">Şifre (şifrelenmiş)</span>
                        <Badge variant="outline">Güvenlik</Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">İsteğe Bağlı Veriler</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">Yaş aralığı</span>
                        <Badge variant="secondary">Kişiselleştirme</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">İlgi alanları</span>
                        <Badge variant="secondary">Öneriler</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">Ruh hali kayıtları</span>
                        <Badge variant="secondary">Analiz</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">Döngü bilgileri</span>
                        <Badge variant="secondary">Takip (İsteğe bağlı)</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Güvenlik Önlemlerimiz</CardTitle>
                <CardDescription>Verilerinizi korumak için aldığımız teknik önlemler</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">🔐 Şifreleme</h4>
                      <p className="text-sm text-gray-600">
                        Tüm veriler AES-256 şifreleme ile korunur. Hassas veriler ek katmanlı şifreleme ile saklanır.
                      </p>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">🛡️ Güvenli Sunucular</h4>
                      <p className="text-sm text-gray-600">
                        Verileriniz ISO 27001 sertifikalı veri merkezlerinde saklanır.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">🔒 Erişim Kontrolü</h4>
                      <p className="text-sm text-gray-600">
                        Verilerinize sadece yetkili personel, gerekli durumlarda erişebilir.
                      </p>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">📱 Cihaz Güvenliği</h4>
                      <p className="text-sm text-gray-600">
                        Hassas veriler mümkün olduğunca cihazınızda yerel olarak saklanır.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rights" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Veri Haklarınız</CardTitle>
                <CardDescription>KVKK ve GDPR kapsamında sahip olduğunuz haklar</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-800 mb-2">📋 Bilgi Alma Hakkı</h4>
                    <p className="text-sm text-blue-700">
                      Hangi verilerinizin işlendiğini öğrenme ve kopyasını alma hakkınız vardır.
                    </p>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-medium text-green-800 mb-2">✏️ Düzeltme Hakkı</h4>
                    <p className="text-sm text-green-700">Yanlış veya eksik verilerinizi düzeltme hakkınız vardır.</p>
                  </div>

                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <h4 className="font-medium text-red-800 mb-2">🗑️ Silme Hakkı</h4>
                    <p className="text-sm text-red-700">Verilerinizin silinmesini talep etme hakkınız vardır.</p>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-medium text-purple-800 mb-2">📤 Taşınabilirlik Hakkı</h4>
                    <p className="text-sm text-purple-700">Verilerinizi başka bir platforma taşıma hakkınız vardır.</p>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">İletişim</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Gizlilik haklarınızı kullanmak için bizimle iletişime geçin:
                  </p>
                  <p className="text-sm">
                    <strong>E-posta:</strong> privacy@psychwell.com
                    <br />
                    <strong>Telefon:</strong> +90 (212) 555-0123
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
