"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  GraduationCap, 
  Brain, 
  Target, 
  TrendingUp, 
  BookOpen, 
  Users, 
  ArrowRight, 
  Download, 
  Share2,
  Loader2,
  GitCompare,
  Sparkles
} from "lucide-react"
import Link from "next/link"
import { generateStreamSuggestions, type StreamSuggestion, type QuizResponse } from "@/lib/gemini"
import { useAuth } from "@/components/auth-provider"

export default function StreamSuggestionsPage() {
  const [streamSuggestions, setStreamSuggestions] = useState<StreamSuggestion[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [selectedStreams, setSelectedStreams] = useState<string[]>([])
  const { user } = useAuth()

  useEffect(() => {
    const loadSuggestions = async () => {
      try {
        const storedResponses = localStorage.getItem('enhancedQuizResponses')
        if (!storedResponses) {
          setError("No quiz responses found. Please take the assessment first.")
          setLoading(false)
          return
        }

        const responses: QuizResponse[] = JSON.parse(storedResponses)
        const suggestions = await generateStreamSuggestions(responses)
        setStreamSuggestions(suggestions)
      } catch (err) {
        console.error("Error loading suggestions:", err)
        setError("Failed to load stream suggestions. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    loadSuggestions()
  }, [])

  const handleStreamSelection = (stream: string) => {
    setSelectedStreams(prev => {
      if (prev.includes(stream)) {
        return prev.filter(s => s !== stream)
      } else if (prev.length < 2) {
        return [...prev, stream]
      } else {
        return [prev[1], stream] // Replace oldest selection
      }
    })
  }

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case "High":
        return "bg-green-100 text-green-700"
      case "Medium":
        return "bg-yellow-100 text-yellow-700"
      case "Low":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <Card className="w-full max-w-md border-0 shadow-xl text-center">
          <CardContent className="p-6">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Analyzing Your Responses</h3>
            <p className="text-gray-600">AI is generating personalized stream recommendations...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <Card className="w-full max-w-md border-0 shadow-xl text-center">
          <CardContent className="p-6">
            <div className="text-red-500 mb-4">Error</div>
            <p className="text-gray-600 mb-4">{error}</p>
            <Link href="/assessment/enhanced-quiz">
              <Button>Retake Assessment</Button>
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
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download Report
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">AI-Powered Stream Recommendations</h1>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Based on your comprehensive assessment, our AI has analyzed your personality, interests, and skills to recommend the most suitable academic streams.
            </p>
          </div>

          {/* Stream Recommendations */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {streamSuggestions.map((suggestion, index) => (
              <Card 
                key={index} 
                className={`border-0 shadow-xl cursor-pointer transition-all hover:shadow-2xl ${
                  selectedStreams.includes(suggestion.stream) ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                }`}
                onClick={() => handleStreamSelection(suggestion.stream)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-blue-100 text-blue-700">
                      Rank #{index + 1}
                    </Badge>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{suggestion.suitabilityScore}% match</span>
                      <Progress value={suggestion.suitabilityScore} className="w-16 h-2" />
                    </div>
                  </div>
                  <CardTitle className="text-xl">{suggestion.stream}</CardTitle>
                  <div className="flex items-center justify-between">
                    <Badge className={getDemandColor(suggestion.marketDemand)}>
                      {suggestion.marketDemand} Demand
                    </Badge>
                    {/* <span className="text-sm font-medium text-green-600">{suggestion.expectedSalary}</span> */}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Core Subjects</h4>
                      <div className="flex flex-wrap gap-1">
                        {suggestion.subjects.map((subject, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Why This Stream?</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {suggestion.reasoning}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-2">Career Paths</h4>
                      <div className="space-y-1">
                        {suggestion.careerPaths.slice(0, 3).map((career, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs">
                            <TrendingUp className="h-3 w-3 text-green-600" />
                            <span>{career}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {selectedStreams.includes(suggestion.stream) && (
                    <Badge className="mt-4 bg-blue-600 text-white">
                      Selected for Comparison
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Comparison Section */}
          {selectedStreams.length > 0 && (
            <Card className="border-0 shadow-xl mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GitCompare className="h-5 w-5" />
                  Stream Comparison
                </CardTitle>
                <CardDescription>
                  {selectedStreams.length === 1 
                    ? `You've selected ${selectedStreams[0]}. Select another stream to compare.`
                    : `Comparing ${selectedStreams.join(' vs ')}`
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedStreams.length === 2 ? (
                  <Link href={`/assessment/stream-comparison?stream1=${encodeURIComponent(selectedStreams[0])}&stream2=${encodeURIComponent(selectedStreams[1])}`}>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      View Detailed Comparison <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                ) : (
                  <p className="text-gray-600 text-center py-4">
                    Select 2 streams to enable detailed comparison
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Additional Resources */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Explore Courses
                </CardTitle>
                <CardDescription>
                  Find specific courses within your recommended streams
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/courses">
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    Browse Courses <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Find Colleges
                </CardTitle>
                <CardDescription>
                  Discover colleges offering your preferred streams
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/colleges">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Explore Colleges <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}