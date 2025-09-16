"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  GraduationCap,
  Search,
  Filter,
  BookOpen,
  Clock,
  Users,
  TrendingUp,
  Star,
  MapPin,
  IndianRupee,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

interface Course {
  id: string
  title: string
  category: string
  duration: string
  level: string
  matchPercentage: number
  description: string
  skills: string[]
  careerOutcomes: string[]
  averageSalary: string
  demandLevel: "High" | "Medium" | "Low"
  prerequisites: string[]
  colleges: number
  rating: number
}

const mockCourses: Course[] = [
  {
    id: "1",
    title: "Bachelor of Technology (Computer Science)",
    category: "Engineering",
    duration: "4 years",
    level: "Undergraduate",
    matchPercentage: 95,
    description:
      "Comprehensive program covering software development, algorithms, data structures, and emerging technologies.",
    skills: ["Programming", "Problem Solving", "System Design", "Database Management"],
    careerOutcomes: ["Software Engineer", "Data Scientist", "Product Manager", "Tech Lead"],
    averageSalary: "₹8-15 LPA",
    demandLevel: "High",
    prerequisites: ["Physics", "Chemistry", "Mathematics", "JEE Main/Advanced"],
    colleges: 450,
    rating: 4.8,
  },
  {
    id: "2",
    title: "Bachelor of Science (Data Science)",
    category: "Science",
    duration: "3 years",
    level: "Undergraduate",
    matchPercentage: 88,
    description: "Interdisciplinary program combining statistics, computer science, and domain expertise.",
    skills: ["Statistical Analysis", "Machine Learning", "Data Visualization", "Python/R"],
    careerOutcomes: ["Data Analyst", "ML Engineer", "Business Analyst", "Research Scientist"],
    averageSalary: "₹6-12 LPA",
    demandLevel: "High",
    prerequisites: ["Mathematics", "Statistics", "Computer Science"],
    colleges: 180,
    rating: 4.6,
  },
  {
    id: "3",
    title: "Bachelor of Business Administration",
    category: "Management",
    duration: "3 years",
    level: "Undergraduate",
    matchPercentage: 75,
    description: "Comprehensive business education covering management, finance, marketing, and entrepreneurship.",
    skills: ["Leadership", "Strategic Thinking", "Communication", "Financial Analysis"],
    careerOutcomes: ["Business Manager", "Consultant", "Entrepreneur", "Marketing Manager"],
    averageSalary: "₹4-10 LPA",
    demandLevel: "Medium",
    prerequisites: ["Any stream", "Entrance exam (some colleges)"],
    colleges: 320,
    rating: 4.3,
  },
  {
    id: "4",
    title: "Bachelor of Science (Biotechnology)",
    category: "Science",
    duration: "3 years",
    level: "Undergraduate",
    matchPercentage: 82,
    description: "Study of living organisms and their applications in technology, medicine, and industry.",
    skills: ["Laboratory Techniques", "Research Methods", "Analytical Thinking", "Biotechnology"],
    careerOutcomes: ["Biotechnologist", "Research Scientist", "Quality Analyst", "Biotech Consultant"],
    averageSalary: "₹3-8 LPA",
    demandLevel: "Medium",
    prerequisites: ["Physics", "Chemistry", "Biology/Mathematics"],
    colleges: 220,
    rating: 4.4,
  },
  {
    id: "5",
    title: "Bachelor of Commerce (Accounting & Finance)",
    category: "Commerce",
    duration: "3 years",
    level: "Undergraduate",
    matchPercentage: 70,
    description: "Specialized program in accounting principles, financial management, and business law.",
    skills: ["Accounting", "Financial Analysis", "Taxation", "Auditing"],
    careerOutcomes: ["Chartered Accountant", "Financial Analyst", "Tax Consultant", "Auditor"],
    averageSalary: "₹3-8 LPA",
    demandLevel: "Medium",
    prerequisites: ["Commerce/Any stream", "Mathematics (preferred)"],
    colleges: 380,
    rating: 4.2,
  },
  {
    id: "6",
    title: "Bachelor of Arts (Psychology)",
    category: "Arts",
    duration: "3 years",
    level: "Undergraduate",
    matchPercentage: 65,
    description: "Study of human behavior, mental processes, and psychological research methods.",
    skills: ["Counseling", "Research", "Communication", "Analytical Thinking"],
    careerOutcomes: ["Psychologist", "Counselor", "HR Specialist", "Social Worker"],
    averageSalary: "₹2-6 LPA",
    demandLevel: "Medium",
    prerequisites: ["Any stream", "Psychology (preferred)"],
    colleges: 290,
    rating: 4.1,
  },
]

