"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  TrendingUp, 
  FileText, 
  Star,
  MapPin,
  Clock,
  DollarSign,
  ArrowRight,
  RefreshCw,
  Heart,
  CheckCircle,
  Settings
} from "lucide-react"
import Link from "next/link"
import { generatePersonalizedRecommendations } from "@/lib/personalized-ai"
import type { UserProfile, AIRecommendations } from "@/lib/types"
import { createClient } from "@/lib/client"
import { useAuth } from "@/components/auth-provider"

export default function PersonalizedDashboard() {
  const { user } = useAuth()
  const [recommendations, setRecommendations] = useState<AIRecommendations | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const supabase = createClient()

  useEffect(() => {
    loadRecommendations()
  }, [user])

  const loadRecommendations = async () => {
    if (!user) return

    try {
      setLoading(true)

      // Get user profile
      const { data: profileData, error: profileError } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (profileError) {
        console.error('Error fetching profile:', profileError)
        alert("Please complete your profile setup first")
        return
      }

      if (!profileData) {
        console.error('No profile data found')
        return
      }

      setUserProfile(profileData)

      // Mock data for courses and colleges (in real implementation, fetch from database)
      const mockCourses = [
        {
          id: "1",
          title: "B.Tech Computer Science",
          category: "Engineering",
          description: "Comprehensive computer science program",
          skills: ["Programming", "Algorithms", "System Design"],
          careerOutcomes: ["Software Engineer", "Data Scientist"],
          prerequisites: ["Physics", "Chemistry", "Mathematics"],
          duration: "4 years",
          averageSalary: "₹6-12 LPA"
        },
        {
          id: "2",
          title: "Bachelor of Medicine (MBBS)",
          category: "Medicine",
          description: "Comprehensive medical education program",
          skills: ["Medical Knowledge", "Patient Care", "Critical Thinking"],
          careerOutcomes: ["Doctor", "Surgeon", "Medical Researcher"],
          prerequisites: ["Physics", "Chemistry", "Biology"],
          duration: "5.5 years",
          averageSalary: "₹5-25 LPA"
        },
        {
          id: "3",
          title: "Bachelor of Business Administration",
          category: "Business",
          description: "Comprehensive business management program",
          skills: ["Leadership", "Analytics", "Communication"],
          careerOutcomes: ["Business Manager", "Consultant", "Entrepreneur"],
          prerequisites: ["Mathematics", "English"],
          duration: "3 years",
          averageSalary: "₹4-10 LPA"
        }
      ]

      const mockColleges = [
        {
          id: "1",
          name: "Indian Institute of Technology Delhi",
          location: { city: "Delhi", state: "Delhi" },
          type: "Government",
          courses: ["B.Tech CSE", "B.Tech EE"],
          fees: { min: 200000, max: 250000 },
          placements: { percentage: 95, averagePackage: "₹15 LPA" },
          established: 1961
        },
        {
          id: "2",
          name: "All India Institute of Medical Sciences",
          location: { city: "Delhi", state: "Delhi" },
          type: "Government",
          courses: ["MBBS", "MD", "MS"],
          fees: { min: 50000, max: 100000 },
          placements: { percentage: 100, averagePackage: "₹12 LPA" },
          established: 1956
        }
      ]

      // Generate AI recommendations
      console.log('Generating recommendations for profile:', profileData)
      const aiRecommendations = await generatePersonalizedRecommendations(
        profileData,
        mockCourses,
        mockColleges
      )

      console.log('Generated recommendations:', aiRecommendations)
      setRecommendations(aiRecommendations)
    } catch (error) {
      console.error('Error loading recommendations:', error)
      alert(`Failed to load recommendations: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  const refreshRecommendations = async () => {
    setRefreshing(true)
    await loadRecommendations()
    setRefreshing(false)
    alert("Recommendations updated!")
  }

  if (!userProfile) {
    return (
      <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-purple-50">
        <CardContent className="p-8 text-center">
          <div className="max-w-md mx-auto">
            <GraduationCap className="h-16 w-16 text-blue-600 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold mb-4 text-gray-900">Complete Your Profile</h3>
            <p className="text-gray-600 mb-6 text-lg">
              Set up your personalized profile to unlock AI-powered recommendations tailored specifically for you
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                Personalized course recommendations
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                Nearby college suggestions
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                Career path guidance
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                Study material recommendations
              </div>
            </div>
            <Link href="/profile/setup">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl mt-6 shadow-lg hover:shadow-xl transition-all">
                <Sparkles className="mr-2 h-5 w-5" />
                Complete Profile Setup
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (loading) {
    return (
      <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-green-50">
        <CardContent className="p-8 text-center">
          <div className="max-w-md mx-auto">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-6"></div>
              <Sparkles className="h-6 w-6 text-blue-600 absolute top-5 left-1/2 transform -translate-x-1/2" />
            </div>
            <h3 className="text-2xl font-semibold mb-4 text-gray-900">Generating Your Recommendations</h3>
            <p className="text-gray-600 mb-4">Our AI is analyzing your profile to create personalized suggestions...</p>
            <div className="space-y-2 text-sm text-gray-500">
              <p>✨ Analyzing academic interests</p>
              <p>🎯 Matching career aspirations</p>
              <p>📚 Finding suitable courses</p>
              <p>🏫 Locating nearby colleges</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Your AI Recommendations</h2>
              <p className="text-gray-600">Powered by advanced machine learning</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 px-3 py-1">
            <Heart className="h-3 w-3 mr-1" />
            {userProfile?.academic_interests?.length || 0} Interests
          </Badge>
          <Button 
            variant="outline" 
            onClick={refreshRecommendations} 
            disabled={refreshing}
            className="bg-white hover:bg-gray-50 border-gray-200 shadow-sm"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Updating...' : 'Refresh'}
          </Button>
        </div>
      </div>

      {/* Enhanced Profile Summary */}
      <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 text-white mb-8 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-green-600/90"></div>
        <CardContent className="p-8 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Welcome, {userProfile.full_name || 'Student'}!</h3>
                  <p className="text-blue-100 text-lg">
                    {userProfile.age} years • {userProfile.class} • {userProfile.city}, {userProfile.state}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold">{userProfile.academic_interests?.length || 0}</div>
                  <div className="text-sm text-blue-100">Academic Interests</div>
                </div>
                <div className="text-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold">{userProfile.preferred_subjects?.length || 0}</div>
                  <div className="text-sm text-blue-100">Favorite Subjects</div>
                </div>
                <div className="text-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold">{userProfile.career_aspirations?.length || 0}</div>
                  <div className="text-sm text-blue-100">Career Goals</div>
                </div>
                <div className="text-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold">{userProfile.study_hours_per_day || 0}h</div>
                  <div className="text-sm text-blue-100">Daily Study</div>
                </div>
              </div>

              {userProfile.academic_interests && userProfile.academic_interests.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {userProfile.academic_interests.slice(0, 5).map(interest => (
                    <Badge key={interest} className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                      {interest}
                    </Badge>
                  ))}
                  {userProfile.academic_interests.length > 5 && (
                    <Badge className="bg-white/20 text-white border-white/30">
                      +{userProfile.academic_interests.length - 5} more
                    </Badge>
                  )}
                </div>
              )}
            </div>
            <div className="text-right">
              <Link href="/profile/setup">
                <Button variant="outline" className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations Tabs */}
      <Tabs defaultValue="courses" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="courses" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            <span className="hidden sm:inline">Courses</span>
          </TabsTrigger>
          <TabsTrigger value="colleges" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            <span className="hidden sm:inline">Colleges</span>
          </TabsTrigger>
          <TabsTrigger value="careers" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden sm:inline">Careers</span>
          </TabsTrigger>
          <TabsTrigger value="materials" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Materials</span>
          </TabsTrigger>
        </TabsList>

        {/* Course Recommendations */}
        <TabsContent value="courses" className="mt-6">
          <div className="space-y-4">
            {recommendations?.courses?.map((course, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{course.title}</h3>
                        <Badge className="bg-blue-100 text-blue-700">{course.category}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {course.fees}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-3">{course.reasoning}</p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {course.careerOutcomes.slice(0, 3).map((outcome, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {outcome}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="font-semibold">{course.matchScore}%</span>
                      </div>
                      <span className="text-sm text-gray-600">Match</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Progress value={course.matchScore} className="flex-1 mr-4" />
                    <Link href={`/courses/${course.courseId}`}>
                      <Button variant="outline" size="sm">
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* College Recommendations */}
        <TabsContent value="colleges" className="mt-6">
          <div className="space-y-4">
            {recommendations?.colleges?.map((college, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{college.name}</h3>
                        <Badge className="bg-green-100 text-green-700">{college.type}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {college.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {college.fees}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-3">{college.reasoning}</p>
                      <div className="text-sm text-gray-600">
                        <strong>Placements:</strong> {college.placements}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="font-semibold">{college.matchScore}%</span>
                      </div>
                      <span className="text-sm text-gray-600">Match</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Progress value={college.matchScore} className="flex-1 mr-4" />
                    <Link href={`/colleges/${college.collegeId}`}>
                      <Button variant="outline" size="sm">
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Career Recommendations */}
        <TabsContent value="careers" className="mt-6">
          <div className="space-y-4">
            {recommendations?.careers?.map((career, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{career.title}</h3>
                        <Badge className="bg-purple-100 text-purple-700">{career.category}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {career.salaryRange}
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-4 w-4" />
                          {career.demandLevel} Demand
                        </div>
                      </div>
                      <p className="text-gray-700 mb-3">{career.reasoning}</p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {career.skillsRequired.slice(0, 4).map((skill, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="font-semibold">{career.matchScore}%</span>
                      </div>
                      <span className="text-sm text-gray-600">Match</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Progress value={career.matchScore} className="flex-1 mr-4" />
                    <Link href={`/careers/${career.careerId}`}>
                      <Button variant="outline" size="sm">
                        Explore Career <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Study Materials */}
        <TabsContent value="materials" className="mt-6">
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations?.studyMaterials?.map((material, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{material.title}</h3>
                        <Badge className={`${material.cost === 'free' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                          {material.cost}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <span>{material.subject}</span>
                        <span>{material.type}</span>
                        <span>{material.difficulty}</span>
                      </div>
                      <p className="text-gray-700 mb-3">{material.reasoning}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="font-semibold">{material.matchScore}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Progress value={material.matchScore} className="flex-1 mr-4" />
                    {material.url && (
                      <Link href={material.url} target="_blank">
                        <Button variant="outline" size="sm">
                          Access <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}