import { BookOpen, Play } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LearnPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-semibold mb-6">Learn Psychology</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Psychology in Daily Life</h2>
        <p className="mb-4">Explore articles and insights on how psychology concepts apply to everyday situations.</p>
        <Link href="/learn/daily-life">
          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700">
            <BookOpen className="h-4 w-4 mr-2" />
            Explore Articles
          </Button>
        </Link>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Interactive Experiments</h2>
        <p className="mb-4">Participate in interactive experiments to understand psychological phenomena firsthand.</p>
        <Link href="/learn/experiments">
          <Button className="bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700">
            <Play className="h-4 w-4 mr-2" />
            Try Experiments
          </Button>
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Concepts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Cognitive Psychology</CardTitle>
              <CardDescription>
                The study of mental processes such as attention, memory, and problem-solving.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Explore how we think, remember, and use information.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social Psychology</CardTitle>
              <CardDescription>
                The study of how people's thoughts, feelings, and behaviors are influenced by others.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Understand the impact of social interactions on individuals.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Developmental Psychology</CardTitle>
              <CardDescription>The study of how people grow and change throughout their lifespan.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Learn about the stages of human development from infancy to old age.</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
