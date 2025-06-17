"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  Brain,
  Share2,
  Download,
  BookOpen,
  ArrowRight,
  Award,
  Users,
  Target,
  Lightbulb,
  Eye,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

// Mock data for experiments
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
    results: {
      personalScore: 82,
      averageScore: 76,
      reactionTime: {
        congruent: 0.58,
        incongruent: 1.24,
        difference: 0.66,
      },
      accuracy: {
        congruent: 96,
        incongruent: 78,
        difference: 18,
      },
      interpretation: [
        "Your results show a classic Stroop interference effect. When the word and color didn't match (incongruent), your reaction time was significantly slower.",
        "Your reaction time difference of 0.66 seconds between congruent and incongruent trials is slightly higher than average, suggesting you may be more susceptible to cognitive interference.",
        "However, your accuracy remained relatively high even in incongruent trials, indicating good cognitive control.",
      ],
      recommendations: [
        "Practice mindfulness meditation to improve attentional control",
        "Try dual-task exercises to strengthen your ability to manage conflicting information",
        "Consider taking the 'Attention Spotlight' experiment next to further explore your attention mechanisms",
      ],
      scientificExplanation:
        "The Stroop Effect demonstrates cognitive interference, where processing one feature (reading the word) interferes with processing another feature (naming the ink color). This happens because reading is an automatic process for literate adults, while naming colors requires more conscious attention. The prefrontal cortex must work harder to inhibit the automatic reading response when trying to name incongruent colors.",
      chart: {
        labels: ["Congruent", "Incongruent"],
        reactionData: [0.58, 1.24],
        accuracyData: [96, 78],
      },
      relatedConcepts: [
        "Selective Attention",
        "Executive Function",
        "Cognitive Control",
        "Automaticity",
        "Response Inhibition",
      ],
    },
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
    results: {
      personalScore: 88,
      averageScore: 72,
      memoryItems: {
        traditional: 7,
        withPalace: 14,
        improvement: "100%",
      },
      recallTime: {
        traditional: 45,
        withPalace: 32,
        improvement: "29%",
      },
      interpretation: [
        "Your results show a significant improvement in memory capacity when using the Memory Palace technique.",
        "You were able to remember twice as many items using the spatial memory technique compared to rote memorization.",
        "Your recall speed also improved by 29%, suggesting that spatial organization makes retrieval more efficient.",
      ],
      recommendations: [
        "Practice building more complex memory palaces with familiar locations",
        "Try applying this technique to your studies or work material",
        "Consider taking the 'Attention Spotlight' experiment to further enhance your cognitive abilities",
      ],
      scientificExplanation:
        "The Memory Palace technique (method of loci) leverages the brain's exceptional spatial memory capabilities. By associating information with specific locations in a familiar environment, you create powerful visual and spatial cues that make recall easier. This technique has been used since ancient Greek and Roman times and is still employed by memory champions today. Neuroimaging studies show that using this method activates the hippocampus and spatial processing regions of the brain.",
      chart: {
        labels: ["Traditional Method", "Memory Palace"],
        itemsData: [7, 14],
        timeData: [45, 32],
      },
      relatedConcepts: [
        "Spatial Memory",
        "Visualization",
        "Mnemonic Devices",
        "Encoding Strategies",
        "Hippocampal Function",
      ],
    },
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
    objectives: ["Identify unconscious biases", "Understand implicit associations", "Learn bias reduction strategies"],
    whatYouLearn:
      "How implicit biases form in your mind and influence your decisions, plus evidence-based strategies for reducing their impact.",
    results: {
      personalScore: 76,
      averageScore: 74,
      biasLevel: {
        score: "Slight",
        percentile: 62,
        description:
          "Your results indicate a slight automatic preference. This is common and doesn't necessarily reflect your conscious beliefs.",
      },
      reactionTimes: {
        congruent: 0.72,
        incongruent: 0.98,
        difference: 0.26,
      },
      interpretation: [
        "Your results show a slight implicit bias, which is within the typical range for most participants.",
        "The difference in your reaction times between congruent and incongruent trials suggests some automatic associations are present.",
        "Remember that implicit biases are largely unconscious and don't necessarily align with your explicit values or beliefs.",
      ],
      recommendations: [
        "Practice perspective-taking exercises to reduce automatic biases",
        "Increase exposure to counter-stereotypical examples",
        "Consider the 'Decision Making Under Pressure' experiment to explore how biases affect decisions",
      ],
      scientificExplanation:
        "Implicit biases are unconscious attitudes or stereotypes that affect our understanding, actions, and decisions. They develop over time through exposure to direct and indirect messages from our social environment. These biases operate automatically and unintentionally, activating without conscious awareness. The Implicit Association Test (IAT) measures these biases by comparing reaction times when categorizing concepts that are strongly associated versus those that aren't. Neuroimaging studies show that implicit biases involve the amygdala and other brain regions associated with emotional processing.",
      chart: {
        labels: ["Congruent Trials", "Incongruent Trials"],
        reactionData: [0.72, 0.98],
        distributionData: [15, 22, 34, 18, 11],
      },
      relatedConcepts: [
        "Unconscious Bias",
        "Stereotyping",
        "Social Cognition",
        "Automatic Processing",
        "Prejudice Reduction",
      ],
    },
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
    results: {
      personalScore: 79,
      averageScore: 73,
      attentionMetrics: {
        selectiveScore: 84,
        sustainedScore: 76,
        dividedScore: 68,
      },
      detectionRate: {
        expected: 67,
        unexpected: 28,
        ratio: 2.39,
      },
      interpretation: [
        "Your results show strong selective attention abilities, allowing you to focus on relevant information while filtering out distractions.",
        "Your sustained attention score is above average, indicating good ability to maintain focus over time.",
        "However, your divided attention score suggests room for improvement when attempting to monitor multiple information streams simultaneously.",
      ],
      recommendations: [
        "Practice mindfulness meditation to further strengthen your attentional control",
        "Try the Pomodoro Technique to optimize your sustained attention capabilities",
        "Consider the 'Decision Making Under Pressure' experiment to explore how attention affects decisions",
      ],
      scientificExplanation:
        "Attention functions like a spotlight, enhancing processing of selected information while suppressing unattended stimuli. The experiment demonstrates inattentional blindness—our failure to notice unexpected objects when our attention is directed elsewhere. This occurs because our brain has limited processing capacity and must filter information. The prefrontal cortex and parietal lobe work together to control this attentional spotlight, determining what information reaches conscious awareness.",
      chart: {
        labels: ["Selective", "Sustained", "Divided"],
        attentionData: [84, 76, 68],
        averageData: [73, 70, 65],
      },
      relatedConcepts: [
        "Inattentional Blindness",
        "Change Blindness",
        "Attentional Blink",
        "Cognitive Load",
        "Executive Attention",
      ],
    },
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
    results: {
      personalScore: 81,
      averageScore: 68,
      decisionMetrics: {
        accuracyNormal: 92,
        accuracyPressure: 74,
        dropPercentage: 19.6,
      },
      biasesObserved: {
        anchoring: "Moderate",
        availability: "Strong",
        lossAversion: "Slight",
      },
      interpretation: [
        "Your decision accuracy dropped by 19.6% under time pressure, which is less than the average drop of 28%.",
        "You showed a strong availability bias, relying heavily on readily available information rather than seeking additional data.",
        "Your results suggest moderate resilience to pressure, but room for improvement in managing cognitive biases.",
      ],
      recommendations: [
        "Practice pre-mortems before important decisions to counter availability bias",
        "Try stress inoculation training to improve performance under pressure",
        "Consider the 'Emotional Contagion' experiment to understand how emotions affect decisions",
      ],
      scientificExplanation:
        "Under pressure, the brain shifts from deliberative (System 2) to intuitive (System 1) thinking. The prefrontal cortex, responsible for complex reasoning, becomes less active while the amygdala and other emotional centers become more active. This leads to increased reliance on mental shortcuts (heuristics) and greater susceptibility to cognitive biases. Time pressure particularly affects information gathering and evaluation phases of decision making, often leading to premature closure and consideration of fewer alternatives.",
      chart: {
        labels: ["Normal Conditions", "Under Pressure"],
        accuracyData: [92, 74],
        timeData: [45, 22],
      },
      relatedConcepts: ["Dual Process Theory", "Heuristics", "Cognitive Biases", "Stress Response", "Decision Fatigue"],
    },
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
    results: {
      personalScore: 85,
      averageScore: 72,
      emotionMetrics: {
        susceptibility: "Moderate",
        expressiveness: "High",
        recognition: 88,
      },
      emotionTypes: {
        happiness: 92,
        sadness: 84,
        anger: 76,
        fear: 82,
      },
      interpretation: [
        "Your results show moderate susceptibility to emotional contagion, meaning you're somewhat influenced by others' emotions.",
        "Your high expressiveness score suggests you likely influence others' emotional states significantly.",
        "You're particularly adept at recognizing and being influenced by happiness, while anger recognition is your relative weakness.",
      ],
      recommendations: [
        "Practice mindfulness to increase awareness of emotional influences",
        "Develop strategies for emotional regulation in group settings",
        "Consider the 'Implicit Bias Test' to explore how emotions connect to unconscious attitudes",
      ],
      scientificExplanation:
        "Emotional contagion is the unconscious transfer of emotions between individuals. It occurs through automatic mimicry and synchronization of facial expressions, vocalizations, postures, and movements. Mirror neurons in our brain activate when we observe emotions in others, creating a similar emotional experience within ourselves. This mechanism evolved as a social bonding tool and helps facilitate empathy and group cohesion. Individual differences in susceptibility to emotional contagion relate to empathy levels, personality traits, and emotional regulation abilities.",
      chart: {
        labels: ["Happiness", "Sadness", "Anger", "Fear"],
        recognitionData: [92, 84, 76, 82],
        averageData: [85, 78, 72, 75],
      },
      relatedConcepts: ["Empathy", "Mirror Neurons", "Emotional Intelligence", "Social Contagion", "Affect Regulation"],
    },
  },
]

