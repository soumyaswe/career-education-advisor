"use client"

import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  GraduationCap,
  ArrowLeft,
  MapPin,
  Star,
  IndianRupee,
  Award,
  Building,
  Phone,
  Mail,
  Globe,
  Calendar,
  BookOpen,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Home,
  CheckCircle,
  TrendingUp,
  Clock,
} from "lucide-react"
import Link from "next/link"

// Mock detailed college data
const collegeDetails = {
  id: "1",
  name: "Government College of Engineering, Pune",
  type: "Government",
  location: { city: "Pune", state: "Maharashtra", address: "Wellesley Road, Shivajinagar, Pune - 411005" },
  established: 1854,
  rating: 4.6,
  totalReviews: 890,
  description:
    "One of India's oldest and most prestigious engineering institutions, COEP has been at the forefront of technical education for over 165 years. Known for its excellent faculty, state-of-the-art facilities, and strong industry connections.",
  courses: [
    {
      name: "Computer Science & Engineering",
      duration: "4 years",
      seats: 120,
      fees: "₹75,000/year",
      cutoff: "JEE Main: 15,000 rank",
    },
    {
      name: "Mechanical Engineering",
      duration: "4 years",
      seats: 180,
      fees: "₹70,000/year",
      cutoff: "JEE Main: 20,000 rank",
    },
    {
      name: "Civil Engineering",
      duration: "4 years",
      seats: 120,
      fees: "₹65,000/year",
      cutoff: "JEE Main: 25,000 rank",
    },
    {
      name: "Electrical Engineering",
      duration: "4 years",
      seats: 120,
      fees: "₹70,000/year",
      cutoff: "JEE Main: 18,000 rank",
    },
  ],
  fees: { min: 65000, max: 75000 },
  placements: {
    percentage: 85,
    averagePackage: "₹6.5 LPA",
    highestPackage: "₹25 LPA",
    medianPackage: "₹5.8 LPA",
    topRecruiters: ["TCS", "Infosys", "Microsoft", "Amazon", "Google", "Wipro"],
  },
  facilities: [
    { name: "Central Library", icon: BookOpen, description: "24/7 access with 50,000+ books" },
    { name: "Hostels", icon: Home, description: "Separate hostels for boys and girls" },
    { name: "Sports Complex", icon: Dumbbell, description: "Indoor and outdoor sports facilities" },
    { name: "Research Labs", icon: Award, description: "State-of-the-art research facilities" },
    { name: "Cafeteria", icon: Coffee, description: "Multiple dining options on campus" },
    { name: "Wi-Fi Campus", icon: Wifi, description: "High-speed internet throughout campus" },
    { name: "Transport", icon: Car, description: "Bus service to major city locations" },
  ],
  accreditation: ["NAAC A+", "NBA", "AICTE", "UGC"],
  admissionProcess: [
    {
      exam: "JEE Main",
      description: "Primary entrance exam for B.Tech admissions",
      dates: "January & April",
      weightage: "100%",
    },
    {
      exam: "MHT CET",
      description: "State-level entrance exam for Maharashtra students",
      dates: "May",
      weightage: "85% for state quota",
    },
    {
      exam: "Direct Admission",
      description: "For management quota seats (limited)",
      dates: "June-July",
      weightage: "Merit + Interview",
    },
  ],
  contactInfo: {
    phone: "+91-20-2550-7001",
    email: "info@coep.ac.in",
    website: "www.coep.ac.in",
    address: "Wellesley Road, Shivajinagar, Pune - 411005",
  },
  gallery: [
    "/engineering-college-main-building.jpg",
    "/college-library-interior.jpg",
    "/engineering-laboratory.jpg",
    "/college-hostel-building.jpg",
    "/college-sports-complex.jpg",
    "/college-auditorium.jpg",
  ],
  rankings: [
    { source: "NIRF Engineering", rank: 45, year: 2024 },
    { source: "India Today", rank: 38, year: 2024 },
    { source: "The Week", rank: 42, year: 2024 },
  ],
  alumni: [
    { name: "Dr. A.P.J. Abdul Kalam", designation: "Former President of India", batch: "1958" },
    { name: "Raghuram Rajan", designation: "Former RBI Governor", batch: "1985" },
    { name: "Nandan Nilekani", designation: "Co-founder, Infosys", batch: "1978" },
  ],
}

