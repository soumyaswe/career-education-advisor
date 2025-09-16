"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, ArrowLeft, ArrowRight, CheckCircle, Brain, Target, Users, Lightbulb, BookOpen } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"

interface EnhancedQuestion {
  id: number
  category: "personality" | "interests" | "skills" | "values" | "learning_style"
  question: string
  options: string[]
  weight: number
}

const enhancedQuizQuestions: EnhancedQuestion[] = [
  // Personality Questions
  {
    id: 1,
    category: "personality",
    question: "When faced with a complex problem, you prefer to:",
    options: [
      "Break it down into logical steps and analyze systematically",
      "Brainstorm creative solutions and think outside the box",
      "Seek input from others and collaborate on solutions",
      "Research similar problems and apply proven methods"
    ],
    weight: 3
  },
  {
    id: 2,
    category: "personality",
    question: "In group projects, you naturally tend to:",
    options: [
      "Take leadership and coordinate team efforts",
      "Generate innovative ideas and concepts",
      "Ensure everyone's voice is heard and mediate conflicts",
      "Focus on execution and getting things done efficiently"
    ],
    weight: 2
  },
  {
    id: 3,
    category: "personality",
    question: "Your ideal work environment would be:",
    options: [
      "Structured with clear procedures and deadlines",
      "Dynamic and constantly changing",
      "Collaborative with lots of team interaction",
      "Independent with minimal supervision"
    ],
    weight: 2
  },

  // Interest Questions
  {
    id: 4,
    category: "interests",
    question: "Which activity excites you the most?",
    options: [
      "Building and programming robots or apps",
      "Conducting scientific experiments and research",
      "Creating art, writing, or performing",
      "Analyzing market trends and business strategies"
    ],
    weight: 3
  },
  {
    id: 5,
    category: "interests",
    question: "In your free time, you prefer:",
    options: [
      "Reading about latest technology and innovations",
      "Exploring nature and understanding ecosystems",
      "Engaging in creative pursuits like music or writing",
      "Following economic news and business developments"
    ],
    weight: 2
  },
  {
    id: 6,
    category: "interests",
    question: "Which type of content do you find most engaging?",
    options: [
      "Technical tutorials and how-to guides",
      "Scientific documentaries and research papers",
      "Art exhibitions and cultural events",
      "Business case studies and success stories"
    ],
    weight: 2
  },

  // Skills Questions
  {
    id: 7,
    category: "skills",
    question: "Your strongest skill is:",
    options: [
      "Logical reasoning and mathematical problem-solving",
      "Scientific observation and analytical thinking",
      "Creative expression and communication",
      "Strategic planning and organization"
    ],
    weight: 3
  },
  {
    id: 8,
    category: "skills",
    question: "When learning something new, you excel at:",
    options: [
      "Understanding complex systems and algorithms",
      "Grasping scientific concepts and theories",
      "Expressing ideas through various mediums",
      "Seeing patterns and business opportunities"
    ],
    weight: 2
  },
  {
    id: 9,
    category: "skills",
    question: "Others often come to you for help with:",
    options: [
      "Technical problems and troubleshooting",
      "Research and fact-finding",
      "Creative projects and presentations",
      "Planning and organizational tasks"
    ],
    weight: 2
  },

  // Values Questions
  {
    id: 10,
    category: "values",
    question: "What motivates you the most in your future career?",
    options: [
      "Innovation and technological advancement",
      "Contributing to scientific knowledge and discovery",
      "Making a positive impact on society and culture",
      "Financial success and business growth"
    ],
    weight: 3
  },
  {
    id: 11,
    category: "values",
    question: "Your ideal career would offer:",
    options: [
      "Cutting-edge technology and constant learning",
      "Research opportunities and intellectual challenges",
      "Creative freedom and self-expression",
      "Leadership roles and strategic decision-making"
    ],
    weight: 2
  },

  // Learning Style Questions
  {
    id: 12,
    category: "learning_style",
    question: "You learn best when:",
    options: [
      "Working with hands-on projects and practical applications",
      "Conducting experiments and testing hypotheses",
      "Engaging in discussions and collaborative activities",
      "Analyzing case studies and real-world examples"
    ],
    weight: 2
  },
  {
    id: 13,
    category: "learning_style",
    question: "Your preferred study method is:",
    options: [
      "Practice problems and coding exercises",
      "Laboratory work and field studies",
      "Group discussions and peer learning",
      "Reading and analyzing business scenarios"
    ],
    weight: 2
  },
  {
    id: 14,
    category: "learning_style",
    question: "When preparing for exams, you:",
    options: [
      "Focus on understanding concepts and solving problems",
      "Memorize facts and conduct thorough research",
      "Create visual aids and discuss with classmates",
      "Study market trends and practical applications"
    ],
    weight: 1
  },

  // Subject Interest Questions
  {
    id: 15,
    category: "interests",
    question: "Which subject combination appeals to you most?",
    options: [
      "Physics, Chemistry, Mathematics - exploring how things work",
      "Physics, Chemistry, Biology - understanding life and nature",
      "History, Political Science, Economics - analyzing society",
      "Business Studies, Economics, Mathematics - understanding markets"
    ],
    weight: 3
  }
]