export default function ExperimentResultsPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [experiment, setExperiment] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    // Find the experiment by ID
    const id = Number(params.id)
    const foundExperiment = experiments.find((exp) => exp.id === id)

    if (foundExperiment) {
      setExperiment(foundExperiment)
      setLoading(false)
    } else {
      toast({
        title: "Experiment not found",
        description: "The experiment you're looking for doesn't exist.",
        variant: "destructive",
      })
      router.push("/learn/experiments")
    }
  }, [params.id, router, toast])

  const handleShare = () => {
    toast({
      title: "Results Shared",
      description: "Your experiment results have been shared to your profile.",
    })
  }

  const handleDownload = () => {
    toast({
      title: "Results Downloaded",
      description: "Your experiment results have been downloaded as a PDF.",
    })
  }

  const handleLearnMore = () => {
    toast({
      title: "Learning Resources",
      description: "Opening additional learning resources about this topic.",
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-purple-600">Loading experiment results...</p>
        </div>
      </div>
    )
  }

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
            <Link href="/learn/experiments">
              <Button variant="outline" size="sm" className="border-purple-200 text-purple-600 hover:bg-purple-50">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Experiments
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <Badge className={`bg-gradient-to-r ${experiment.color} text-white`}>{experiment.category}</Badge>
            <Badge variant="outline" className="border-purple-200 text-purple-600">
              {experiment.difficulty}
            </Badge>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{experiment.title} Results</h1>
          <p className="text-gray-600">{experiment.description}</p>
        </div>

        {/* Score Card */}
        <Card className="mb-8 border-indigo-200 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">Your Score</div>
                <div className="text-4xl font-bold text-purple-600">{experiment.results.personalScore}</div>
                <div className="mt-2">
                  <Progress value={experiment.results.personalScore} className="h-2" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">Average Score</div>
                <div className="text-4xl font-bold text-blue-600">{experiment.results.averageScore}</div>
                <div className="mt-2">
                  <Progress value={experiment.results.averageScore} className="h-2" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">Percentile</div>
                <div className="text-4xl font-bold text-green-600">
                  {Math.round((experiment.results.personalScore / experiment.results.averageScore) * 50 + 25)}
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  Better than{" "}
                  {Math.round((experiment.results.personalScore / experiment.results.averageScore) * 50 + 25)}% of
                  participants
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="mb-8" onValueChange={setActiveTab} value={activeTab}>
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="data">Your Data</TabsTrigger>
            <TabsTrigger value="science">The Science</TabsTrigger>
            <TabsTrigger value="next">Next Steps</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Interpretation of Your Results</CardTitle>
                <CardDescription>Here's what your performance tells us about your cognitive processes</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {experiment.results.interpretation.map((point, index) => (
                    <li key={index} className="flex">
                      <div className="mr-4 mt-1">
                        <div className="h-6 w-6 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm">
                          {index + 1}
                        </div>
                      </div>
                      <p className="text-gray-700">{point}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Key Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  {experiment.id === 1 && (
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Congruent Reaction Time</span>
                          <span className="text-sm font-medium">{experiment.results.reactionTime.congruent} sec</span>
                        </div>
                        <Progress value={100 - experiment.results.reactionTime.congruent * 100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Incongruent Reaction Time</span>
                          <span className="text-sm font-medium">{experiment.results.reactionTime.incongruent} sec</span>
                        </div>
                        <Progress value={100 - experiment.results.reactionTime.incongruent * 50} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Congruent Accuracy</span>
                          <span className="text-sm font-medium">{experiment.results.accuracy.congruent}%</span>
                        </div>
                        <Progress value={experiment.results.accuracy.congruent} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Incongruent Accuracy</span>
                          <span className="text-sm font-medium">{experiment.results.accuracy.incongruent}%</span>
                        </div>
                        <Progress value={experiment.results.accuracy.incongruent} className="h-2" />
                      </div>
                    </div>
                  )}

                  {experiment.id === 2 && (
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Traditional Memory Items</span>
                          <span className="text-sm font-medium">
                            {experiment.results.memoryItems.traditional} items
                          </span>
                        </div>
                        <Progress value={experiment.results.memoryItems.traditional * 10} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Memory Palace Items</span>
                          <span className="text-sm font-medium">{experiment.results.memoryItems.withPalace} items</span>
                        </div>
                        <Progress value={experiment.results.memoryItems.withPalace * 7} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Improvement</span>
                          <span className="text-sm font-medium">{experiment.results.memoryItems.improvement}</span>
                        </div>
                        <Progress value={100} className="h-2 bg-gradient-to-r from-green-300 to-green-500" />
                      </div>
                    </div>
                  )}

                  {experiment.id === 3 && (
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-lg mb-4">
                        <div className="text-sm text-gray-500 mb-1">Bias Level</div>
                        <div className="text-xl font-medium text-purple-600">{experiment.results.biasLevel.score}</div>
                        <div className="text-sm text-gray-600 mt-1">{experiment.results.biasLevel.description}</div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Congruent Reaction Time</span>
                          <span className="text-sm font-medium">{experiment.results.reactionTimes.congruent} sec</span>
                        </div>
                        <Progress value={100 - experiment.results.reactionTimes.congruent * 100} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Incongruent Reaction Time</span>
                          <span className="text-sm font-medium">
                            {experiment.results.reactionTimes.incongruent} sec
                          </span>
                        </div>
                        <Progress value={100 - experiment.results.reactionTimes.incongruent * 80} className="h-2" />
                      </div>
                    </div>
                  )}

                  {experiment.id === 4 && (
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Selective Attention</span>
                          <span className="text-sm font-medium">
                            {experiment.results.attentionMetrics.selectiveScore}
                          </span>
                        </div>
                        <Progress value={experiment.results.attentionMetrics.selectiveScore} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Sustained Attention</span>
                          <span className="text-sm font-medium">
                            {experiment.results.attentionMetrics.sustainedScore}
                          </span>
                        </div>
                        <Progress value={experiment.results.attentionMetrics.sustainedScore} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Divided Attention</span>
                          <span className="text-sm font-medium">
                            {experiment.results.attentionMetrics.dividedScore}
                          </span>
                        </div>
                        <Progress value={experiment.results.attentionMetrics.dividedScore} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Unexpected Detection Rate</span>
                          <span className="text-sm font-medium">{experiment.results.detectionRate.unexpected}%</span>
                        </div>
                        <Progress value={experiment.results.detectionRate.unexpected} className="h-2" />
                      </div>
                    </div>
                  )}

                  {experiment.id === 5 && (
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Normal Accuracy</span>
                          <span className="text-sm font-medium">
                            {experiment.results.decisionMetrics.accuracyNormal}%
                          </span>
                        </div>
                        <Progress value={experiment.results.decisionMetrics.accuracyNormal} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Under Pressure Accuracy</span>
                          <span className="text-sm font-medium">
                            {experiment.results.decisionMetrics.accuracyPressure}%
                          </span>
                        </div>
                        <Progress value={experiment.results.decisionMetrics.accuracyPressure} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Performance Drop</span>
                          <span className="text-sm font-medium">
                            {experiment.results.decisionMetrics.dropPercentage}%
                          </span>
                        </div>
                        <Progress
                          value={experiment.results.decisionMetrics.dropPercentage}
                          className="h-2 bg-orange-400"
                        />
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="text-sm font-medium mb-2">Observed Biases</div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="text-center p-2 bg-white rounded border border-gray-200">
                            <div className="text-xs text-gray-500">Anchoring</div>
                            <div className="font-medium text-purple-600">
                              {experiment.results.biasesObserved.anchoring}
                            </div>
                          </div>
                          <div className="text-center p-2 bg-white rounded border border-gray-200">
                            <div className="text-xs text-gray-500">Availability</div>
                            <div className="font-medium text-purple-600">
                              {experiment.results.biasesObserved.availability}
                            </div>
                          </div>
                          <div className="text-center p-2 bg-white rounded border border-gray-200">
                            <div className="text-xs text-gray-500">Loss Aversion</div>
                            <div className="font-medium text-purple-600">
                              {experiment.results.biasesObserved.lossAversion}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {experiment.id === 6 && (
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-lg mb-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm text-gray-500 mb-1">Susceptibility</div>
                            <div className="text-xl font-medium text-purple-600">
                              {experiment.results.emotionMetrics.susceptibility}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500 mb-1">Expressiveness</div>
                            <div className="text-xl font-medium text-blue-600">
                              {experiment.results.emotionMetrics.expressiveness}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Emotion Recognition</span>
                          <span className="text-sm font-medium">{experiment.results.emotionMetrics.recognition}</span>
                        </div>
                        <Progress value={experiment.results.emotionMetrics.recognition} className="h-2" />
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-2">Emotion Recognition by Type</div>
                        <div className="space-y-2">
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-gray-500">Happiness</span>
                              <span className="text-sm font-medium">{experiment.results.emotionTypes.happiness}</span>
                            </div>
                            <Progress value={experiment.results.emotionTypes.happiness} className="h-2 bg-yellow-400" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-gray-500">Sadness</span>
                              <span className="text-sm font-medium">{experiment.results.emotionTypes.sadness}</span>
                            </div>
                            <Progress value={experiment.results.emotionTypes.sadness} className="h-2 bg-blue-400" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-gray-500">Anger</span>
                              <span className="text-sm font-medium">{experiment.results.emotionTypes.anger}</span>
                            </div>
                            <Progress value={experiment.results.emotionTypes.anger} className="h-2 bg-red-400" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-gray-500">Fear</span>
                              <span className="text-sm font-medium">{experiment.results.emotionTypes.fear}</span>
                            </div>
                            <Progress value={experiment.results.emotionTypes.fear} className="h-2 bg-purple-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Recommendations</CardTitle>
                  <CardDescription>Based on your results, here's what we suggest</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {experiment.results.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex">
                        <div className="mr-4 mt-1">
                          <div className="h-6 w-6 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center text-white text-sm">
                            {index + 1}
                          </div>
                        </div>
                        <p className="text-gray-700">{recommendation}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Data Tab */}
          <TabsContent value="data" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Performance Data</CardTitle>
                <CardDescription>Detailed metrics from your experiment session</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <p className="text-gray-500 mb-2">Interactive chart visualization would appear here</p>
                    <p className="text-sm text-gray-400">(Showing your performance data compared to average)</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {experiment.id === 1 && (
                    <>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Reaction Time Comparison</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Congruent Trials</span>
                            <span className="font-medium">{experiment.results.reactionTime.congruent} seconds</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Incongruent Trials</span>
                            <span className="font-medium">{experiment.results.reactionTime.incongruent} seconds</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Difference</span>
                            <span className="font-medium text-purple-600">
                              {experiment.results.reactionTime.difference} seconds
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Average Difference</span>
                            <span className="font-medium text-blue-600">0.58 seconds</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Accuracy Comparison</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Congruent Trials</span>
                            <span className="font-medium">{experiment.results.accuracy.congruent}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Incongruent Trials</span>
                            <span className="font-medium">{experiment.results.accuracy.incongruent}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Difference</span>
                            <span className="font-medium text-purple-600">
                              {experiment.results.accuracy.difference}%
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Average Difference</span>
                            <span className="font-medium text-blue-600">15%</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {experiment.id === 2 && (
                    <>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Memory Capacity</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Traditional Method</span>
                            <span className="font-medium">{experiment.results.memoryItems.traditional} items</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">With Memory Palace</span>
                            <span className="font-medium">{experiment.results.memoryItems.withPalace} items</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Improvement</span>
                            <span className="font-medium text-green-600">
                              {experiment.results.memoryItems.improvement}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Average Improvement</span>
                            <span className="font-medium text-blue-600">73%</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Recall Time</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Traditional Method</span>
                            <span className="font-medium">{experiment.results.recallTime.traditional} seconds</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">With Memory Palace</span>
                            <span className="font-medium">{experiment.results.recallTime.withPalace} seconds</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Improvement</span>
                            <span className="font-medium text-green-600">
                              {experiment.results.recallTime.improvement}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Average Improvement</span>
                            <span className="font-medium text-blue-600">22%</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {experiment.id === 3 && (
                    <>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Reaction Time Analysis</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Congruent Trials</span>
                            <span className="font-medium">{experiment.results.reactionTimes.congruent} seconds</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Incongruent Trials</span>
                            <span className="font-medium">{experiment.results.reactionTimes.incongruent} seconds</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Difference</span>
                            <span className="font-medium text-purple-600">
                              {experiment.results.reactionTimes.difference} seconds
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Average Difference</span>
                            <span className="font-medium text-blue-600">0.31 seconds</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Bias Distribution</h3>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-500 mb-3">Your result compared to population</div>
                          <div className="h-8 w-full bg-gray-200 rounded-full relative">
                            <div className="absolute inset-0 flex items-center justify-around">
                              <span className="text-xs text-gray-600">Strong Left</span>
                              <span className="text-xs text-gray-600">Moderate</span>
                              <span className="text-xs text-gray-600">Strong Right</span>
                            </div>
                            <div
                              className="h-8 bg-purple-500 rounded-full absolute"
                              style={{ width: "10%", left: `${experiment.results.biasLevel.percentile - 5}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between mt-1">
                            <span className="text-xs text-gray-500">0%</span>
                            <span className="text-xs text-gray-500">50%</span>
                            <span className="text-xs text-gray-500">100%</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {experiment.id === 4 && (
                    <>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Attention Metrics</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Selective Attention</span>
                            <span className="font-medium">
                              {experiment.results.attentionMetrics.selectiveScore}/100
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Sustained Attention</span>
                            <span className="font-medium">
                              {experiment.results.attentionMetrics.sustainedScore}/100
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Divided Attention</span>
                            <span className="font-medium">{experiment.results.attentionMetrics.dividedScore}/100</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Overall Score</span>
                            <span className="font-medium text-purple-600">{experiment.results.personalScore}/100</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Detection Rates</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Expected Objects</span>
                            <span className="font-medium">{experiment.results.detectionRate.expected}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Unexpected Objects</span>
                            <span className="font-medium">{experiment.results.detectionRate.unexpected}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Detection Ratio</span>
                            <span className="font-medium text-purple-600">
                              {experiment.results.detectionRate.ratio}:1
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Average Ratio</span>
                            <span className="font-medium text-blue-600">2.8:1</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {experiment.id === 5 && (
                    <>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Decision Accuracy</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Normal Conditions</span>
                            <span className="font-medium">{experiment.results.decisionMetrics.accuracyNormal}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Under Pressure</span>
                            <span className="font-medium">{experiment.results.decisionMetrics.accuracyPressure}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Performance Drop</span>
                            <span className="font-medium text-orange-600">
                              {experiment.results.decisionMetrics.dropPercentage}%
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Average Drop</span>
                            <span className="font-medium text-blue-600">28%</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Cognitive Biases</h3>
                        <div className="space-y-4">
                          <div className="p-4 bg-gray-50 rounded-lg">
                            <div className="grid grid-cols-1 gap-4">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Anchoring Bias</span>
                                <Badge
                                  className={`${experiment.results.biasesObserved.anchoring === "Strong" ? "bg-red-100 text-red-800" : experiment.results.biasesObserved.anchoring === "Moderate" ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}`}
                                >
                                  {experiment.results.biasesObserved.anchoring}
                                </Badge>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Availability Bias</span>
                                <Badge
                                  className={`${experiment.results.biasesObserved.availability === "Strong" ? "bg-red-100 text-red-800" : experiment.results.biasesObserved.availability === "Moderate" ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}`}
                                >
                                  {experiment.results.biasesObserved.availability}
                                </Badge>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Loss Aversion</span>
                                <Badge
                                  className={`${experiment.results.biasesObserved.lossAversion === "Strong" ? "bg-red-100 text-red-800" : experiment.results.biasesObserved.lossAversion === "Moderate" ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}`}
                                >
                                  {experiment.results.biasesObserved.lossAversion}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {experiment.id === 6 && (
                    <>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Emotion Recognition</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Happiness</span>
                            <span className="font-medium">{experiment.results.emotionTypes.happiness}/100</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Sadness</span>
                            <span className="font-medium">{experiment.results.emotionTypes.sadness}/100</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Anger</span>
                            <span className="font-medium">{experiment.results.emotionTypes.anger}/100</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Fear</span>
                            <span className="font-medium">{experiment.results.emotionTypes.fear}/100</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Overall</span>
                            <span className="font-medium text-purple-600">
                              {experiment.results.emotionMetrics.recognition}/100
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium mb-4">Emotional Contagion Profile</h3>
                        <div className="space-y-4">
                          <div className="p-4 bg-gray-50 rounded-lg">
                            <div className="grid grid-cols-1 gap-4">
                              <div>
                                <div className="text-sm text-gray-500 mb-1">Susceptibility to Others' Emotions</div>
                                <div className="flex items-center">
                                  <div className="flex-1">
                                    <div className="h-2 bg-gray-200 rounded-full">
                                      <div
                                        className="h-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
                                        style={{
                                          width:
                                            experiment.results.emotionMetrics.susceptibility === "High"
                                              ? "90%"
                                              : experiment.results.emotionMetrics.susceptibility === "Moderate"
                                                ? "60%"
                                                : "30%",
                                        }}
                                      ></div>
                                    </div>
                                  </div>
                                  <span className="ml-2 font-medium text-blue-600">
                                    {experiment.results.emotionMetrics.susceptibility}
                                  </span>
                                </div>
                              </div>
                              <div>
                                <div className="text-sm text-gray-500 mb-1">Emotional Expressiveness</div>
                                <div className="flex items-center">
                                  <div className="flex-1">
                                    <div className="h-2 bg-gray-200 rounded-full">
                                      <div
                                        className="h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"
                                        style={{
                                          width:
                                            experiment.results.emotionMetrics.expressiveness === "High"
                                              ? "90%"
                                              : experiment.results.emotionMetrics.expressiveness === "Moderate"
                                                ? "60%"
                                                : "30%",
                                        }}
                                      ></div>
                                    </div>
                                  </div>
                                  <span className="ml-2 font-medium text-pink-600">
                                    {experiment.results.emotionMetrics.expressiveness}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Science Tab */}
          <TabsContent value="science" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>The Science Behind {experiment.title}</CardTitle>
                <CardDescription>Understanding the psychological principles at work</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <p className="text-gray-700 mb-6">{experiment.results.scientificExplanation}</p>

                  <h3 className="text-lg font-medium text-gray-900 mb-3">Key Concepts</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {experiment.results.relatedConcepts.map((concept, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="bg-blue-50 text-blue-700 border-blue-200 px-3 py-1"
                      >
                        {concept}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="text-lg font-medium text-gray-900 mb-3">Research Background</h3>
                  {experiment.id === 1 && (
                    <div className="space-y-4">
                      <p className="text-gray-700">
                        The Stroop Effect was first published by John Ridley Stroop in 1935 in his paper "Studies of
                        interference in serial verbal reactions." This phenomenon demonstrates the relationship between
                        cognition and automatic processing.
                      </p>
                      <p className="text-gray-700">
                        When we see a word, reading it is an automatic process for literate adults. However, naming the
                        color of the ink requires more conscious attention. When these two processes conflict (e.g., the
                        word "RED" printed in blue ink), our brain experiences interference, resulting in slower
                        reaction times and increased errors.
                      </p>
                      <p className="text-gray-700">
                        Modern neuroimaging studies show that the anterior cingulate cortex and dorsolateral prefrontal
                        cortex are particularly active during Stroop tasks, as these brain regions are involved in
                        conflict monitoring and resolution.
                      </p>
                    </div>
                  )}

                  {experiment.id === 2 && (
                    <div className="space-y-4">
                      <p className="text-gray-700">
                        The Memory Palace technique (also known as the Method of Loci) dates back to ancient Greece and
                        Rome. Orators like Cicero used this method to memorize lengthy speeches by associating parts of
                        their speech with specific locations in a familiar building.
                      </p>
                      <p className="text-gray-700">
                        This technique leverages the brain's exceptional spatial memory capabilities. The hippocampus, a
                        brain structure crucial for memory formation, is also involved in spatial navigation. By linking
                        information to locations, we create stronger, multi-sensory memory traces.
                      </p>
                      <p className="text-gray-700">
                        Modern memory champions still use this technique today. For example, memory athlete Joshua Foer
                        used the Memory Palace to memorize the order of a shuffled deck of cards in less than two
                        minutes after training with this method.
                      </p>
                    </div>
                  )}

                  {experiment.id === 3 && (
                    <div className="space-y-4">
                      <p className="text-gray-700">
                        Implicit bias research emerged from the field of social cognition in the 1990s, with the
                        development of the Implicit Association Test (IAT) by Anthony Greenwald, Debbie McGhee, and
                        Jordan Schwartz in 1998.
                      </p>
                      <p className="text-gray-700">
                        These biases form through repeated exposure to associations in our environment, including media,
                        cultural stereotypes, and personal experiences. They operate automatically and often outside our
                        conscious awareness or control.
                      </p>
                      <p className="text-gray-700">
                        Neuroimaging studies show that implicit biases involve the amygdala (associated with emotional
                        processing) and can occur within milliseconds of perception, before conscious processing takes
                        place in the prefrontal cortex.
                      </p>
                    </div>
                  )}

                  {experiment.id === 4 && (
                    <div className="space-y-4">
                      <p className="text-gray-700">
                        The concept of selective attention has been studied extensively since the 1950s. In 1999, Daniel
                        Simons and Christopher Chabris conducted their famous "invisible gorilla" experiment,
                        demonstrating inattentional blindness.
                      </p>
                      <p className="text-gray-700">
                        Our brains have limited processing capacity and must filter information. The reticular
                        activating system in the brainstem, along with the prefrontal cortex and parietal lobe, work
                        together to control this attentional spotlight.
                      </p>
                      <p className="text-gray-700">
                        Attention can be divided into several types: selective (focusing on relevant stimuli while
                        ignoring distractions), sustained (maintaining focus over time), and divided (distributing
                        attention across multiple tasks). Each type involves different neural mechanisms and has
                        different limitations.
                      </p>
                    </div>
                  )}

                  {experiment.id === 5 && (
                    <div className="space-y-4">
                      <p className="text-gray-700">
                        Decision-making under pressure has been studied extensively in behavioral economics and
                        cognitive psychology. Daniel Kahneman and Amos Tversky's work on heuristics and biases in the
                        1970s laid the groundwork for understanding how stress affects decision processes.
                      </p>
                      <p className="text-gray-700">
                        Under pressure, the brain shifts from deliberative (System 2) to intuitive (System 1) thinking.
                        The prefrontal cortex, responsible for complex reasoning, becomes less active while the amygdala
                        and other emotional centers become more active.
                      </p>
                      <p className="text-gray-700">
                        This shift leads to increased reliance on mental shortcuts (heuristics) and greater
                        susceptibility to cognitive biases such as anchoring (over-relying on the first piece of
                        information encountered) and availability bias (overestimating the likelihood of events that
                        come readily to min).
                      </p>
                    </div>
                  )}

                  {experiment.id === 6 && (
                    <div className="space-y-4">
                      <p className="text-gray-700">
                        Emotional contagion was first formally studied by Elaine Hatfield, John Cacioppo, and Richard
                        Rapson in the 1990s. They identified it as the tendency to automatically mimic and synchronize
                        facial expressions, vocalizations, postures, and movements with those of another person.
                      </p>
                      <p className="text-gray-700">
                        Mirror neurons, discovered in the 1990s by Giacomo Rizzolatti and his colleagues, play a crucial
                        role in emotional contagion. These neurons fire both when we perform an action and when we
                        observe others performing the same action, creating a neural basis for empathy and emotional
                        sharing.
                      </p>
                      <p className="text-gray-700">
                        Individual differences in susceptibility to emotional contagion relate to empathy levels,
                        personality traits (particularly extraversion and neuroticism), and emotional regulation
                        abilities. People with higher emotional intelligence tend to be more aware of emotional
                        contagion effects and better able to regulate their responses.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Next Steps Tab */}
          <TabsContent value="next" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recommended Next Experiments</CardTitle>
                  <CardDescription>Based on your results, these experiments would be valuable</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {experiments
                      .filter((exp) => exp.id !== experiment.id)
                      .slice(0, 3)
                      .map((nextExp) => (
                        <div
                          key={nextExp.id}
                          className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className={`p-2 rounded-lg bg-gradient-to-r ${nextExp.color}`}>
                            <nextExp.icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{nextExp.title}</h4>
                            <p className="text-sm text-gray-600">{nextExp.category}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-purple-600">+{nextExp.xpReward} XP</div>
                            <div className="text-xs text-gray-500">{nextExp.duration}</div>
                          </div>
                        </div>
                      ))}
                  </div>
                  <div className="mt-6">
                    <Link href="/learn/experiments">
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700">
                        <ArrowRight className="h-4 w-4 mr-2" />
                        Explore All Experiments
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Learning Resources</CardTitle>
                  <CardDescription>Deepen your understanding with these resources</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <BookOpen className="h-5 w-5 text-blue-600" />
                        <h4 className="font-medium text-gray-900">Related Articles</h4>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Read in-depth articles about the psychological principles you just experienced.
                      </p>
                      <Link href="/learn/daily-life">
                        <Button variant="outline" size="sm" className="w-full">
                          Read Articles
                        </Button>
                      </Link>
                    </div>

                    <div className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Award className="h-5 w-5 text-green-600" />
                        <h4 className="font-medium text-gray-900">Achievement Progress</h4>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        You've earned {experiment.xpReward} XP! Complete more experiments to unlock achievements.
                      </p>
                      <Link href="/profile">
                        <Button variant="outline" size="sm" className="w-full">
                          View Profile
                        </Button>
                      </Link>
                    </div>

                    <div className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Users className="h-5 w-5 text-purple-600" />
                        <h4 className="font-medium text-gray-900">Community Discussion</h4>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Share your results and discuss insights with other participants.
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() =>
                          toast({ title: "Coming Soon", description: "Community features will be available soon!" })
                        }
                      >
                        Join Discussion
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Share Your Results</CardTitle>
                <CardDescription>Let others know about your psychological insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={handleShare}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Results
                  </Button>
                  <Button variant="outline" onClick={handleDownload}>
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline" onClick={handleLearnMore}>
                    <BookOpen className="h-4 w-4 mr-2" />
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link href="/learn/experiments" className="flex-1">
            <Button variant="outline" className="w-full border-purple-200 text-purple-600 hover:bg-purple-50">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Experiments
            </Button>
          </Link>
          <Link href="/profile" className="flex-1">
            <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700">
              <Award className="h-4 w-4 mr-2" />
              View Your Progress
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
