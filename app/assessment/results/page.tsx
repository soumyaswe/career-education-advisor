"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { GraduationCap, Brain, Target, Lightbulb, Users, ArrowRight, Download, Share2 } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth-provider"

// Mock results data - in a real app, this would come from the assessment processing
const assessmentResults = {
  personalityType: "Analytical Leader",
  topInterests: ["Technology", "Problem Solving", "Innovation"],
  strongestSkills: ["Critical Thinking", "Communication", "Project Management"],
  coreValues: ["Impact", "Growth", "Stability"],
  careerMatches: [
    { career: "Software Engineer", match: 92, description: "Design and develop software applications" },
    { career: "Data Scientist", match: 88, description: "Analyze complex data to drive business decisions" },
    { career: "Product Manager", match: 85, description: "Lead product development and strategy" },
    { career: "Systems Analyst", match: 82, description: "Analyze and improve computer systems" },
  ],
  recommendedStreams: [
    { stream: "Science (PCM)", suitability: 95, description: "Physics, Chemistry, Mathematics" },
    { stream: "Science (PCB)", suitability: 75, description: "Physics, Chemistry, Biology" },
    { stream: "Commerce", suitability: 70, description: "Business, Economics, Accounting" },
  ],
}

export default function AssessmentResultsPage() {
  const { user } = useAuth()
  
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
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Career Assessment Results</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Based on your responses, we've created a personalized career profile to guide your educational and career
              decisions.
            </p>
          </div>

          {/* Personality Overview */}
          <Card className="border-0 shadow-xl mb-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Brain className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">Your Personality Type</CardTitle>
                  <CardDescription>Core traits that define your working style</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-900 mb-2">{assessmentResults.personalityType}</h3>
                <p className="text-blue-700 leading-relaxed">
                  You are a natural problem-solver who enjoys taking charge of complex situations. You combine
                  analytical thinking with strong leadership skills, making you effective at both independent work and
                  team management. You thrive in environments that challenge your intellect and allow you to drive
                  meaningful change.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Analysis Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Interests */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-600" />
                  <CardTitle className="text-lg">Top Interests</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assessmentResults.topInterests.map((interest, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-gray-700">{interest}</span>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        High Match
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-purple-600" />
                  <CardTitle className="text-lg">Strongest Skills</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assessmentResults.strongestSkills.map((skill, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-gray-700">{skill}</span>
                      <Badge variant="outline" className="bg-purple-50 text-purple-700">
                        Strength
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Values */}
            <Card className="border-0 shadow-lg md:col-span-2">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-orange-600" />
                  <CardTitle className="text-lg">Core Values</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {assessmentResults.coreValues.map((value, index) => (
                    <Badge key={index} className="bg-orange-50 text-orange-700 px-4 py-2">
                      {value}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Career Recommendations */}
          <Card className="border-0 shadow-xl mb-8">
            <CardHeader>
              <CardTitle className="text-xl">Recommended Career Paths</CardTitle>
              <CardDescription>Careers that align with your personality, interests, and skills</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assessmentResults.careerMatches.map((career, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-lg">{career.career}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">{career.match}% match</span>
                        <Progress value={career.match} className="w-20 h-2" />
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{career.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Stream Recommendations */}
          <Card className="border-0 shadow-xl mb-8">
            <CardHeader>
              <CardTitle className="text-xl">Recommended Academic Streams</CardTitle>
              <CardDescription>Subject combinations that align with your career goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assessmentResults.recommendedStreams.map((stream, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-lg">{stream.stream}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">{stream.suitability}% suitable</span>
                        <Progress value={stream.suitability} className="w-20 h-2" />
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{stream.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-600 to-green-600 text-white">
            <CardHeader>
              <CardTitle className="text-xl">Ready for the Next Step?</CardTitle>
              <CardDescription className="text-blue-100">
                Explore colleges and courses that match your career goals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/courses" className="flex-1">
                  <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                    Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/colleges" className="flex-1">
                  <Button className="w-full bg-white/20 text-white hover:bg-white/30 border-white/30">
                    Find Colleges <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
