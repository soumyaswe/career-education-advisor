"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import {
  GraduationCap,
  Search,
  Filter,
  MapPin,
  Star,
  Users,
  IndianRupee,
  Award,
  Building,
  Phone,
  Globe,
  ArrowRight,
  Heart,
  Share2,
} from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth-provider"

interface College {
  id: string
  name: string
  type: "Government" | "Private" | "Deemed"
  location: {
    city: string
    state: string
  }
  established: number
  rating: number
  totalReviews: number
  courses: string[]
  fees: {
    min: number
    max: number
  }
  placements: {
    percentage: number
    averagePackage: string
    highestPackage: string
  }
  facilities: string[]
  accreditation: string[]
  admissionProcess: string[]
  contactInfo: {
    phone: string
    email: string
    website: string
  }
  image: string
  featured: boolean
}

const mockColleges: College[] = [
  {
    id: "1",
    name: "Government College of Engineering, Pune",
    type: "Government",
    location: { city: "Pune", state: "Maharashtra" },
    established: 1854,
    rating: 4.6,
    totalReviews: 890,
    courses: ["Computer Science", "Mechanical Engineering", "Civil Engineering", "Electrical Engineering"],
    fees: { min: 50000, max: 80000 },
    placements: {
      percentage: 85,
      averagePackage: "₹6.5 LPA",
      highestPackage: "₹25 LPA",
    },
    facilities: ["Library", "Hostels", "Sports Complex", "Labs", "Cafeteria", "Wi-Fi"],
    accreditation: ["NAAC A+", "NBA", "AICTE"],
    admissionProcess: ["JEE Main", "MHT CET", "Direct Admission"],
    contactInfo: {
      phone: "+91-20-2550-7001",
      email: "info@coep.ac.in",
      website: "www.coep.ac.in",
    },
    image: "/engineering-college-building.jpg",
    featured: true,
  },
  {
    id: "2",
    name: "Delhi College of Arts & Commerce",
    type: "Government",
    location: { city: "New Delhi", state: "Delhi" },
    established: 1967,
    rating: 4.4,
    totalReviews: 650,
    courses: ["Commerce", "Economics", "English", "Political Science", "Psychology"],
    fees: { min: 15000, max: 25000 },
    placements: {
      percentage: 70,
      averagePackage: "₹4.2 LPA",
      highestPackage: "₹12 LPA",
    },
    facilities: ["Library", "Computer Lab", "Auditorium", "Sports Ground", "Canteen"],
    accreditation: ["NAAC A", "UGC"],
    admissionProcess: ["CUET", "Merit Based", "DU Admission"],
    contactInfo: {
      phone: "+91-11-2766-7853",
      email: "principal@dcac.du.ac.in",
      website: "www.dcac.du.ac.in",
    },
    image: "/arts-college-campus.png",
    featured: false,
  },
  {
    id: "3",
    name: "Government Medical College, Chennai",
    type: "Government",
    location: { city: "Chennai", state: "Tamil Nadu" },
    established: 1835,
    rating: 4.8,
    totalReviews: 1200,
    courses: ["MBBS", "MD", "MS", "Nursing", "Pharmacy"],
    fees: { min: 25000, max: 50000 },
    placements: {
      percentage: 95,
      averagePackage: "₹8.5 LPA",
      highestPackage: "₹35 LPA",
    },
    facilities: ["Hospital", "Research Labs", "Library", "Hostels", "Simulation Center"],
    accreditation: ["MCI", "NAAC A++", "ISO 9001"],
    admissionProcess: ["NEET", "TNPGMEE", "Counseling"],
    contactInfo: {
      phone: "+91-44-2530-8000",
      email: "dean@gmcchennai.ac.in",
      website: "www.gmcchennai.ac.in",
    },
    image: "/medical-college-hospital.jpg",
    featured: true,
  },
  {
    id: "4",
    name: "Rajasthan College of Agriculture",
    type: "Government",
    location: { city: "Udaipur", state: "Rajasthan" },
    established: 1962,
    rating: 4.2,
    totalReviews: 420,
    courses: ["Agriculture", "Horticulture", "Agricultural Engineering", "Food Technology"],
    fees: { min: 30000, max: 45000 },
    placements: {
      percentage: 65,
      averagePackage: "₹3.8 LPA",
      highestPackage: "₹8 LPA",
    },
    facilities: ["Research Farm", "Labs", "Library", "Hostels", "Greenhouse"],
    accreditation: ["ICAR", "NAAC B++"],
    admissionProcess: ["JEE Main", "State CET", "ICAR AIEEA"],
    contactInfo: {
      phone: "+91-294-2470-219",
      email: "registrar@rca.ac.in",
      website: "www.rca.ac.in",
    },
    image: "/agriculture-college-farm.jpg",
    featured: false,
  },
  {
    id: "5",
    name: "Government Law College, Mumbai",
    type: "Government",
    location: { city: "Mumbai", state: "Maharashtra" },
    established: 1855,
    rating: 4.5,
    totalReviews: 780,
    courses: ["LLB", "LLM", "BA LLB", "Diploma in Law"],
    fees: { min: 20000, max: 35000 },
    placements: {
      percentage: 75,
      averagePackage: "₹5.5 LPA",
      highestPackage: "₹18 LPA",
    },
    facilities: ["Moot Court", "Library", "Computer Lab", "Seminar Halls"],
    accreditation: ["BCI", "NAAC A", "UGC"],
    admissionProcess: ["CLAT", "MH CET Law", "Merit Based"],
    contactInfo: {
      phone: "+91-22-2262-0251",
      email: "principal@glc.ac.in",
      website: "www.glc.ac.in",
    },
    image: "/law-college-building.jpg",
    featured: false,
  },
  {
    id: "6",
    name: "Karnataka Science College, Bangalore",
    type: "Government",
    location: { city: "Bangalore", state: "Karnataka" },
    established: 1967,
    rating: 4.3,
    totalReviews: 560,
    courses: ["Physics", "Chemistry", "Mathematics", "Computer Science", "Biotechnology"],
    fees: { min: 18000, max: 28000 },
    placements: {
      percentage: 80,
      averagePackage: "₹4.8 LPA",
      highestPackage: "₹15 LPA",
    },
    facilities: ["Research Labs", "Library", "Computer Center", "Auditorium"],
    accreditation: ["NAAC A", "UGC", "DST-FIST"],
    admissionProcess: ["KCET", "COMEDK", "Merit Based"],
    contactInfo: {
      phone: "+91-80-2296-1081",
      email: "principal@ksc.ac.in",
      website: "www.ksc.ac.in",
    },
    image: "/science-college-laboratory.jpg",
    featured: false,
  },
]

