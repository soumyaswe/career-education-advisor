"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, ArrowLeft, ArrowRight, CheckCircle, Brain, Target, Users, Lightbulb } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"

interface Question {
  id: number
  category: "personality" | "interests" | "skills" | "values"
  question: string
  options: string[]
}

const assessmentQuestions: Question[] = [
  // Personality Questions
  {
    id: 1,
    category: "personality",
    question: "When working on a group project, you prefer to:",
    options: [
      "Take the lead and organize everyone",
      "Contribute ideas and collaborate equally",
      "Focus on specific tasks independently",
      "Support others and help where needed",
    ],
  },
  {
    id: 2,
    category: "personality",
    question: "In social situations, you typically:",
    options: [
      "Enjoy meeting new people and networking",
      "Prefer small group conversations",
      "Listen more than you speak",
      "Feel energized by large gatherings",
    ],
  },
  {
    id: 3,
    category: "personality",
    question: "When making decisions, you rely more on:",
    options: [
      "Logic and analytical thinking",
      "Intuition and gut feelings",
      "Past experiences and data",
      "Input from others and consensus",
    ],
  },

  // Interest Questions
  {
    id: 4,
    category: "interests",
    question: "Which activity sounds most appealing to you?",
    options: [
      "Designing a mobile app or website",
      "Conducting a scientific experiment",
      "Writing a creative story or article",
      "Organizing a community event",
    ],
  },
  {
    id: 5,
    category: "interests",
    question: "In your free time, you enjoy:",
    options: [
      "Reading about technology and innovation",
      "Exploring nature and outdoor activities",
      "Creating art, music, or crafts",
      "Playing sports or fitness activities",
    ],
  },
  {
    id: 6,
    category: "interests",
    question: "Which subject area interests you most?",
    options: [
      "Mathematics and Computer Science",
      "Biology and Environmental Science",
      "Literature and Social Sciences",
      "Business and Economics",
    ],
  },

  // Skills Questions
  {
    id: 7,
    category: "skills",
    question: "Your strongest skill is:",
    options: [
      "Problem-solving and critical thinking",
      "Communication and presentation",
      "Creative thinking and innovation",
      "Organization and time management",
    ],
  },
  {
    id: 8,
    category: "skills",
    question: "When learning something new, you prefer:",
    options: [
      "Hands-on practice and experimentation",
      "Reading detailed explanations",
      "Visual demonstrations and examples",
      "Group discussions and collaboration",
    ],
  },
  {
    id: 9,
    category: "skills",
    question: "You excel at:",
    options: [
      "Analyzing complex data and patterns",
      "Building relationships and networking",
      "Generating creative solutions",
      "Managing projects and deadlines",
    ],
  },

  // Values Questions
  {
    id: 10,
    category: "values",
    question: "In your ideal career, what matters most?",
    options: [
      "High salary and financial security",
      "Making a positive impact on society",
      "Creative freedom and self-expression",
      "Work-life balance and flexibility",
    ],
  },
  {
    id: 11,
    category: "values",
    question: "You would prefer a job that offers:",
    options: [
      "Opportunities for rapid advancement",
      "Stable employment and job security",
      "Variety and new challenges daily",
      "Recognition and public appreciation",
    ],
  },
  {
    id: 12,
    category: "values",
    question: "Your ideal work environment is:",
    options: [
      "Fast-paced and competitive",
      "Collaborative and team-oriented",
      "Quiet and independent",
      "Dynamic and constantly changing",
    ],
  },
]

export default function AssessmentPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [isCompleted, setIsCompleted] = useState(false)
  const router = useRouter()
  const { user } = useAuth()

  const progress = ((currentQuestion + 1) / assessmentQuestions.length) * 100

  const handleAnswer = (questionId: number, answerIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answerIndex }))
  }

  const handleNext = () => {
    if (currentQuestion < assessmentQuestions.length - 1) {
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
    // Process results and redirect to results page
    router.push("/assessment/results")
  }

  const currentQ = assessmentQuestions[currentQuestion]
  const currentAnswer = answers[currentQ?.id]

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-0 shadow-xl text-center">
          <CardHeader>
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Assessment Complete!</CardTitle>
            <CardDescription>
              Great job! We're analyzing your responses to create your personalized career profile.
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
                  <Users className="h-5 w-5 text-orange-600 mx-auto mb-1" />
                  <div className="font-medium">Values</div>
                  <div className="text-gray-600">Identified</div>
                </div>
              </div>
              <Button onClick={handleComplete} className="w-full bg-blue-600 hover:bg-blue-700">
                View My Results <ArrowRight className="ml-2 h-4 w-4" />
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
            Aptitude Assessment
          </Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-2xl font-bold text-gray-900">Career Assessment</h1>
              <span className="text-sm text-gray-600">
                {currentQuestion + 1} of {assessmentQuestions.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-gray-600 mt-2">
              Answer honestly to get the most accurate career recommendations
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
                  `}
                >
                  {currentQ.category.charAt(0).toUpperCase() + currentQ.category.slice(1)}
                </Badge>
              </div>
              <CardTitle className="text-xl text-balance">{currentQ.question}</CardTitle>
              <CardDescription>Select the option that best describes you</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={currentAnswer?.toString()}
                onValueChange={(value) => handleAnswer(currentQ.id, Number.parseInt(value))}
              >
                {currentQ.options.map((option, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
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
              className="flex items-center gap-2 bg-transparent"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              {assessmentQuestions.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index <= currentQuestion ? "bg-blue-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={handleNext}
              disabled={currentAnswer === undefined}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
            >
              {currentQuestion === assessmentQuestions.length - 1 ? "Complete" : "Next"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
