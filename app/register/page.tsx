"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { GraduationCap, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/client"

export default function RegisterPage() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
    gender: "",
    academicInterests: "",
    class: "",
    state: "",
    city: "",
    agreeToTerms: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const supabase = createClient()

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long")
      setIsLoading(false)
      return
    }

    if (!formData.age || parseInt(formData.age) < 13 || parseInt(formData.age) > 25) {
      setError("Please enter a valid age between 13 and 25")
      setIsLoading(false)
      return
    }

    if (!formData.gender) {
      setError("Please select your gender")
      setIsLoading(false)
      return
    }

    if (!formData.academicInterests) {
      setError("Please select your academic interests")
      setIsLoading(false)
      return
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/dashboard`,
          data: {
            full_name: formData.fullName,
            age: formData.age,
            gender: formData.gender,
            academic_interests: formData.academicInterests,
            class: formData.class,
            state: "Jammu & Kashmir",
            city: formData.city,
          },
        },
      })

      if (error) {
        setError(error.message)
        setIsLoading(false)
        return
      }

      if (data.user) {
        // Insert user profile into user_profiles table
        const { error: profileError } = await supabase.from("user_profiles").insert([
          {
            id: data.user.id,
            full_name: formData.fullName,
            email: formData.email,
            age: parseInt(formData.age) || null,
            gender: formData.gender,
            academic_interests: formData.academicInterests,
            class: formData.class,
            state: "Jammu & Kashmir",
            city: formData.city,
          },
        ])
        if (profileError) {
          setError("Account created, but failed to save profile: " + profileError.message)
          setIsLoading(false)
          return
        }

        if (!data.session) {
          setError("Please check your email and click the confirmation link to complete your registration.")
        } else {
          router.push("/assessment")
          router.refresh()
        }
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href={user ? "/dashboard" : "/"} className="inline-flex items-center gap-2 mb-4">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">CareerCompass</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Create Your Account</h1>
          <p className="text-gray-600">Start your personalized career journey today</p>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl text-center">Sign Up</CardTitle>
            <CardDescription className="text-center">Fill in your details to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              {error && (
                <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">{error}</div>
              )}

              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter your age"
                    min="13"
                    max="25"
                    value={formData.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select onValueChange={(value) => handleInputChange("gender", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="academicInterests">Academic Interests</Label>
                <Select onValueChange={(value) => handleInputChange("academicInterests", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your primary academic interest" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="science-technology">Science & Technology</SelectItem>
                    <SelectItem value="mathematics-engineering">Mathematics & Engineering</SelectItem>
                    <SelectItem value="arts-humanities">Arts & Humanities</SelectItem>
                    <SelectItem value="commerce-business">Commerce & Business</SelectItem>
                    <SelectItem value="social-sciences">Social Sciences</SelectItem>
                    <SelectItem value="medicine-healthcare">Medicine & Healthcare</SelectItem>
                    <SelectItem value="creative-arts">Creative Arts & Design</SelectItem>
                    <SelectItem value="sports-fitness">Sports & Fitness</SelectItem>
                    <SelectItem value="languages-literature">Languages & Literature</SelectItem>
                    <SelectItem value="agriculture-environment">Agriculture & Environment</SelectItem>
                    <SelectItem value="law-governance">Law & Governance</SelectItem>
                    <SelectItem value="undecided">Still Exploring</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="class">Current Class</Label>
                <Select onValueChange={(value) => handleInputChange("class", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">Class 10</SelectItem>
                    <SelectItem value="11">Class 11</SelectItem>
                    <SelectItem value="12">Class 12</SelectItem>
                    <SelectItem value="graduate">Graduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    type="text"
                    value="Jammu & Kashmir"
                    readOnly
                    className="bg-gray-100 cursor-not-allowed"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Select
                    value={formData.city}
                    onValueChange={(value) => handleInputChange("city", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your city" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Srinagar">Srinagar</SelectItem>
                      <SelectItem value="Jammu">Jammu</SelectItem>
                      <SelectItem value="Anantnag">Anantnag</SelectItem>
                      <SelectItem value="Baramulla">Baramulla</SelectItem>
                      <SelectItem value="Udhampur">Udhampur</SelectItem>
                      <SelectItem value="Kathua">Kathua</SelectItem>
                      <SelectItem value="Sopore">Sopore</SelectItem>
                      <SelectItem value="Rajouri">Rajouri</SelectItem>
                      <SelectItem value="Poonch">Poonch</SelectItem>
                      <SelectItem value="Pulwama">Pulwama</SelectItem>
                      <SelectItem value="Kupwara">Kupwara</SelectItem>
                      <SelectItem value="Kulgam">Kulgam</SelectItem>
                      <SelectItem value="Handwara">Handwara</SelectItem>
                      <SelectItem value="Budgam">Budgam</SelectItem>
                      <SelectItem value="Bandipora">Bandipora</SelectItem>
                      <SelectItem value="Ganderbal">Ganderbal</SelectItem>
                      <SelectItem value="Shopian">Shopian</SelectItem>
                      <SelectItem value="Doda">Doda</SelectItem>
                      <SelectItem value="Kishtwar">Kishtwar</SelectItem>
                      <SelectItem value="Reasi">Reasi</SelectItem>
                      <SelectItem value="Samba">Samba</SelectItem>
                      <SelectItem value="Ramban">Ramban</SelectItem>
                      <SelectItem value="Leh">Leh</SelectItem>
                      <SelectItem value="Kargil">Kargil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                />
                <Label htmlFor="terms" className="text-sm">
                  I agree to the{" "}
                  <Link href="/terms" className="text-blue-600 hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-blue-600 hover:underline">
                    Privacy Policy
                  </Link>
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={
                  isLoading || 
                  !formData.agreeToTerms || 
                  !formData.fullName || 
                  !formData.email || 
                  !formData.age || 
                  !formData.gender || 
                  !formData.academicInterests || 
                  !formData.class || 
                  !formData.city || 
                  !formData.password || 
                  !formData.confirmPassword
                }
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600 hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
