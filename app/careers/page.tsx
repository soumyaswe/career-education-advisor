"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  GraduationCap,
  ArrowRight,
  TrendingUp,
  Clock,
  Users,
  BookOpen,
  Award,
  Target,
  MapPin,
  Briefcase,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth-provider"

interface CareerPath {
  id: string
  title: string
  category: string
  description: string
  salaryRange: string
  demandLevel: "High" | "Medium" | "Low"
  growthRate: string
  timeline: {
    phase: string
    duration: string
    description: string
    requirements: string[]
    outcomes: string[]
  }[]
  skills: string[]
  industries: string[]
  locations: string[]
  relatedCareers: string[]
}

const careerPaths: CareerPath[] = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    category: "Technology",
    description:
      "Design, develop, and maintain software applications and systems. Work with various programming languages and technologies to create solutions for businesses and users.",
    salaryRange: "₹6-25 LPA",
    demandLevel: "High",
    growthRate: "15% annually",
    timeline: [
      {
        phase: "Class 12 (Science Stream)",
        duration: "1 year",
        description: "Complete higher secondary with PCM subjects",
        requirements: ["Physics", "Chemistry", "Mathematics", "Good grades (75%+)"],
        outcomes: ["JEE eligibility", "Engineering entrance preparation"],
      },
      {
        phase: "B.Tech Computer Science",
        duration: "4 years",
        description: "Undergraduate degree in computer science or related field",
        requirements: ["JEE Main/Advanced", "Programming fundamentals", "Mathematics"],
        outcomes: ["Technical skills", "Internship opportunities", "Campus placements"],
      },
      {
        phase: "Entry-Level Developer",
        duration: "2-3 years",
        description: "Start as junior developer, learn industry practices",
        requirements: ["Programming skills", "Problem-solving", "Team collaboration"],
        outcomes: ["Industry experience", "Technical expertise", "Professional network"],
      },
      {
        phase: "Senior Developer/Tech Lead",
        duration: "3-5 years",
        description: "Lead projects, mentor juniors, architect solutions",
        requirements: ["Advanced technical skills", "Leadership", "System design"],
        outcomes: ["Team leadership", "High salary", "Career advancement"],
      },
      {
        phase: "Engineering Manager/Architect",
        duration: "Ongoing",
        description: "Manage teams or design large-scale systems",
        requirements: ["Management skills", "Strategic thinking", "Deep technical knowledge"],
        outcomes: ["Executive roles", "High compensation", "Industry recognition"],
      },
    ],
    skills: ["Programming", "Problem Solving", "System Design", "Database Management", "Cloud Computing"],
    industries: ["IT Services", "Product Companies", "Startups", "Banking", "E-commerce"],
    locations: ["Bangalore", "Hyderabad", "Pune", "Chennai", "Mumbai", "Delhi NCR"],
    relatedCareers: ["Data Scientist", "Product Manager", "DevOps Engineer", "Full Stack Developer"],
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    category: "Technology",
    description:
      "Analyze complex data to extract insights and drive business decisions. Use statistical methods, machine learning, and programming to solve business problems.",
    salaryRange: "₹8-30 LPA",
    demandLevel: "High",
    growthRate: "22% annually",
    timeline: [
      {
        phase: "Class 12 (Science/Commerce)",
        duration: "1 year",
        description: "Complete higher secondary with strong mathematics",
        requirements: ["Mathematics", "Statistics", "Computer Science", "Good analytical skills"],
        outcomes: ["University eligibility", "Foundation in quantitative subjects"],
      },
      {
        phase: "Bachelor's Degree",
        duration: "3-4 years",
        description: "Degree in Computer Science, Statistics, Mathematics, or Engineering",
        requirements: ["Strong mathematical foundation", "Programming basics", "Statistical knowledge"],
        outcomes: ["Technical degree", "Programming skills", "Analytical thinking"],
      },
      {
        phase: "Skill Development",
        duration: "6-12 months",
        description: "Learn data science tools and techniques",
        requirements: ["Python/R", "SQL", "Machine Learning", "Data Visualization"],
        outcomes: ["Industry-ready skills", "Portfolio projects", "Certification"],
      },
      {
        phase: "Junior Data Analyst",
        duration: "2-3 years",
        description: "Start with data analysis and reporting roles",
        requirements: ["Data analysis", "Business understanding", "Communication skills"],
        outcomes: ["Industry experience", "Domain knowledge", "Professional growth"],
      },
      {
        phase: "Senior Data Scientist",
        duration: "Ongoing",
        description: "Lead data science projects and mentor teams",
        requirements: ["Advanced ML", "Business strategy", "Leadership skills"],
        outcomes: ["High salary", "Strategic impact", "Industry expertise"],
      },
    ],
    skills: ["Python/R", "Machine Learning", "Statistics", "SQL", "Data Visualization", "Business Acumen"],
    industries: ["Technology", "Finance", "Healthcare", "E-commerce", "Consulting", "Manufacturing"],
    locations: ["Bangalore", "Mumbai", "Delhi NCR", "Hyderabad", "Pune", "Chennai"],
    relatedCareers: ["Machine Learning Engineer", "Business Analyst", "Research Scientist", "Product Manager"],
  },
  {
    id: "doctor",
    title: "Medical Doctor",
    category: "Healthcare",
    description:
      "Diagnose and treat patients, provide medical care, and work to improve public health. Specialize in various fields of medicine.",
    salaryRange: "₹8-50 LPA",
    demandLevel: "High",
    growthRate: "7% annually",
    timeline: [
      {
        phase: "Class 12 (Science - PCB)",
        duration: "1 year",
        description: "Complete higher secondary with Biology focus",
        requirements: ["Physics", "Chemistry", "Biology", "Excellent grades (90%+)"],
        outcomes: ["NEET eligibility", "Medical entrance preparation"],
      },
      {
        phase: "MBBS",
        duration: "5.5 years",
        description: "Bachelor of Medicine and Bachelor of Surgery",
        requirements: ["NEET qualification", "Medical college admission", "Dedication to studies"],
        outcomes: ["Medical degree", "Clinical knowledge", "Patient care skills"],
      },
      {
        phase: "Internship",
        duration: "1 year",
        description: "Mandatory rotating internship in hospital",
        requirements: ["MBBS completion", "Medical registration", "Clinical skills"],
        outcomes: ["Practical experience", "Medical license", "Specialization clarity"],
      },
      {
        phase: "Medical Practice/PG",
        duration: "3+ years",
        description: "Start practice or pursue postgraduate specialization",
        requirements: ["Medical license", "NEET PG (for specialization)", "Clinical experience"],
        outcomes: ["Independent practice", "Specialization", "Higher earning potential"],
      },
      {
        phase: "Specialist/Consultant",
        duration: "Ongoing",
        description: "Establish as specialist or senior consultant",
        requirements: ["Specialization degree", "Experience", "Reputation building"],
        outcomes: ["High income", "Professional recognition", "Healthcare impact"],
      },
    ],
    skills: ["Medical Knowledge", "Patient Care", "Diagnosis", "Communication", "Empathy", "Critical Thinking"],
    industries: ["Hospitals", "Private Practice", "Government Health", "Medical Research", "Pharmaceuticals"],
    locations: ["All major cities", "Rural areas", "Medical hubs", "International opportunities"],
    relatedCareers: ["Surgeon", "Pediatrician", "Cardiologist", "Medical Researcher", "Public Health Officer"],
  },
  {
    id: "civil-engineer",
    title: "Civil Engineer",
    category: "Engineering",
    description:
      "Design, build, and maintain infrastructure projects like roads, bridges, buildings, and water systems. Ensure public safety and environmental sustainability.",
    salaryRange: "₹4-20 LPA",
    demandLevel: "Medium",
    growthRate: "8% annually",
    timeline: [
      {
        phase: "Class 12 (Science - PCM)",
        duration: "1 year",
        description: "Complete higher secondary with mathematics focus",
        requirements: ["Physics", "Chemistry", "Mathematics", "Good grades (75%+)"],
        outcomes: ["Engineering entrance eligibility", "Technical foundation"],
      },
      {
        phase: "B.Tech Civil Engineering",
        duration: "4 years",
        description: "Bachelor's degree in Civil Engineering",
        requirements: ["JEE Main/State CET", "Engineering college admission", "Technical aptitude"],
        outcomes: ["Engineering degree", "Technical skills", "Industry exposure"],
      },
      {
        phase: "Junior Engineer",
        duration: "2-3 years",
        description: "Start as assistant engineer in construction or government",
        requirements: ["Engineering degree", "Technical skills", "Site experience"],
        outcomes: ["Practical experience", "Professional network", "Skill development"],
      },
      {
        phase: "Project Engineer/Manager",
        duration: "3-5 years",
        description: "Lead projects and manage construction activities",
        requirements: ["Experience", "Project management", "Leadership skills"],
        outcomes: ["Project leadership", "Higher salary", "Professional growth"],
      },
      {
        phase: "Senior Engineer/Consultant",
        duration: "Ongoing",
        description: "Senior roles in design, consulting, or government",
        requirements: ["Extensive experience", "Professional certification", "Expertise"],
        outcomes: ["High responsibility", "Consulting opportunities", "Industry recognition"],
      },
    ],
    skills: ["Structural Design", "Project Management", "AutoCAD", "Construction Management", "Problem Solving"],
    industries: ["Construction", "Infrastructure", "Government", "Consulting", "Real Estate"],
    locations: ["All cities", "Infrastructure projects", "Government offices", "Construction sites"],
    relatedCareers: ["Structural Engineer", "Urban Planner", "Construction Manager", "Environmental Engineer"],
  },
]

