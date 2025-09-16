"use client"

import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  GraduationCap,
  ArrowLeft,
  BookOpen,
  Clock,
  Users,
  Star,
  TrendingUp,
  MapPin,
  IndianRupee,
  CheckCircle,
  AlertCircle,
  Calendar,
  Award,
} from "lucide-react"
import Link from "next/link"

// Mock detailed course data
const courseDetails = {
  id: "1",
  title: "Bachelor of Technology (Computer Science)",
  category: "Engineering",
  duration: "4 years",
  level: "Undergraduate",
  matchPercentage: 95,
  rating: 4.8,
  totalReviews: 1250,
  description:
    "A comprehensive undergraduate program that provides students with a strong foundation in computer science principles, programming languages, software development, and emerging technologies. This course prepares students for successful careers in the rapidly evolving tech industry.",
  detailedDescription:
    "The B.Tech Computer Science program is designed to provide students with both theoretical knowledge and practical skills in computer science. Students will learn programming languages like Python, Java, C++, and JavaScript, understand data structures and algorithms, explore database management systems, and work with modern frameworks and technologies. The curriculum includes hands-on projects, internships, and industry collaborations to ensure graduates are job-ready.",
  skills: [
    "Programming",
    "Problem Solving",
    "System Design",
    "Database Management",
    "Web Development",
    "Mobile Development",
  ],
  careerOutcomes: [
    { title: "Software Engineer", salary: "₹6-12 LPA", demand: "Very High" },
    { title: "Data Scientist", salary: "₹8-15 LPA", demand: "High" },
    { title: "Product Manager", salary: "₹10-20 LPA", demand: "High" },
    { title: "Tech Lead", salary: "₹15-25 LPA", demand: "High" },
    { title: "Full Stack Developer", salary: "₹5-10 LPA", demand: "Very High" },
    { title: "DevOps Engineer", salary: "₹7-14 LPA", demand: "High" },
  ],
  curriculum: [
    {
      year: "Year 1",
      subjects: ["Programming Fundamentals", "Mathematics", "Physics", "Computer Organization", "Digital Logic"],
    },
    {
      year: "Year 2",
      subjects: ["Data Structures", "Algorithms", "Database Systems", "Operating Systems", "Computer Networks"],
    },
    {
      year: "Year 3",
      subjects: ["Software Engineering", "Web Technologies", "Machine Learning", "Compiler Design", "Electives"],
    },
    {
      year: "Year 4",
      subjects: ["Advanced Topics", "Capstone Project", "Internship", "Industry Training", "Specialization"],
    },
  ],
  prerequisites: [
    "Physics, Chemistry, Mathematics in Class 12",
    "Minimum 75% in Class 12 (varies by college)",
    "JEE Main qualification (for most colleges)",
    "JEE Advanced (for IITs)",
    "State entrance exams (for state colleges)",
  ],
  topColleges: [
    { name: "IIT Delhi", fees: "₹2.5 LPA", rating: 4.9, location: "New Delhi" },
    { name: "IIT Bombay", fees: "₹2.5 LPA", rating: 4.9, location: "Mumbai" },
    { name: "BITS Pilani", fees: "₹4.5 LPA", rating: 4.7, location: "Pilani" },
    { name: "NIT Trichy", fees: "₹1.8 LPA", rating: 4.6, location: "Tiruchirappalli" },
    { name: "IIIT Hyderabad", fees: "₹3.2 LPA", rating: 4.8, location: "Hyderabad" },
  ],
  examSchedule: [
    { exam: "JEE Main", date: "January & April", applicationDeadline: "December" },
    { exam: "JEE Advanced", date: "May", applicationDeadline: "After JEE Main results" },
    { exam: "BITSAT", date: "May-June", applicationDeadline: "March" },
    { exam: "State CETs", date: "April-May", applicationDeadline: "February-March" },
  ],
}

export default function CourseDetailPage() {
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
          <Link href="/courses">
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <ArrowLeft className="h-4 w-4" />
              Back to Courses
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Course Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="outline" className="bg-blue-50 text-blue-700">
                  {courseDetails.category}
                </Badge>
                <Badge variant="outline">{courseDetails.level}</Badge>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{courseDetails.title}</h1>
              <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {courseDetails.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  {courseDetails.rating} ({courseDetails.totalReviews} reviews)
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  450+ colleges
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{courseDetails.description}</p>
            </div>
            <div className="lg:w-80">
              <Card className="border-0 shadow-xl">
                <CardHeader className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{courseDetails.matchPercentage}%</div>
                  <CardTitle className="text-lg">Match Score</CardTitle>
                  <CardDescription>Based on your assessment results</CardDescription>
                  <Progress value={courseDetails.matchPercentage} className="mt-3" />
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Apply Now</Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <MapPin className="mr-2 h-4 w-4" />
                    Find Colleges
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Download Brochure
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="careers">Careers</TabsTrigger>
            <TabsTrigger value="colleges">Top Colleges</TabsTrigger>
            <TabsTrigger value="admissions">Admissions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Course Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed mb-4">{courseDetails.detailedDescription}</p>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{courseDetails.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Level:</span>
                      <span className="font-medium">{courseDetails.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{courseDetails.category}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Skills You'll Gain
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {courseDetails.skills.map((skill, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="curriculum" className="mt-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Course Curriculum</CardTitle>
                <CardDescription>Detailed breakdown of subjects by year</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {courseDetails.curriculum.map((year, index) => (
                    <div key={index} className="border-l-4 border-blue-600 pl-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">{year.year}</h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {year.subjects.map((subject, subIndex) => (
                          <div key={subIndex} className="bg-gray-50 p-3 rounded-lg">
                            <span className="text-sm font-medium">{subject}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="careers" className="mt-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Career Opportunities
                </CardTitle>
                <CardDescription>Potential career paths and salary ranges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {courseDetails.careerOutcomes.map((career, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{career.title}</h4>
                        <Badge
                          className={
                            career.demand === "Very High" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                          }
                        >
                          {career.demand}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <IndianRupee className="h-4 w-4 text-green-600" />
                        <span className="text-green-600 font-medium">{career.salary}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="colleges" className="mt-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Top Colleges Offering This Course</CardTitle>
                <CardDescription>Highly rated institutions with excellent placement records</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courseDetails.topColleges.map((college, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-lg">{college.name}</h4>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {college.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500" />
                              {college.rating}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold text-green-600">{college.fees}</div>
                          <div className="text-sm text-gray-600">Annual Fees</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admissions" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    Prerequisites
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {courseDetails.prerequisites.map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Important Dates
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courseDetails.examSchedule.map((exam, index) => (
                      <div key={index} className="border-l-4 border-blue-600 pl-4">
                        <h4 className="font-semibold">{exam.exam}</h4>
                        <div className="text-sm text-gray-600 mt-1">
                          <div>Exam Date: {exam.date}</div>
                          <div>Application Deadline: {exam.applicationDeadline}</div>
                        </div>
                      </div>
                    ))}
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