export default function EnhancedQuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, { optionIndex: number; option: string }>>({})
  const [isCompleted, setIsCompleted] = useState(false)
  const router = useRouter()
  const { user } = useAuth()

  const progress = ((currentQuestion + 1) / enhancedQuizQuestions.length) * 100

  const handleAnswer = (questionId: number, answerIndex: number, option: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: { optionIndex: answerIndex, option } }))
  }

  const handleNext = () => {
    if (currentQuestion < enhancedQuizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      setIsCompleted(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const handleComplete = () => {
    // Store quiz responses and redirect to results
    const quizResponses = enhancedQuizQuestions.map(q => ({
      questionId: q.id,
      selectedOption: answers[q.id]?.option || '',
      category: q.category,
      weight: q.weight
    }))
    
    localStorage.setItem('enhancedQuizResponses', JSON.stringify(quizResponses))
    router.push("/assessment/stream-suggestions")
  }

  const currentQ = enhancedQuizQuestions[currentQuestion]
  const currentAnswer = answers[currentQ?.id]

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-0 shadow-xl text-center">
          <CardHeader>
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Enhanced Assessment Complete!</CardTitle>
            <CardDescription>
              Analyzing your responses to generate personalized stream recommendations using AI...
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Brain className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                  <div className="font-medium">Personality</div>
                  <div className="text-gray-600">Analyzed</div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <Target className="h-5 w-5 text-green-600 mx-auto mb-1" />
                  <div className="font-medium">Interests</div>
                  <div className="text-gray-600">Mapped</div>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <Lightbulb className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                  <div className="font-medium">Skills</div>
                  <div className="text-gray-600">Evaluated</div>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <BookOpen className="h-5 w-5 text-orange-600 mx-auto mb-1" />
                  <div className="font-medium">Streams</div>
                  <div className="text-gray-600">Matching</div>
                </div>
              </div>
              <Button onClick={handleComplete} className="w-full bg-blue-600 hover:bg-blue-700">
                View AI-Powered Stream Suggestions <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">CareerCompass</span>
          </Link>
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            Enhanced Stream Assessment
          </Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-2xl font-bold text-gray-900">Stream Selection Assessment</h1>
              <span className="text-sm text-gray-600">
                {currentQuestion + 1} of {enhancedQuizQuestions.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-gray-600 mt-2">
              Answer thoughtfully to get AI-powered stream recommendations tailored for you
            </p>
          </div>

          {/* Question Card */}
          <Card className="border-0 shadow-xl mb-6">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge
                  variant="outline"
                  className={`
                    ${currentQ.category === "personality" ? "bg-blue-50 text-blue-700" : ""}
                    ${currentQ.category === "interests" ? "bg-green-50 text-green-700" : ""}
                    ${currentQ.category === "skills" ? "bg-purple-50 text-purple-700" : ""}
                    ${currentQ.category === "values" ? "bg-orange-50 text-orange-700" : ""}
                    ${currentQ.category === "learning_style" ? "bg-pink-50 text-pink-700" : ""}
                  `}
                >
                  {currentQ.category.replace('_', ' ').toUpperCase()}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Weight: {currentQ.weight}/3
                </Badge>
              </div>
              <CardTitle className="text-xl leading-relaxed">{currentQ.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={currentAnswer?.optionIndex?.toString()}
                onValueChange={(value) => handleAnswer(currentQ.id, parseInt(value), currentQ.options[parseInt(value)])}
                className="space-y-3"
              >
                {currentQ.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-sm leading-relaxed">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={!currentAnswer}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
            >
              {currentQuestion === enhancedQuizQuestions.length - 1 ? "Complete Assessment" : "Next"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}