export default function CareersPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedCareer, setSelectedCareer] = useState<CareerPath | null>(null)
  const { user } = useAuth()

  const categories = ["all", "Technology", "Healthcare", "Engineering", "Business", "Arts", "Science"]

  const filteredCareers = careerPaths.filter(
    (career) => selectedCategory === "all" || career.category === selectedCategory,
  )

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
            <Link href="/courses" className="text-gray-600 hover:text-blue-600 transition-colors">
              Courses
            </Link>
            <Link href="/colleges" className="text-gray-600 hover:text-blue-600 transition-colors">
              Colleges
            </Link>
            <Link href="/careers" className="text-blue-600 font-medium">
              Career Paths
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Explore Career Pathways</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover detailed career paths with step-by-step timelines, skill requirements, and growth opportunities.
            Plan your educational journey to achieve your dream career.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Career List */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Career Paths
                </CardTitle>
                <div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category === "all" ? "All Categories" : category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-96 overflow-y-auto">
                  {filteredCareers.map((career) => (
                    <div
                      key={career.id}
                      className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                        selectedCareer?.id === career.id ? "bg-blue-50 border-l-4 border-l-blue-600" : ""
                      }`}
                      onClick={() => setSelectedCareer(career)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-sm">{career.title}</h4>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {career.category}
                        </Badge>
                        <Badge className={`text-xs ${getDemandColor(career.demandLevel)}`}>
                          {career.demandLevel} Demand
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{career.salaryRange}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Career Details */}
          <div className="lg:col-span-2">
            {selectedCareer ? (
              <div className="space-y-6">
                {/* Career Overview */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl">{selectedCareer.title}</CardTitle>
                        <div className="flex items-center gap-3 mt-2">
                          <Badge variant="outline">{selectedCareer.category}</Badge>
                          <Badge className={getDemandColor(selectedCareer.demandLevel)}>
                            {selectedCareer.demandLevel} Demand
                          </Badge>
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <TrendingUp className="h-4 w-4" />
                            {selectedCareer.growthRate}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">{selectedCareer.salaryRange}</div>
                        <div className="text-sm text-gray-600">Salary Range</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed mb-6">{selectedCareer.description}</p>

                    <Tabs defaultValue="timeline" className="w-full">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="timeline">Timeline</TabsTrigger>
                        <TabsTrigger value="skills">Skills</TabsTrigger>
                        <TabsTrigger value="industries">Industries</TabsTrigger>
                        <TabsTrigger value="related">Related</TabsTrigger>
                      </TabsList>

                      <TabsContent value="timeline" className="mt-6">
                        <div className="space-y-6">
                          {selectedCareer.timeline.map((phase, index) => (
                            <div key={index} className="relative">
                              {index < selectedCareer.timeline.length - 1 && (
                                <div className="absolute left-6 top-12 w-0.5 h-16 bg-blue-200" />
                              )}
                              <div className="flex gap-4">
                                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                                  {index + 1}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-2">
                                    <h4 className="font-semibold text-lg">{phase.phase}</h4>
                                    <Badge variant="outline" className="bg-blue-50 text-blue-700">
                                      <Clock className="h-3 w-3 mr-1" />
                                      {phase.duration}
                                    </Badge>
                                  </div>
                                  <p className="text-gray-600 mb-3">{phase.description}</p>
                                  <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                      <h5 className="font-medium text-sm mb-2 text-red-700">Requirements:</h5>
                                      <ul className="text-sm space-y-1">
                                        {phase.requirements.map((req, reqIndex) => (
                                          <li key={reqIndex} className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                                            {req}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                    <div>
                                      <h5 className="font-medium text-sm mb-2 text-green-700">Outcomes:</h5>
                                      <ul className="text-sm space-y-1">
                                        {phase.outcomes.map((outcome, outIndex) => (
                                          <li key={outIndex} className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                                            {outcome}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="skills" className="mt-6">
                        <div>
                          <h4 className="font-semibold mb-4">Essential Skills</h4>
                          <div className="grid md:grid-cols-2 gap-3">
                            {selectedCareer.skills.map((skill, index) => (
                              <div key={index} className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                                <Award className="h-4 w-4 text-blue-600" />
                                <span className="font-medium">{skill}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="industries" className="mt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold mb-4 flex items-center gap-2">
                              <Briefcase className="h-5 w-5" />
                              Industries
                            </h4>
                            <div className="space-y-2">
                              {selectedCareer.industries.map((industry, index) => (
                                <div key={index} className="p-2 bg-gray-50 rounded">
                                  {industry}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-4 flex items-center gap-2">
                              <MapPin className="h-5 w-5" />
                              Top Locations
                            </h4>
                            <div className="space-y-2">
                              {selectedCareer.locations.map((location, index) => (
                                <div key={index} className="p-2 bg-gray-50 rounded">
                                  {location}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="related" className="mt-6">
                        <div>
                          <h4 className="font-semibold mb-4">Related Career Paths</h4>
                          <div className="grid md:grid-cols-2 gap-3">
                            {selectedCareer.relatedCareers.map((relatedCareer, index) => (
                              <div key={index} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                                <div className="flex items-center justify-between">
                                  <span className="font-medium">{relatedCareer}</span>
                                  <ArrowRight className="h-4 w-4 text-gray-400" />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-600 to-green-600 text-white">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">Ready to Start Your Journey?</h3>
                    <p className="text-blue-100 mb-4">
                      Explore courses and colleges that align with your chosen career path
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link href="/courses">
                        <Button className="bg-white text-blue-600 hover:bg-gray-100">
                          <BookOpen className="mr-2 h-4 w-4" />
                          Find Courses
                        </Button>
                      </Link>
                      <Link href="/colleges">
                        <Button className="bg-white/20 text-white hover:bg-white/30 border-white/30">
                          <Users className="mr-2 h-4 w-4" />
                          Explore Colleges
                        </Button>
                      </Link>
                      <Link href="/assessment">
                        <Button className="bg-white/20 text-white hover:bg-white/30 border-white/30">
                          <Target className="mr-2 h-4 w-4" />
                          Take Assessment
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="border-0 shadow-lg h-96 flex items-center justify-center">
                <CardContent className="text-center">
                  <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Select a Career Path</h3>
                  <p className="text-gray-600">Choose a career from the list to view detailed pathway information</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