export default function CollegeDetailPage() {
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
          <Link href="/colleges">
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <ArrowLeft className="h-4 w-4" />
              Back to Colleges
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* College Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="outline" className="bg-green-50 text-green-700">
                  {collegeDetails.type}
                </Badge>
                <Badge variant="outline" className="bg-yellow-100 text-yellow-800">
                  <Award className="h-3 w-3 mr-1" />
                  Featured
                </Badge>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{collegeDetails.name}</h1>
              <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {collegeDetails.location.city}, {collegeDetails.location.state}
                </div>
                <div className="flex items-center gap-1">
                  <Building className="h-4 w-4" />
                  Est. {collegeDetails.established}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  {collegeDetails.rating} ({collegeDetails.totalReviews} reviews)
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{collegeDetails.description}</p>
            </div>
            <div className="lg:w-80">
              <Card className="border-0 shadow-xl">
                <CardHeader className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    ₹{collegeDetails.fees.min.toLocaleString()} - ₹{collegeDetails.fees.max.toLocaleString()}
                  </div>
                  <CardTitle className="text-lg">Annual Fees</CardTitle>
                  <CardDescription>Government college fees</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-700">{collegeDetails.placements.percentage}%</div>
                      <div className="text-sm text-green-600">Placement Rate</div>
                      <div className="text-xs text-green-600 mt-1">Avg: {collegeDetails.placements.averagePackage}</div>
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Apply Now</Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Download Brochure
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Virtual Tour
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <Card className="border-0 shadow-lg mb-8">
          <CardHeader>
            <CardTitle>Campus Gallery</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {collegeDetails.gallery.map((image, index) => (
                <img
                  key={index}
                  src={image || "/placeholder.svg"}
                  alt={`Campus view ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg hover:scale-105 transition-transform cursor-pointer"
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Information */}
        <Tabs defaultValue="courses" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="placements">Placements</TabsTrigger>
            <TabsTrigger value="facilities">Facilities</TabsTrigger>
            <TabsTrigger value="admissions">Admissions</TabsTrigger>
            <TabsTrigger value="rankings">Rankings</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="mt-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Available Courses</CardTitle>
                <CardDescription>Undergraduate programs offered</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {collegeDetails.courses.map((course, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-lg">{course.name}</h4>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700">
                          {course.seats} seats
                        </Badge>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span>Duration: {course.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <IndianRupee className="h-4 w-4 text-green-600" />
                          <span>Fees: {course.fees}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-blue-600" />
                          <span>Cutoff: {course.cutoff}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="placements" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Placement Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Placement Rate</span>
                      <div className="flex items-center gap-2">
                        <Progress value={collegeDetails.placements.percentage} className="w-20" />
                        <span className="font-semibold">{collegeDetails.placements.percentage}%</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-green-50 p-3 rounded-lg">
                        <div className="font-semibold text-green-800">Average Package</div>
                        <div className="text-green-700">{collegeDetails.placements.averagePackage}</div>
                      </div>
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <div className="font-semibold text-blue-800">Highest Package</div>
                        <div className="text-blue-700">{collegeDetails.placements.highestPackage}</div>
                      </div>
                      <div className="bg-purple-50 p-3 rounded-lg">
                        <div className="font-semibold text-purple-800">Median Package</div>
                        <div className="text-purple-700">{collegeDetails.placements.medianPackage}</div>
                      </div>
                      <div className="bg-orange-50 p-3 rounded-lg">
                        <div className="font-semibold text-orange-800">Companies</div>
                        <div className="text-orange-700">100+ recruiters</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Top Recruiters</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {collegeDetails.placements.topRecruiters.map((company, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <Building className="h-4 w-4 text-gray-600" />
                        <span className="text-sm font-medium">{company}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="facilities" className="mt-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Campus Facilities</CardTitle>
                <CardDescription>World-class infrastructure and amenities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {collegeDetails.facilities.map((facility, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <facility.icon className="h-5 w-5 text-blue-600" />
                        </div>
                        <h4 className="font-semibold">{facility.name}</h4>
                      </div>
                      <p className="text-sm text-gray-600">{facility.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admissions" className="mt-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Admission Process</CardTitle>
                <CardDescription>How to apply and entrance exam details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {collegeDetails.admissionProcess.map((process, index) => (
                    <div key={index} className="border-l-4 border-blue-600 pl-6">
                      <h4 className="font-semibold text-lg mb-2">{process.exam}</h4>
                      <p className="text-gray-600 mb-2">{process.description}</p>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <span>Exam Dates: {process.dates}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-blue-600" />
                          <span>Weightage: {process.weightage}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rankings" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>National Rankings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {collegeDetails.rankings.map((ranking, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-semibold">{ranking.source}</div>
                          <div className="text-sm text-gray-600">{ranking.year}</div>
                        </div>
                        <div className="text-2xl font-bold text-blue-600">#{ranking.rank}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Notable Alumni</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {collegeDetails.alumni.map((alum, index) => (
                      <div key={index} className="border-l-4 border-green-600 pl-4">
                        <h4 className="font-semibold">{alum.name}</h4>
                        <p className="text-sm text-gray-600">{alum.designation}</p>
                        <p className="text-xs text-gray-500">Batch of {alum.batch}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contact" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="font-medium">Phone</div>
                        <div className="text-sm text-gray-600">{collegeDetails.contactInfo.phone}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="font-medium">Email</div>
                        <div className="text-sm text-gray-600">{collegeDetails.contactInfo.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="font-medium">Website</div>
                        <div className="text-sm text-gray-600">{collegeDetails.contactInfo.website}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-blue-600 mt-1" />
                      <div>
                        <div className="font-medium">Address</div>
                        <div className="text-sm text-gray-600">{collegeDetails.contactInfo.address}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Accreditation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {collegeDetails.accreditation.map((acc, index) => (
                      <div key={index} className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-medium text-green-800">{acc}</span>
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
