import { NextRequest, NextResponse } from 'next/server'
import { generatePersonalizedRecommendations } from '@/lib/personalized-ai'
import { createClient } from '@/lib/client'

export async function POST(request: NextRequest) {
  try {
    const { userId } = await request.json()
    
    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Get user profile
    const { data: profile, error: profileError } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (profileError || !profile) {
      return NextResponse.json(
        { error: 'User profile not found' },
        { status: 404 }
      )
    }

    // Mock data for courses and colleges (replace with actual database queries)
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

    const recommendations = await generatePersonalizedRecommendations(
      profile,
      mockCourses,
      mockColleges
    )
    
    return NextResponse.json({ recommendations })
  } catch (error) {
    console.error('Error generating recommendations:', error)
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    )
  }
}