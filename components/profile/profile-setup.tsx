"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { 
  User, 
  GraduationCap, 
  MapPin, 
  Heart, 
  Target, 
  BookOpen, 
  DollarSign,
  Save,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Brain,
  Award,
  Clock,
  Lightbulb,
  Settings
} from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { createClient } from "@/lib/client"
import type { UserProfile } from "@/lib/types"
import { useRouter } from "next/navigation"

interface ProfileSetupProps {
  initialProfile?: Partial<UserProfile>
  isEdit?: boolean
}

const academicInterestOptions = [
  "Mathematics", "Physics", "Chemistry", "Biology", "Computer Science",
  "English Literature", "History", "Geography", "Economics", "Political Science",
  "Psychology", "Sociology", "Philosophy", "Fine Arts", "Music",
  "Physical Education", "Business Studies", "Accountancy", "Statistics",
  "Environmental Science", "Engineering", "Medicine", "Law", "Agriculture"
]

const careerAspirationOptions = [
  "Software Engineer", "Data Scientist", "Doctor", "Teacher", "Engineer",
  "Business Manager", "Artist", "Musician", "Lawyer", "Researcher",
  "Entrepreneur", "Government Officer", "Banker", "Journalist", "Designer",
  "Architect", "Psychologist", "Social Worker", "Pilot", "Chef"
]

const subjectOptions = [
  "Mathematics", "Physics", "Chemistry", "Biology", "English",
  "Hindi", "Sanskrit", "Computer Science", "Economics", "Business Studies",
  "Accountancy", "History", "Geography", "Political Science", "Psychology",
  "Sociology", "Philosophy", "Physical Education", "Fine Arts", "Music"
]

const stateOptions = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Jammu and Kashmir", "Ladakh"
]