export default function CoursesPage() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLevel, setSelectedLevel] = useState("all")
  const [sortBy, setSortBy] = useState("match")

  const categories = ["all", "Engineering", "Science", "Management", "Commerce", "Arts"]
  const levels = ["all", "Undergraduate", "Postgraduate", "Diploma"]

  const filteredCourses = mockCourses
    .filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || course.category === selectedCategory
      const matchesLevel = selectedLevel === "all" || course.level === selectedLevel
      return matchesSearch && matchesCategory && matchesLevel
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "match":
          return b.matchPercentage - a.matchPercentage
        case "rating":
          return b.rating - a.rating
        case "salary":
          return b.averageSalary.localeCompare(a.averageSalary)
        default:
          return 0
      }
    })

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">CareerCompass</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/assessment" className="text-gray-600 hover:text-blue-600 transition-colors">
              Assessment
            </Link>
            <Link href="/courses" className="text-blue-600 font-medium">
              Courses
            </Link>
            <Link href="/colleges" className="text-gray-600 hover:text-blue-600 transition-colors">
              Colleges
            </Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 transition-colors">
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Discover Your Perfect Course</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore courses tailored to your interests, skills, and career goals. Find the perfect academic path to
            achieve your dreams.
          </p>
        </div>

        {/* Filters and Search */}
        <Card className="border-0 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Find Your Course
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level === "all" ? "All Levels" : level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="match">Best Match</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="salary">Salary Potential</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCourses.length} courses {searchTerm && `for "${searchTerm}"`}
          </p>
        </div>

        {/* Course Cards */}
        <div className="space-y-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Main Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            {course.category}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {course.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {course.colleges} colleges
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500" />
                            {course.rating}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl font-bold text-blue-600">{course.matchPercentage}%</span>
                          <span className="text-sm text-gray-600">match</span>
                        </div>
                        <Progress value={course.matchPercentage} className="w-20 h-2" />
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 leading-relaxed">{course.description}</p>

                    <Tabs defaultValue="overview" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="careers">Careers</TabsTrigger>
                        <TabsTrigger value="requirements">Requirements</TabsTrigger>
                      </TabsList>
                      <TabsContent value="overview" className="mt-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold mb-2">Key Skills</h4>
                            <div className="flex flex-wrap gap-2">
                              {course.skills.map((skill, index) => (
                                <Badge key={index} variant="outline" className="bg-blue-50 text-blue-700">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Course Details</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center justify-between">
                                <span>Level:</span>
                                <Badge variant="outline">{course.level}</Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span>Market Demand:</span>
                                <Badge className={getDemandColor(course.demandLevel)}>{course.demandLevel}</Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span>Avg. Salary:</span>
                                <span className="font-medium text-green-600">{course.averageSalary}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </TabsContent>
                      <TabsContent value="careers" className="mt-4">
                        <div>
                          <h4 className="font-semibold mb-3">Career Opportunities</h4>
                          <div className="grid md:grid-cols-2 gap-3">
                            {course.careerOutcomes.map((career, index) => (
                              <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                                <TrendingUp className="h-4 w-4 text-green-600" />
                                <span className="text-sm">{career}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </TabsContent>
                      <TabsContent value="requirements" className="mt-4">
                        <div>
                          <h4 className="font-semibold mb-3">Prerequisites</h4>
                          <ul className="space-y-2">
                            {course.prerequisites.map((req, index) => (
                              <li key={index} className="flex items-center gap-2 text-sm">
                                <div className="w-2 h-2 bg-blue-600 rounded-full" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>

                  {/* Action Panel */}
                  <div className="lg:w-64 space-y-4">
                    <Link href={`/courses/${course.id}`}>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="/colleges">
                      <Button variant="outline" className="w-full bg-transparent">
                        <MapPin className="mr-2 h-4 w-4" />
                        Find Colleges
                      </Button>
                    </Link>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <IndianRupee className="h-4 w-4 text-green-600" />
                        <span className="font-semibold text-green-800">Salary Range</span>
                      </div>
                      <p className="text-green-700 font-medium">{course.averageSalary}</p>
                      <p className="text-xs text-green-600 mt-1">Based on industry data</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <Card className="border-0 shadow-lg text-center py-12">
            <CardContent>
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search criteria or filters</p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("all")
                  setSelectedLevel("all")
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