export default function CollegesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedState, setSelectedState] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedCourse, setSelectedCourse] = useState("all")
  const [maxFees, setMaxFees] = useState("all")
  const [sortBy, setSortBy] = useState("rating")
  const [showFeatured, setShowFeatured] = useState(false)
  const { user } = useAuth()

  const states = ["all", "Maharashtra", "Delhi", "Tamil Nadu", "Rajasthan", "Karnataka", "Gujarat", "West Bengal"]
  const types = ["all", "Government", "Private", "Deemed"]
  const courses = [
    "all",
    "Computer Science",
    "Mechanical Engineering",
    "Commerce",
    "MBBS",
    "Agriculture",
    "LLB",
    "Physics",
  ]
  const feeRanges = ["all", "25000", "50000", "100000"]

  const filteredColleges = mockColleges
    .filter((college) => {
      const matchesSearch =
        college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        college.location.city.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesState = selectedState === "all" || college.location.state === selectedState
      const matchesType = selectedType === "all" || college.type === selectedType
      const matchesCourse =
        selectedCourse === "all" || college.courses.some((course) => course.includes(selectedCourse))
      const matchesFees = maxFees === "all" || college.fees.max <= Number.parseInt(maxFees)
      const matchesFeatured = !showFeatured || college.featured

      return matchesSearch && matchesState && matchesType && matchesCourse && matchesFees && matchesFeatured
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating
        case "fees":
          return a.fees.min - b.fees.min
        case "placements":
          return b.placements.percentage - a.placements.percentage
        case "established":
          return b.established - a.established
        default:
          return 0
      }
    })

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
            <Link href="/courses" className="text-gray-600 hover:text-blue-600 transition-colors">
              Courses
            </Link>
            <Link href="/colleges" className="text-blue-600 font-medium">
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Find Your Perfect College</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore government colleges across India with detailed information about courses, fees, placements, and
            facilities.
          </p>
        </div>

        {/* Filters */}
        <Card className="border-0 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Find Colleges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search colleges..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger>
                  <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state === "all" ? "All States" : state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  {types.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type === "all" ? "All Types" : type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((course) => (
                    <SelectItem key={course} value={course}>
                      {course === "all" ? "All Courses" : course}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={maxFees} onValueChange={setMaxFees}>
                <SelectTrigger>
                  <SelectValue placeholder="Max Fees" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Fees</SelectItem>
                  <SelectItem value="25000">Under ₹25,000</SelectItem>
                  <SelectItem value="50000">Under ₹50,000</SelectItem>
                  <SelectItem value="100000">Under ₹1,00,000</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="fees">Lowest Fees</SelectItem>
                  <SelectItem value="placements">Best Placements</SelectItem>
                  <SelectItem value="established">Oldest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="featured" 
                checked={showFeatured} 
                onCheckedChange={(checked) => setShowFeatured(checked === true)} 
              />
              <label htmlFor="featured" className="text-sm font-medium">
                Show only featured colleges
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredColleges.length} colleges {searchTerm && `for "${searchTerm}"`}
          </p>
        </div>

        {/* College Cards */}
        <div className="space-y-6">
          {filteredColleges.map((college) => (
            <Card key={college.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row">
                  {/* Image */}
                  <div className="lg:w-80 h-48 lg:h-auto">
                    <img
                      src={college.image || "/placeholder.svg"}
                      alt={college.name}
                      className="w-full h-full object-cover rounded-t-lg lg:rounded-l-lg lg:rounded-t-none"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            variant="outline"
                            className={
                              college.type === "Government"
                                ? "bg-green-50 text-green-700"
                                : college.type === "Private"
                                  ? "bg-blue-50 text-blue-700"
                                  : "bg-purple-50 text-purple-700"
                            }
                          >
                            {college.type}
                          </Badge>
                          {college.featured && (
                            <Badge className="bg-yellow-100 text-yellow-800">
                              <Award className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{college.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {college.location.city}, {college.location.state}
                          </div>
                          <div className="flex items-center gap-1">
                            <Building className="h-4 w-4" />
                            Est. {college.established}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500" />
                            {college.rating} ({college.totalReviews} reviews)
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Quick Info Grid */}
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <IndianRupee className="h-4 w-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-800">Annual Fees</span>
                        </div>
                        <p className="text-blue-700 font-semibold">
                          ₹{college.fees.min.toLocaleString()} - ₹{college.fees.max.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-green-50 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Users className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-green-800">Placements</span>
                        </div>
                        <p className="text-green-700 font-semibold">{college.placements.percentage}% placed</p>
                        <p className="text-xs text-green-600">Avg: {college.placements.averagePackage}</p>
                      </div>
                      <div className="bg-purple-50 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Award className="h-4 w-4 text-purple-600" />
                          <span className="text-sm font-medium text-purple-800">Accreditation</span>
                        </div>
                        <p className="text-purple-700 font-semibold">{college.accreditation[0]}</p>
                        <p className="text-xs text-purple-600">+{college.accreditation.length - 1} more</p>
                      </div>
                    </div>

                    {/* Courses */}
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Popular Courses</h4>
                      <div className="flex flex-wrap gap-2">
                        {college.courses.slice(0, 4).map((course, index) => (
                          <Badge key={index} variant="outline" className="bg-gray-50">
                            {course}
                          </Badge>
                        ))}
                        {college.courses.length > 4 && (
                          <Badge variant="outline" className="bg-gray-50">
                            +{college.courses.length - 4} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {college.contactInfo.phone}
                      </div>
                      <div className="flex items-center gap-1">
                        <Globe className="h-4 w-4" />
                        {college.contactInfo.website}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                      <Link href={`/colleges/${college.id}`}>
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          View Details <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                      <Button variant="outline" className="bg-transparent">
                        Compare
                      </Button>
                      <Button variant="outline" className="bg-transparent">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredColleges.length === 0 && (
          <Card className="border-0 shadow-lg text-center py-12">
            <CardContent>
              <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No colleges found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search criteria or filters</p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedState("all")
                  setSelectedType("all")
                  setSelectedCourse("all")
                  setMaxFees("all")
                  setShowFeatured(false)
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
