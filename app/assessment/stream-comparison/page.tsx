"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  GraduationCap, 
  ArrowLeft, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  BookOpen,
  Loader2,
  ArrowRight,
  Target,
  Award
} from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { compareStreams, type CourseComparison, type QuizResponse } from "@/lib/gemini"
import { useAuth } from "@/components/auth-provider"

export default function StreamComparisonPage() {
  const [comparison, setComparison] = useState<CourseComparison | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const searchParams = useSearchParams()
  const { user } = useAuth()
  
  const stream1 = searchParams.get('stream1') || ''
  const stream2 = searchParams.get('stream2') || ''

  useEffect(() => {
    const loadComparison = async () => {
      if (!stream1 || !stream2) {
        setError("Invalid stream parameters")
        setLoading(false)
        return
      }

      try {
        const storedResponses = localStorage.getItem('enhancedQuizResponses')
        if (!storedResponses) {
          setError("No quiz responses found")
          setLoading(false)
          return
        }

        const responses: QuizResponse[] = JSON.parse(storedResponses)
        const comparisonResult = await compareStreams(stream1, stream2, responses)
        setComparison(comparisonResult)
      } catch (err) {
        console.error("Error loading comparison:", err)
        setError("Failed to load comparison")
      } finally {
        setLoading(false)
      }
    }

    loadComparison()
  }, [stream1, stream2])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <Card className="w-full max-w-md border-0 shadow-xl text-center">
          <CardContent className="p-6">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Comparing Streams</h3>
            <p className="text-gray-600">AI is analyzing the differences between your selected streams...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error || !comparison) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <Card className="w-full max-w-md border-0 shadow-xl text-center">
          <CardContent className="p-6">
            <div className="text-red-500 mb-4">Error</div>
            <p className="text-gray-600 mb-4">{error || "Failed to load comparison"}</p>
            <Link href="/assessment/stream-suggestions">
              <Button>Back to Suggestions</Button>
            </Link>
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
          <Link href="/assessment/stream-suggestions">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Suggestions
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Stream Comparison</h1>
            <div className="flex items-center justify-center gap-4">
              <Badge className="bg-blue-100 text-blue-700 px-4 py-2 text-lg">
                {stream1}
              </Badge>
              <span className="text-2xl font-bold text-gray-400">VS</span>
              <Badge className="bg-green-100 text-green-700 px-4 py-2 text-lg">
                {stream2}
              </Badge>
            </div>
          </div>

          {/* Comparison Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Job Prospects */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Job Prospects
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {comparison.comparison.jobProspects}
                </p>
              </CardContent>
            </Card>

            {/* Salary Comparison */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  Salary Prospects
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {comparison.comparison.salaryComparison}
                </p>
              </CardContent>
            </Card>

            {/* Difficulty Level */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-purple-600" />
                  Academic Difficulty
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {comparison.comparison.difficultyLevel}
                </p>
              </CardContent>
            </Card>

            {/* Time to Employment */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-orange-600" />
                  Time to Employment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {comparison.comparison.timeToEmployment}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* AI Recommendation */}
          <Card className="border-0 shadow-xl mb-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                AI Recommendation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-blue-100 leading-relaxed text-lg">
                {comparison.comparison.recommendation}
              </p>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <BookOpen className="mr-2 h-4 w-4" />
                Explore Courses
              </Button>
            </Link>
            <Link href="/colleges">
              <Button variant="outline">
                <TrendingUp className="mr-2 h-4 w-4" />
                Find Colleges
              </Button>
            </Link>
            <Link href="/assessment/stream-suggestions">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to All Suggestions
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}