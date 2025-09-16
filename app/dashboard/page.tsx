"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PersonalizedDashboard from "@/components/recommendations/personalized-dashboard"
import {
  GraduationCap,
  User,
  BookOpen,
  Target,
  Calendar,
  Bell,
  TrendingUp,
  Award,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Plus,
  Settings,
  Download,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/client"

// Course Career Mapping Component
const CourseCareerMapping = () => {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)

  const courseData = {
    "B.A. (Bachelor of Arts)": {
      color: "bg-purple-500",
      borderColor: "border-purple-200",
      description: "Liberal arts education focusing on humanities, social sciences, and languages",
      duration: "3 years",
      industries: [
        "Media & Journalism",
        "Education & Training",
        "Government & Public Service",
        "NGOs & Social Work",
        "Arts & Entertainment",
        "Tourism & Hospitality"
      ],
      governmentExams: [
        "UPSC Civil Services",
        "SSC CGL/CHSL",
        "Banking Exams (SBI, IBPS)",
        "Teaching Exams (CTET, TET)",
        "Railway Recruitment",
        "State Public Service Commission"
      ],
      privateJobs: [
        "Content Writer/Editor",
        "HR Executive",
        "Sales & Marketing",
        "Customer Service",
        "Social Media Manager",
        "Event Manager"
      ],
      entrepreneurship: [
        "Content Creation Agency",
        "Educational Institute",
        "Event Management",
        "Travel & Tourism",
        "Art Gallery/Studio",
        "Digital Marketing Agency"
      ],
      higherEducation: [
        "M.A. in specialized subjects",
        "MBA",
        "B.Ed. for Teaching",
        "Mass Communication",
        "Social Work (MSW)",
        "Law (LLB)"
      ]
    },
    "B.Sc. (Bachelor of Science)": {
      color: "bg-green-500",
      borderColor: "border-green-200",
      description: "Science-based education in mathematics, physics, chemistry, biology, and technology",
      duration: "3 years",
      industries: [
        "Healthcare & Pharmaceuticals",
        "Research & Development",
        "Information Technology",
        "Environmental Science",
        "Agriculture & Food",
        "Manufacturing & Quality Control"
      ],
      governmentExams: [
        "UPSC Engineering Services",
        "DRDO Scientist",
        "ISRO Scientist",
        "Forest Service Exam",
        "Medical Officer Exams",
        "Agricultural Officer Exams"
      ],
      privateJobs: [
        "Software Developer",
        "Data Analyst",
        "Research Associate",
        "Quality Control Analyst",
        "Lab Technician",
        "Environmental Consultant"
      ],
      entrepreneurship: [
        "Biotech Startup",
        "Software Company",
        "Environmental Consulting",
        "Food Processing",
        "Educational Technology",
        "Healthcare Services"
      ],
      higherEducation: [
        "M.Sc. in specialized fields",
        "M.Tech./M.E.",
        "MCA",
        "MBA",
        "PhD for Research",
        "Medical Courses (if eligible)"
      ]
    },
    "B.Com. (Bachelor of Commerce)": {
      color: "bg-blue-500",
      borderColor: "border-blue-200",
      description: "Commerce education focusing on accounting, finance, economics, and business",
      duration: "3 years",
      industries: [
        "Banking & Finance",
        "Accounting & Auditing",
        "Insurance",
        "Stock Market & Trading",
        "Corporate Sector",
        "Taxation & Consulting"
      ],
      governmentExams: [
        "Banking Exams (SBI, IBPS)",
        "SSC CGL",
        "UPSC Civil Services",
        "Income Tax Officer",
        "Customs & Central Excise",
        "Auditor & Accountant Posts"
      ],
      privateJobs: [
        "Accountant",
        "Financial Analyst",
        "Tax Consultant",
        "Banking Associate",
        "Insurance Agent",
        "Investment Advisor"
      ],
      entrepreneurship: [
        "CA/CS Practice",
        "Financial Consulting",
        "Tax Advisory Services",
        "Investment Firm",
        "Accounting Services",
        "Business Consulting"
      ],
      higherEducation: [
        "M.Com.",
        "MBA",
        "CA (Chartered Accountant)",
        "CS (Company Secretary)",
        "CMA (Cost & Management)",
        "LLB"
      ]
    },
    "BBA (Bachelor of Business Administration)": {
      color: "bg-orange-500",
      borderColor: "border-orange-200",
      description: "Business administration focusing on management, marketing, and entrepreneurship",
      duration: "3 years",
      industries: [
        "Corporate Management",
        "Marketing & Sales",
        "Human Resources",
        "Operations Management",
        "Consulting",
        "E-commerce & Retail"
      ],
      governmentExams: [
        "Banking Exams",
        "SSC CGL",
        "Management Trainee Posts",
        "Public Sector Enterprise Exams",
        "Administrative Services",
        "Marketing Officer Exams"
      ],
      privateJobs: [
        "Business Analyst",
        "Marketing Executive",
        "HR Executive",
        "Operations Manager",
        "Sales Manager",
        "Project Coordinator"
      ],
      entrepreneurship: [
        "Startup Ventures",
        "E-commerce Business",
        "Marketing Agency",
        "Consulting Firm",
        "Retail Business",
        "Service-based Company"
      ],
      higherEducation: [
        "MBA",
        "PGDM",
        "M.Com.",
        "Specialized Management Courses",
        "International Business",
        "Digital Marketing"
      ]
    },
    "B.Tech/B.E. (Engineering)": {
      color: "bg-red-500",
      borderColor: "border-red-200",
      description: "Technical education in various engineering disciplines",
      duration: "4 years",
      industries: [
        "Information Technology",
        "Manufacturing & Automotive",
        "Telecommunications",
        "Construction & Infrastructure",
        "Aerospace & Defense",
        "Energy & Power"
      ],
      governmentExams: [
        "UPSC Engineering Services",
        "GATE",
        "PSU Exams",
        "Railway Engineering",
        "Defense Services",
        "DRDO/ISRO Scientist"
      ],
      privateJobs: [
        "Software Engineer",
        "Design Engineer",
        "Project Manager",
        "Technical Consultant",
        "Product Manager",
        "Research Engineer"
      ],
      entrepreneurship: [
        "Tech Startup",
        "Software Company",
        "Manufacturing Unit",
        "Consulting Services",
        "Innovation Labs",
        "Product Development"
      ],
      higherEducation: [
        "M.Tech./M.E.",
        "MBA",
        "PhD",
        "MS abroad",
        "Specialized Certifications",
        "Management Programs"
      ]
    },
    "Medical (MBBS/BDS/BAMS)": {
      color: "bg-pink-500",
      borderColor: "border-pink-200",
      description: "Medical education for healthcare and wellness",
      duration: "4.5-5.5 years",
      industries: [
        "Healthcare & Hospitals",
        "Pharmaceuticals",
        "Medical Research",
        "Public Health",
        "Medical Tourism",
        "Healthcare Technology"
      ],
      governmentExams: [
        "NEET PG",
        "UPSC Medical Officer",
        "SSC Medical Posts",
        "Railway Medical",
        "Defense Medical Services",
        "State Medical Services"
      ],
      privateJobs: [
        "Doctor/Physician",
        "Medical Researcher",
        "Hospital Administrator",
        "Pharmaceutical Sales",
        "Medical Writer",
        "Health Consultant"
      ],
      entrepreneurship: [
        "Private Clinic/Hospital",
        "Diagnostic Center",
        "Telemedicine Services",
        "Medical Equipment",
        "Health Tech Startup",
        "Wellness Center"
      ],
      higherEducation: [
        "MD/MS Specialization",
        "DNB",
        "Fellowship Programs",
        "PhD in Medical Sciences",
        "MPH (Public Health)",
        "Healthcare Management"
      ]
    }
  }

  const courseKeys = Object.keys(courseData)

  return (
    <div className="space-y-6">
      {/* Course Selection Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {courseKeys.map((course) => {
          const data = courseData[course as keyof typeof courseData]
          const isSelected = selectedCourse === course
          return (
            <button
              key={course}
              onClick={() => setSelectedCourse(isSelected ? null : course)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left hover:shadow-md ${
                isSelected
                  ? `${data.color} text-white border-transparent`
                  : `bg-white hover:bg-gray-50 ${data.borderColor}`
              }`}
            >
              <div className="text-sm font-medium leading-tight">
                {course.split(' ')[0]}
              </div>
              <div className="text-xs mt-1 opacity-75">
                {data.duration}
              </div>
            </button>
          )
        })}
      </div>

      {/* Course Details */}
      {selectedCourse && (
        <div className="bg-gray-50 rounded-xl p-6 border">
          <div className="flex items-start gap-4 mb-6">
            <div className={`w-16 h-16 ${courseData[selectedCourse as keyof typeof courseData].color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
              {selectedCourse.split(' ')[0]}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedCourse}</h3>
              <p className="text-gray-600 mb-2">{courseData[selectedCourse as keyof typeof courseData].description}</p>
              <Badge className="bg-blue-100 text-blue-700">
                Duration: {courseData[selectedCourse as keyof typeof courseData].duration}
              </Badge>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Industries */}
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                Key Industries
              </h4>
              <div className="space-y-2">
                {courseData[selectedCourse as keyof typeof courseData].industries.map((industry, index) => (
                  <div key={index} className="text-sm text-gray-600 flex items-center gap-2">
                    <ArrowRight className="h-3 w-3 text-purple-500" />
                    {industry}
                  </div>
                ))}
              </div>
            </div>

            {/* Government Exams */}
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Government Exams
              </h4>
              <div className="space-y-2">
                {courseData[selectedCourse as keyof typeof courseData].governmentExams.map((exam, index) => (
                  <div key={index} className="text-sm text-gray-600 flex items-center gap-2">
                    <ArrowRight className="h-3 w-3 text-green-500" />
                    {exam}
                  </div>
                ))}
              </div>
            </div>

            {/* Private Jobs */}
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                Private Jobs
              </h4>
              <div className="space-y-2">
                {courseData[selectedCourse as keyof typeof courseData].privateJobs.map((job, index) => (
                  <div key={index} className="text-sm text-gray-600 flex items-center gap-2">
                    <ArrowRight className="h-3 w-3 text-blue-500" />
                    {job}
                  </div>
                ))}
              </div>
            </div>

            {/* Higher Education */}
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                Higher Education
              </h4>
              <div className="space-y-2">
                {courseData[selectedCourse as keyof typeof courseData].higherEducation.map((edu, index) => (
                  <div key={index} className="text-sm text-gray-600 flex items-center gap-2">
                    <ArrowRight className="h-3 w-3 text-orange-500" />
                    {edu}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Entrepreneurship Section */}
          <div className="mt-6 bg-white rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              Entrepreneurship Opportunities
            </h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {courseData[selectedCourse as keyof typeof courseData].entrepreneurship.map((opportunity, index) => (
                <div key={index} className="text-sm text-gray-600 flex items-center gap-2 p-2 bg-red-50 rounded">
                  <ArrowRight className="h-3 w-3 text-red-500" />
                  {opportunity}
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/courses">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <BookOpen className="h-4 w-4 mr-2" />
                Explore Courses
              </Button>
            </Link>
            <Link href="/colleges">
              <Button variant="outline">
                <MapPin className="h-4 w-4 mr-2" />
                Find Colleges
              </Button>
            </Link>
            <Link href="/careers">
              <Button variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Career Details
              </Button>
            </Link>
          </div>
        </div>
      )}

      {!selectedCourse && (
        <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <GraduationCap className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 font-medium">Select a course above to explore career pathways</p>
          <p className="text-sm text-gray-500 mt-2">
            Discover industries, government exams, private jobs, and entrepreneurship opportunities
          </p>
        </div>
      )}
    </div>
  )
}

interface UserData {
  name: string
  email: string
  class: string
  stream: string
  location: string
  profileCompletion: number
  assessmentCompleted: boolean
  assessmentScore: number
  personalityType: string
  topInterests: string[]
  recommendedCareers: string[]
  currentGoals: Goal[]
  applications: Application[]
  timeline: TimelineEvent[]
  notifications: Notification[]
  recentActivity: Activity[]
}

interface Goal {
  id: number
  title: string
  progress: number
  deadline: string
  status: string
}

interface Application {
  id: number
  college: string
  course: string
  status: string
  deadline: string
  fees: string
}

interface TimelineEvent {
  id: number
  title: string
  description: string
  date: string
  status: string
  type: string
}

interface Notification {
  id: number
  title: string
  message: string
  type: string
  date: string
}

interface Activity {
  id: number
  action: string
  date: string
  type: string
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")
  const [userData, setUserData] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function loadUserData() {
      try {
        // Get current user
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        
        if (authError || !user) {
          router.push("/login")
          return
        }

        // Get user profile data
        const { data: profileData, error: profileError } = await supabase
          .from("user_profiles")
          .select("*")
          .eq("id", user.id)
          .single()

        if (profileError) {
          console.error("Error fetching profile:", profileError)
          setError("Failed to load profile data")
          setLoading(false)
          return
        }

        // Set user data with defaults for missing fields
        setUserData({
          name: profileData?.full_name || "User",
          email: profileData?.email || user.email,
          class: profileData?.class || "Not specified",
          stream: "Science (PCM)", // You can add this to your profile table
          location: `${profileData?.city || "Unknown"}, ${profileData?.state || "Unknown"}`,
          profileCompletion: calculateProfileCompletion(profileData),
          assessmentCompleted: false, // You can track this in a separate table
          assessmentScore: 0,
          personalityType: "Not assessed",
          topInterests: [], // You can add this to profile or separate table
          recommendedCareers: [], // Based on assessment results
          currentGoals: [], // You can create a separate goals table
          applications: [], // You can create a separate applications table
          timeline: [], // Default timeline based on class
          notifications: [],
          recentActivity: [],
        })
        
        setLoading(false)
      } catch (err) {
        console.error("Error loading user data:", err)
        setError("Failed to load user data")
        setLoading(false)
      }
    }

    loadUserData()
  }, [router, supabase])

  const calculateProfileCompletion = (profile: any) => {
    if (!profile) return 0
    
    const fields = ['full_name', 'email', 'class', 'state', 'city']
    const completedFields = fields.filter(field => profile[field] && profile[field].trim() !== '')
    return Math.round((completedFields.length / fields.length) * 100)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/login")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-8 w-8 mx-auto mb-4 text-red-600" />
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    )
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <User className="h-8 w-8 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600">No user data found</p>
        </div>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700"
      case "in-progress":
        return "bg-blue-100 text-blue-700"
      case "pending":
        return "bg-yellow-100 text-yellow-700"
      case "urgent":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getTimelineStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-600"
      case "upcoming":
        return "bg-blue-600"
      case "pending":
        return "bg-yellow-600"
      case "conditional":
        return "bg-purple-600"
      default:
        return "bg-gray-400"
    }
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
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              Sign Out
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                {userData.name
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")}
              </div>
              <span className="font-medium">{userData.name}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {userData.name.split(" ")[0]}!</h1>
          <p className="text-gray-600">Track your progress and stay on top of your educational journey.</p>
        </div>

        {/* Personalized Recommendations Section */}
        <div className="mb-8">
          <PersonalizedDashboard />
        </div>

        {/* Assessment Banner */}
        {!userData.assessmentCompleted && (
          <Card className="border-0 shadow-xl mb-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">🎯 Take Your Enhanced Stream Assessment</h3>
                  <p className="text-blue-100 mb-4">
                    Discover your ideal academic stream with our AI-powered assessment. Get personalized recommendations based on your personality, interests, and skills.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge className="bg-white/20 text-white border-white/30">
                      15 Questions
                    </Badge>
                    <Badge className="bg-white/20 text-white border-white/30">
                      AI-Powered Analysis
                    </Badge>
                    <Badge className="bg-white/20 text-white border-white/30">
                      Personalized Results
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-col gap-3 ml-6">
                  <Link href="/assessment/enhanced-quiz">
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8">
                      <Target className="h-5 w-5 mr-2" />
                      Start Assessment
                    </Button>
                  </Link>
                  <p className="text-xs text-blue-100 text-center">~10 minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Profile Completion</p>
                  <p className="text-2xl font-bold text-blue-600">{userData.profileCompletion}%</p>
                </div>
                <User className="h-8 w-8 text-blue-600" />
              </div>
              <Progress value={userData.profileCompletion} className="mt-3" />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Assessment Status</p>
                  {userData.assessmentCompleted ? (
                    <p className="text-2xl font-bold text-green-600">{userData.assessmentScore}%</p>
                  ) : (
                    <p className="text-lg font-bold text-orange-600">Not Taken</p>
                  )}
                </div>
                <Target className="h-8 w-8 text-green-600" />
              </div>
              {userData.assessmentCompleted ? (
                <Badge className="mt-3 bg-green-100 text-green-700">Completed</Badge>
              ) : (
                <Link href="/assessment/enhanced-quiz">
                  <Button size="sm" className="mt-3 bg-blue-600 hover:bg-blue-700 w-full">
                    Take Assessment
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Goals</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {userData.currentGoals.filter((g: Goal) => g.status !== "completed").length}
                  </p>
                </div>
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <p className="text-xs text-gray-500 mt-3">
                {userData.currentGoals.filter((g: Goal) => g.status === "completed").length} completed
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Applications</p>
                  <p className="text-2xl font-bold text-orange-600">{userData.applications.length}</p>
                </div>
                <BookOpen className="h-8 w-8 text-orange-600" />
              </div>
              <p className="text-xs text-gray-500 mt-3">
                {userData.applications.filter((a: Application) => a.status === "submitted").length} submitted
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Assessment Prompt Card (if not completed) */}
              {!userData.assessmentCompleted && (
                <Card className="lg:col-span-3 border-0 shadow-lg bg-gradient-to-r from-purple-50 to-blue-50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                            <Target className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">Unlock Your Academic Potential</h3>
                            <p className="text-gray-600">Complete your stream assessment to get personalized recommendations</p>
                          </div>
                        </div>
                        <div className="grid md:grid-cols-3 gap-4 mb-4">
                          <div className="text-center p-3 bg-white rounded-lg">
                            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                              <User className="h-4 w-4 text-purple-600" />
                            </div>
                            <p className="text-sm font-medium">Personality Analysis</p>
                          </div>
                          <div className="text-center p-3 bg-white rounded-lg">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                              <BookOpen className="h-4 w-4 text-green-600" />
                            </div>
                            <p className="text-sm font-medium">Interest Mapping</p>
                          </div>
                          <div className="text-center p-3 bg-white rounded-lg">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                              <TrendingUp className="h-4 w-4 text-blue-600" />
                            </div>
                            <p className="text-sm font-medium">Career Matching</p>
                          </div>
                        </div>
                      </div>
                      <div className="ml-6">
                        <Link href="/assessment/enhanced-quiz">
                          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
                            <Target className="h-5 w-5 mr-2" />
                            Start Assessment
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Profile Summary */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Profile Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Current Status</p>
                      <p className="font-medium">
                        {userData.class} - {userData.stream}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="font-medium flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {userData.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Personality Type</p>
                      <Badge className="bg-blue-100 text-blue-700">{userData.personalityType}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Top Interests</p>
                      <div className="flex flex-wrap gap-2">
                        {userData.topInterests.length > 0 ? (
                          userData.topInterests.map((interest: string, index: number) => (
                            <Badge key={index} variant="outline" className="bg-green-50 text-green-700">
                              {interest}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-sm text-gray-500">Complete assessment to discover your interests</p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {userData.recentActivity.length > 0 ? (
                      userData.recentActivity.map((activity: Activity) => (
                        <div key={activity.id} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{activity.action}</p>
                            <p className="text-xs text-gray-500">{activity.date}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">No recent activity</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {userData.notifications.length > 0 ? (
                      userData.notifications.map((notification: Notification) => (
                        <div key={notification.id} className="border-l-4 border-blue-600 pl-4">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-medium">{notification.title}</h4>
                            <Badge className={`text-xs ${getStatusColor(notification.type)}`}>{notification.type}</Badge>
                          </div>
                          <p className="text-xs text-gray-600 mb-1">{notification.message}</p>
                          <p className="text-xs text-gray-500">{notification.date}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">No notifications</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Course-to-Career Path Mapping */}
            <div className="mt-8">
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                    Course-to-Career Path Mapping
                  </CardTitle>
                  <CardDescription>
                    Explore career pathways and opportunities for different degree programs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CourseCareerMapping />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="mt-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Educational Timeline
                </CardTitle>
                <CardDescription>Track important dates and milestones in your academic journey</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {userData.timeline.length > 0 ? (
                    userData.timeline.map((event: TimelineEvent, index: number) => (
                      <div key={event.id} className="relative">
                        {index < userData.timeline.length - 1 && (
                          <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200" />
                        )}
                        <div className="flex gap-4">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0 ${getTimelineStatusColor(event.status)}`}
                          >
                            {event.status === "completed" ? (
                              <CheckCircle className="h-6 w-6" />
                            ) : event.status === "upcoming" ? (
                              <Clock className="h-6 w-6" />
                            ) : event.status === "pending" ? (
                              <AlertCircle className="h-6 w-6" />
                            ) : (
                              <Calendar className="h-6 w-6" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-lg">{event.title}</h4>
                              <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                              <Badge variant="outline" className="bg-gray-50">
                                {event.type}
                              </Badge>
                            </div>
                            <p className="text-gray-600 mb-2">{event.description}</p>
                            <p className="text-sm text-gray-500">
                              <Calendar className="h-4 w-4 inline mr-1" />
                              {event.date}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500 py-8">No timeline events yet. Complete your profile to get personalized milestones.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="goals" className="mt-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Current Goals</h2>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Goal
              </Button>
            </div>
            <div className="space-y-4">
              {userData.currentGoals.length > 0 ? (
                userData.currentGoals.map((goal: Goal) => (
                  <Card key={goal.id} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg">{goal.title}</h3>
                        <Badge className={getStatusColor(goal.status)}>{goal.status}</Badge>
                      </div>
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Progress</span>
                          <span className="text-sm font-medium">{goal.progress}%</span>
                        </div>
                        <Progress value={goal.progress} className="h-2" />
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Deadline: {goal.deadline}</span>
                        <Button variant="outline" size="sm">
                          Update Progress
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Target className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500 mb-4">No goals set yet</p>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Set Your First Goal
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="applications" className="mt-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">College Applications</h2>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                New Application
              </Button>
            </div>
            <div className="space-y-4">
              {userData.applications.length > 0 ? (
                userData.applications.map((application: Application) => (
                  <Card key={application.id} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-lg">{application.college}</h3>
                          <p className="text-gray-600">{application.course}</p>
                        </div>
                        <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Annual Fees</p>
                          <p className="font-medium text-green-600">{application.fees}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Deadline</p>
                          <p className="font-medium">{application.deadline}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          {application.status === "draft" && (
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                              Complete
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <BookOpen className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500 mb-4">No applications yet</p>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Start Your First Application
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="recommendations" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Recommended Careers
                  </CardTitle>
                  <CardDescription>Based on your assessment results</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {userData.recommendedCareers.length > 0 ? (
                      userData.recommendedCareers.map((career: string, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                          <span className="font-medium">{career}</span>
                          <Link href="/careers">
                            <Button variant="ghost" size="sm">
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-4">
                        <TrendingUp className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500">Complete your assessment to get career recommendations</p>
                      </div>
                    )}
                  </div>
                  <Link href="/careers">
                    <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">Explore All Career Paths</Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>Common tasks and resources</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {!userData.assessmentCompleted && (
                      <Link href="/assessment/enhanced-quiz">
                        <Button className="w-full justify-start bg-blue-600 hover:bg-blue-700 text-white">
                          <Target className="h-4 w-4 mr-2" />
                          Take Enhanced Stream Assessment
                        </Button>
                      </Link>
                    )}
                    {userData.assessmentCompleted && (
                      <Link href="/assessment/stream-suggestions">
                        <Button variant="outline" className="w-full justify-start bg-green-50 border-green-200 text-green-700 hover:bg-green-100">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          View Assessment Results
                        </Button>
                      </Link>
                    )}
                    <Link href="/assessment/enhanced-quiz">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Target className="h-4 w-4 mr-2" />
                        {userData.assessmentCompleted ? 'Retake Assessment' : 'Take Assessment'}
                      </Button>
                    </Link>
                    <Link href="/courses">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Explore Courses
                      </Button>
                    </Link>
                    <Link href="/colleges">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <MapPin className="h-4 w-4 mr-2" />
                        Find Colleges
                      </Button>
                    </Link>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Download className="h-4 w-4 mr-2" />
                      Download Reports
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Settings className="h-4 w-4 mr-2" />
                      Account Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