export default function ProfileSetup({ initialProfile, isEdit = false }: ProfileSetupProps) {
  const { user } = useAuth()
  const router = useRouter()
  const supabase = createClient()
  
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    full_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    age: 16,
    gender: 'prefer_not_to_say',
    class: '',
    state: '',
    city: '',
    academic_interests: [],
    preferred_subjects: [],
    career_aspirations: [],
    learning_style: 'visual',
    study_hours_per_day: 2,
    budget_preference: 'medium',
    location_preference: 'same_state',
    ...initialProfile
  })

  const steps = [
    { id: 'basic', title: 'Basic Information', icon: User },
    { id: 'academic', title: 'Academic Details', icon: GraduationCap },
    { id: 'interests', title: 'Interests & Goals', icon: Heart },
    { id: 'preferences', title: 'Preferences', icon: Target }
  ]

  const academicInterests = [
    'Science & Technology', 'Mathematics', 'Engineering', 'Medicine & Healthcare',
    'Business & Commerce', 'Arts & Literature', 'Social Sciences', 'Sports & Fitness',
    'Creative Arts', 'Environment & Nature', 'Law & Governance', 'Media & Communication'
  ]

  const subjects = [
    'Physics', 'Chemistry', 'Biology', 'Mathematics', 'Computer Science',
    'English', 'Hindi', 'Economics', 'Business Studies', 'Accountancy',
    'History', 'Geography', 'Political Science', 'Psychology', 'Sociology',
    'Physical Education', 'Fine Arts', 'Music'
  ]

  const careerOptions = [
    'Software Engineer', 'Doctor', 'Engineer', 'Teacher', 'Scientist',
    'Business Owner', 'Artist', 'Lawyer', 'Consultant', 'Researcher',
    'Designer', 'Writer', 'Analyst', 'Manager', 'Entrepreneur'
  ]

  const states = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
    'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim',
    'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
    'West Bengal', 'Delhi', 'Jammu & Kashmir'
  ]

  const progress = ((currentStep + 1) / steps.length) * 100

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleArrayToggle = (array: string[], value: string, key: keyof UserProfile) => {
    const newArray = array.includes(value)
      ? array.filter(item => item !== value)
      : [...array, value]
    
    setProfile(prev => ({ ...prev, [key]: newArray }))
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      if (!user) {
        alert("Please log in to save your profile")
        return
      }

      const profileData = {
        ...profile,
        id: user.id,
        email: user.email,
        updated_at: new Date().toISOString()
      }

      if (!isEdit) {
        profileData.created_at = new Date().toISOString()
      }

      const { error } = await supabase
        .from('user_profiles')
        .upsert(profileData)

      if (error) throw error

      alert(isEdit ? "Profile updated successfully!" : "Profile created successfully!")
      
      if (!isEdit) {
        router.push('/dashboard')
      }
    } catch (error) {
      console.error('Error saving profile:', error)
      alert("Failed to save profile. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return profile.full_name && profile.age && profile.gender && profile.class
      case 1:
        return profile.state && profile.city
      case 2:
        return profile.academic_interests && profile.academic_interests.length > 0 && 
               profile.preferred_subjects && profile.preferred_subjects.length > 0
      case 3:
        return true
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">
              {isEdit ? 'Update Your Profile' : 'Complete Your Profile'}
            </h1>
          </div>
          <p className="text-lg text-gray-600">
            Help us personalize your experience with AI-powered recommendations
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm text-gray-600">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Steps Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.id}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    index === currentStep
                      ? 'bg-blue-600 text-white'
                      : index < currentStep
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium hidden md:inline">{step.title}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Form Content */}
        <Card className="border-0 shadow-xl">
          <CardContent className="p-8">
            {/* Step 0: Basic Information */}
            {currentStep === 0 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <User className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900">Basic Information</h2>
                  <p className="text-gray-600">Tell us about yourself</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={profile.full_name}
                      onChange={(e) => setProfile(prev => ({ ...prev, full_name: e.target.value }))}
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      value={profile.email}
                      disabled
                      className="bg-gray-50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="age">Age *</Label>
                    <Select value={profile.age?.toString()} onValueChange={(value) => setProfile(prev => ({ ...prev, age: parseInt(value) }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select age" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 13 }, (_, i) => i + 13).map(age => (
                          <SelectItem key={age} value={age.toString()}>{age} years</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="gender">Gender *</Label>
                    <Select value={profile.gender} onValueChange={(value) => setProfile(prev => ({ ...prev, gender: value as any }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="class">Current Class *</Label>
                    <Select value={profile.class} onValueChange={(value) => setProfile(prev => ({ ...prev, class: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your current class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="9th">Class 9th</SelectItem>
                        <SelectItem value="10th">Class 10th</SelectItem>
                        <SelectItem value="11th">Class 11th</SelectItem>
                        <SelectItem value="12th">Class 12th</SelectItem>
                        <SelectItem value="undergraduate">Undergraduate</SelectItem>
                        <SelectItem value="postgraduate">Postgraduate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Academic Details */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900">Location Details</h2>
                  <p className="text-gray-600">Help us find colleges and opportunities near you</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="state">State *</Label>
                    <Select value={profile.state} onValueChange={(value) => setProfile(prev => ({ ...prev, state: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map(state => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={profile.city}
                      onChange={(e) => setProfile(prev => ({ ...prev, city: e.target.value }))}
                      placeholder="Enter your city"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Interests & Goals */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <Heart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900">Interests & Goals</h2>
                  <p className="text-gray-600">Tell us what you're passionate about</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold">Academic Interests *</Label>
                    <p className="text-sm text-gray-600 mb-3">Select areas that interest you (choose multiple)</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {academicInterests.map(interest => (
                        <div key={interest} className="flex items-center space-x-2">
                          <Checkbox
                            id={interest}
                            checked={profile.academic_interests?.includes(interest)}
                            onCheckedChange={(checked) => 
                              handleArrayToggle(profile.academic_interests || [], interest, 'academic_interests')
                            }
                          />
                          <Label htmlFor={interest} className="text-sm">{interest}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold">Preferred Subjects *</Label>
                    <p className="text-sm text-gray-600 mb-3">Select subjects you enjoy or excel in</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {subjects.map(subject => (
                        <div key={subject} className="flex items-center space-x-2">
                          <Checkbox
                            id={subject}
                            checked={profile.preferred_subjects?.includes(subject)}
                            onCheckedChange={(checked) => 
                              handleArrayToggle(profile.preferred_subjects || [], subject, 'preferred_subjects')
                            }
                          />
                          <Label htmlFor={subject} className="text-sm">{subject}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold">Career Aspirations</Label>
                    <p className="text-sm text-gray-600 mb-3">What careers are you considering?</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {careerOptions.map(career => (
                        <div key={career} className="flex items-center space-x-2">
                          <Checkbox
                            id={career}
                            checked={profile.career_aspirations?.includes(career)}
                            onCheckedChange={(checked) => 
                              handleArrayToggle(profile.career_aspirations || [], career, 'career_aspirations')
                            }
                          />
                          <Label htmlFor={career} className="text-sm">{career}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Preferences */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900">Study Preferences</h2>
                  <p className="text-gray-600">Help us customize recommendations for you</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="learningStyle">Learning Style</Label>
                    <Select value={profile.learning_style} onValueChange={(value) => setProfile(prev => ({ ...prev, learning_style: value as any }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select learning style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="visual">Visual (diagrams, charts)</SelectItem>
                        <SelectItem value="auditory">Auditory (lectures, discussions)</SelectItem>
                        <SelectItem value="kinesthetic">Kinesthetic (hands-on activities)</SelectItem>
                        <SelectItem value="reading_writing">Reading/Writing (notes, books)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="studyHours">Study Hours Per Day</Label>
                    <Select 
                      value={profile.study_hours_per_day?.toString()} 
                      onValueChange={(value) => setProfile(prev => ({ ...prev, study_hours_per_day: parseInt(value) }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select study hours" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 hour</SelectItem>
                        <SelectItem value="2">2 hours</SelectItem>
                        <SelectItem value="3">3 hours</SelectItem>
                        <SelectItem value="4">4 hours</SelectItem>
                        <SelectItem value="5">5+ hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="budget">Budget Preference</Label>
                    <Select value={profile.budget_preference} onValueChange={(value) => setProfile(prev => ({ ...prev, budget_preference: value as any }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low (₹0-2 LPA)</SelectItem>
                        <SelectItem value="medium">Medium (₹2-5 LPA)</SelectItem>
                        <SelectItem value="high">High (₹5+ LPA)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="location">Location Preference</Label>
                    <Select value={profile.location_preference} onValueChange={(value) => setProfile(prev => ({ ...prev, location_preference: value as any }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select location preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="same_city">Same city</SelectItem>
                        <SelectItem value="same_state">Same state</SelectItem>
                        <SelectItem value="anywhere_in_india">Anywhere in India</SelectItem>
                        <SelectItem value="abroad">International</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <Button 
                variant="outline" 
                onClick={handlePrevious}
                disabled={currentStep === 0}
              >
                Previous
              </Button>
              
              {currentStep === steps.length - 1 ? (
                <Button 
                  onClick={handleSave}
                  disabled={!isStepValid() || loading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {loading ? 'Saving...' : isEdit ? 'Update Profile' : 'Complete Setup'}
                </Button>
              ) : (
                <Button 
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}