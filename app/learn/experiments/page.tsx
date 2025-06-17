"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, ArrowLeft, Play, Clock, Users, Target, Lightbulb, Eye, Zap, Award, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

export default function InteractiveExperimentsPage() {
  const [completedExperiments, setCompletedExperiments] = useState<number[]>([])
  const { toast } = useToast()

  const experiments = [
    {
      id: 1,
      title: "The Stroop Effect",
      description: "Experience how conflicting information affects your reaction time and accuracy.",
      category: "Cognitive Psychology",
      duration: "5-10 minutes",
      participants: 15420,
      difficulty: "Beginner",
      xpReward: 50,
      icon: Brain,
      color: "from-blue-500 to-blue-600",
      objectives: ["Understand cognitive interference", "Measure reaction times", "Learn about attention"],
      whatYouLearn:
        "How your brain processes conflicting visual and textual information, and why it takes longer to name colors when the word and color don't match.",
    },
    {
      id: 2,
      title: "Memory Palace Technique",
      description: "Learn and practice the ancient method of loci for improving memory retention.",
      category: "Memory & Learning",
      duration: "15-20 minutes",
      participants: 8930,
      difficulty: "Intermediate",
      xpReward: 75,
      icon: Lightbulb,
      color: "from-green-500 to-green-600",
      objectives: ["Build a mental memory palace", "Practice spatial memory", "Improve recall ability"],
      whatYouLearn:
        "How to use spatial memory and visualization to dramatically improve your ability to remember lists, facts, and complex information.",
    },
    {
      id: 3,
      title: "Implicit Bias Test",
      description: "Discover your unconscious biases and learn about their psychological origins.",
      category: "Social Psychology",
      duration: "10-15 minutes",
      participants: 23450,
      difficulty: "Intermediate",
      xpReward: 100,
      icon: Eye,
      color: "from-purple-500 to-purple-600",
      objectives: [
        "Identify unconscious biases",
        "Understand implicit associations",
        "Learn bias reduction strategies",
      ],
      whatYouLearn:
        "How implicit biases form in your mind and influence your decisions, plus evidence-based strategies for reducing their impact.",
    },
    {
      id: 4,
      title: "Attention Spotlight",
      description: "Test the limits of your attention and discover how focus really works.",
      category: "Attention & Focus",
      duration: "8-12 minutes",
      participants: 12670,
      difficulty: "Beginner",
      xpReward: 60,
      icon: Target,
      color: "from-orange-500 to-orange-600",
      objectives: ["Test selective attention", "Measure attention span", "Learn focus techniques"],
      whatYouLearn:
        "How your attention works like a spotlight, why multitasking is a myth, and practical techniques for improving focus.",
    },
    {
      id: 5,
      title: "Decision Making Under Pressure",
      description: "Experience how time pressure and stress affect your decision-making process.",
      category: "Decision Science",
      duration: "12-18 minutes",
      participants: 9840,
      difficulty: "Advanced",
      xpReward: 120,
      icon: Zap,
      color: "from-red-500 to-red-600",
      objectives: ["Experience decision pressure", "Learn about cognitive biases", "Practice quick decision making"],
      whatYouLearn:
        "How stress and time pressure change your decision-making process, and strategies for making better choices under pressure.",
    },
    {
      id: 6,
      title: "Emotional Contagion",
      description: "Explore how emotions spread between people and influence group behavior.",
      category: "Emotional Psychology",
      duration: "10-15 minutes",
      participants: 7230,
      difficulty: "Intermediate",
      xpReward: 85,
      icon: Users,
      color: "from-pink-500 to-pink-600",
      objectives: ["Understand emotional contagion", "Practice emotion recognition", "Learn emotional regulation"],
      whatYouLearn:
        "How emotions spread from person to person, why some people are more emotionally contagious, and how to manage emotional influence.",
    },
  ]

  const categories = [
    "All",
    "Cognitive Psychology",
    "Memory & Learning",
    "Social Psychology",
    "Attention & Focus",
    "Decision Science",
    "Emotional Psychology",
  ]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredExperiments = experiments.filter(
    (experiment) => selectedCategory === "All" || experiment.category === selectedCategory,
  )

  const handleStartExperiment = (experimentId: number, title: string) => {
    toast({
      title: "Experiment Started",
      description: `Starting "${title}". Follow the instructions carefully for accurate results.`,
    })

    // Simulate experiment completion after a delay
    setTimeout(() => {
      setCompletedExperiments((prev) => [...prev, experimentId])
      const experiment = experiments.find((e) => e.id === experimentId)
      toast({
        title: "Experiment Completed!",
        description: `You earned ${experiment?.xpReward} XP for completing "${title}".`,
      })
    }, 3000)
  }

  const totalXP = completedExperiments.reduce((total, id) => {
    const experiment = experiments.find((e) => e.id === id)
    return total + (experiment?.xpReward || 0)
  }, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  PsychWell
                </h1>
              </Link>
            </div>
            <Link href="/learn">
              <Button variant="outline" size="sm" className="border-purple-200 text-purple-600 hover:bg-purple-50">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Learn
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Interactive Experiments
          </h2>
          <p className="text-gray-600 text-lg">
            Participate in virtual psychology experiments and learn through hands-on experience
          </p>
        </div>

        {/* Stats Card */}
        <Card className="mb-8 border-indigo-200 shadow-lg">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{completedExperiments.length}</div>
                <div className="text-sm text-gray-600">Experiments Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{totalXP}</div>
                <div className="text-sm text-gray-600">Total XP Earned</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {Math.round((completedExperiments.length / experiments.length) * 100)}%
                </div>
                <div className="text-sm text-gray-600">Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {completedExperiments.length >= 3
                    ? "Expert"
                    : completedExperiments.length >= 1
                      ? "Novice"
                      : "Beginner"}
                </div>
                <div className="text-sm text-gray-600">Researcher Level</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Overall Progress</span>
                <span>
                  {completedExperiments.length}/{experiments.length} experiments
                </span>
              </div>
              <Progress value={(completedExperiments.length / experiments.length) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Category Filter */}
        <Card className="mb-8 border-purple-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                      : "border-purple-200 text-purple-600 hover:bg-purple-50"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Experiments Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperiments.map((experiment) => (
            <Card
              key={experiment.id}
              className="border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <CardHeader className={`bg-gradient-to-r ${experiment.color} text-white relative`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <Badge variant="secondary" className="bg-white/20 text-white mb-2">
                      {experiment.category}
                    </Badge>
                    <CardTitle className="text-lg font-semibold line-clamp-2 group-hover:text-gray-100 transition-colors">
                      {experiment.title}
                    </CardTitle>
                  </div>
                  <div className="p-2 bg-white/20 rounded-lg">
                    <experiment.icon className="h-6 w-6" />
                  </div>
                </div>
                {completedExperiments.includes(experiment.id) && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle className="h-6 w-6 text-green-300 fill-current" />
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-6">
                <CardDescription className="text-gray-600 mb-4 line-clamp-3">{experiment.description}</CardDescription>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1 text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{experiment.duration}</span>
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        experiment.difficulty === "Beginner"
                          ? "border-green-300 text-green-600"
                          : experiment.difficulty === "Intermediate"
                            ? "border-yellow-300 text-yellow-600"
                            : "border-red-300 text-red-600"
                      }`}
                    >
                      {experiment.difficulty}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{experiment.participants.toLocaleString()} participants</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Award className="h-4 w-4 text-yellow-500" />
                      <span className="font-medium text-yellow-600">{experiment.xpReward} XP</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">What you'll learn:</h4>
                  <p className="text-xs text-gray-600 line-clamp-3">{experiment.whatYouLearn}</p>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Objectives:</h4>
                  <div className="flex flex-wrap gap-1">
                    {experiment.objectives.map((objective, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {objective}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={() => handleStartExperiment(experiment.id, experiment.title)}
                  disabled={completedExperiments.includes(experiment.id)}
                  className={`w-full ${
                    completedExperiments.includes(experiment.id)
                      ? "bg-green-500 hover:bg-green-600"
                      : "bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                  } text-white`}
                >
                  {completedExperiments.includes(experiment.id) ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Completed
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Start Experiment
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
