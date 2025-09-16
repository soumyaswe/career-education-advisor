import { GoogleGenerativeAI } from '@google/generative-ai'
import type { 
  UserProfile, 
  AIRecommendations, 
  CourseRecommendation, 
  CollegeRecommendation, 
  CareerRecommendation, 
  StudyMaterialRecommendation 
} from './types'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_GEMINI_API_KEY || '')

// Enhanced types for better recommendations
export interface EnhancedUserProfile extends UserProfile {
  aptitudeScores?: {
    analytical: number
    creative: number
    technical: number
    social: number
  }
  extracurriculars?: string[]
  achievements?: string[]
  future_goals?: string[]
}

export async function generatePersonalizedRecommendations(
  userProfile: UserProfile,
  availableCourses: any[],
  availableColleges: any[]
): Promise<AIRecommendations> {
  try {
    // Validate required API key
    if (!process.env.GOOGLE_GEMINI_API_KEY && !process.env.NEXT_PUBLIC_GOOGLE_GEMINI_API_KEY) {
      console.error('Google Gemini API key not found')
      return generateFallbackRecommendations(userProfile, availableCourses, availableColleges)
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    // Generate all recommendations in parallel for better performance
    const [courses, colleges, careers, studyMaterials] = await Promise.all([
      generateCourseRecommendations(model, userProfile, availableCourses),
      generateCollegeRecommendations(model, userProfile, availableColleges),
      generateCareerRecommendations(model, userProfile),
      generateStudyMaterialRecommendations(model, userProfile)
    ])

    return {
      courses,
      colleges,
      careers,
      studyMaterials,
      lastUpdated: new Date().toISOString()
    }
  } catch (error) {
    console.error('Error in generatePersonalizedRecommendations:', error)
    return generateFallbackRecommendations(userProfile, availableCourses, availableColleges)
  }
}

async function generateCourseRecommendations(
  model: any,
  profile: UserProfile,
  availableCourses: any[]
): Promise<CourseRecommendation[]> {
  // Validate profile data
  if (!profile.academic_interests || !Array.isArray(profile.academic_interests)) {
    return generateFallbackCourseRecommendations(profile, availableCourses)
  }

  const prompt = `
    Based on the following student profile, recommend the top 5 most suitable courses:

    STUDENT PROFILE:
    - Age: ${profile.age || 'Not specified'}
    - Class: ${profile.class || 'Not specified'}
    - Academic Interests: ${profile.academic_interests?.join(', ') || 'Not specified'}
    - Preferred Subjects: ${profile.preferred_subjects?.join(', ') || 'Not specified'}
    - Career Aspirations: ${profile.career_aspirations?.join(', ') || 'Not specified'}
    - Learning Style: ${profile.learning_style || 'Not specified'}
    - Budget Preference: ${profile.budget_preference || 'Not specified'}
    - Location Preference: ${profile.location_preference || 'Not specified'}

    AVAILABLE COURSES:
    ${availableCourses.map(course => `
    - ${course.title} (${course.category}, ${course.duration})
      Description: ${course.description}
      Skills: ${course.skills?.join(', ') || 'Not specified'}
      Career Outcomes: ${course.careerOutcomes?.join(', ') || 'Not specified'}
      Prerequisites: ${course.prerequisites?.join(', ') || 'Not specified'}
    `).join('\n')}

    Consider the Indian education system, current market trends, and the student's specific interests and goals.
    
    Return ONLY valid JSON in this format:
    {
      "recommendations": [
        {
          "courseId": "course_id",
          "title": "Course Title",
          "category": "Category",
          "matchScore": 85,
          "reasoning": "Detailed explanation of why this course matches the student's profile",
          "duration": "Duration",
          "fees": "Fee range",
          "eligibility": ["requirement1", "requirement2"],
          "careerOutcomes": ["career1", "career2"]
        }
      ]
    }
  `

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No valid JSON found')
    
    const parsed = JSON.parse(jsonMatch[0])
    return parsed.recommendations || []
  } catch (error) {
    console.error('Error generating course recommendations:', error)
    return generateFallbackCourseRecommendations(profile, availableCourses)
  }
}

async function generateCollegeRecommendations(
  model: any,
  profile: UserProfile,
  availableColleges: any[]
): Promise<CollegeRecommendation[]> {
  // Validate profile data
  if (!profile.city || !profile.state) {
    return generateFallbackCollegeRecommendations(profile, availableColleges)
  }

  const prompt = `
    Based on the following student profile, recommend the top 5 most suitable colleges:

    STUDENT PROFILE:
    - Age: ${profile.age || 'Not specified'}
    - Class: ${profile.class || 'Not specified'}
    - Location: ${profile.city}, ${profile.state}
    - Academic Interests: ${profile.academic_interests?.join(', ') || 'Not specified'}
    - Budget Preference: ${profile.budget_preference || 'Not specified'}
    - Location Preference: ${profile.location_preference || 'Not specified'}

    AVAILABLE COLLEGES:
    ${availableColleges.map(college => `
    - ${college.name} (${college.location?.city || 'Unknown'}, ${college.location?.state || 'Unknown'})
      Type: ${college.type}
      Courses: ${college.courses?.join(', ') || 'Not specified'}
      Fees: ₹${college.fees?.min || '50,000'}-${college.fees?.max || '2,00,000'}
      Placements: ${college.placements?.percentage || 70}% (${college.placements?.averagePackage || '₹5 LPA'})
      Established: ${college.established || 'Not specified'}
    `).join('\n')}

    Consider factors like:
    - Distance from student's location
    - Budget compatibility
    - Course availability matching interests
    - Placement records
    - College reputation and facilities
    
    Return ONLY valid JSON in this format:
    {
      "recommendations": [
        {
          "collegeId": "college_id",
          "name": "College Name",
          "location": "City, State",
          "distance": "Distance from student",
          "matchScore": 85,
          "reasoning": "Why this college suits the student",
          "type": "Government/Private",
          "fees": "Fee range",
          "placements": "Placement statistics",
          "courses": ["course1", "course2"]
        }
      ]
    }
  `

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No valid JSON found')
    
    const parsed = JSON.parse(jsonMatch[0])
    return parsed.recommendations || []
  } catch (error) {
    console.error('Error generating college recommendations:', error)
    return generateFallbackCollegeRecommendations(profile, availableColleges)
  }
}

async function generateCareerRecommendations(
  model: any,
  profile: UserProfile
): Promise<CareerRecommendation[]> {
  const prompt = `
    Based on the following student profile, recommend the top 5 career paths:

    STUDENT PROFILE:
    - Age: ${profile.age || 'Not specified'}
    - Class: ${profile.class || 'Not specified'}
    - Academic Interests: ${profile.academic_interests?.join(', ') || 'Not specified'}
    - Preferred Subjects: ${profile.preferred_subjects?.join(', ') || 'Not specified'}
    - Career Aspirations: ${profile.career_aspirations?.join(', ') || 'Not specified'}
    - Learning Style: ${profile.learning_style || 'Not specified'}

    Consider:
    - Current and future job market trends in India
    - Alignment with academic interests and subjects
    - Growth potential and salary prospects
    - Skill requirements and education pathways
    
    Return ONLY valid JSON in this format:
    {
      "recommendations": [
        {
          "careerId": "career_id",
          "title": "Career Title",
          "category": "Industry Category",
          "matchScore": 85,
          "reasoning": "Why this career aligns with the student's profile",
          "salaryRange": "₹X-Y LPA",
          "demandLevel": "High/Medium/Low",
          "skillsRequired": ["skill1", "skill2"],
          "educationPath": ["step1", "step2"]
        }
      ]
    }
  `

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No valid JSON found')
    
    const parsed = JSON.parse(jsonMatch[0])
    return parsed.recommendations || []
  } catch (error) {
    console.error('Error generating career recommendations:', error)
    return generateFallbackCareerRecommendations(profile)
  }
}

async function generateStudyMaterialRecommendations(
  model: any,
  profile: UserProfile
): Promise<StudyMaterialRecommendation[]> {
  const prompt = `
    Based on the following student profile, recommend study materials:

    STUDENT PROFILE:
    - Class: ${profile.class || 'Not specified'}
    - Preferred Subjects: ${profile.preferred_subjects?.join(', ') || 'Not specified'}
    - Learning Style: ${profile.learning_style || 'Not specified'}
    - Study Hours Per Day: ${profile.study_hours_per_day || 'Not specified'}
    - Budget Preference: ${profile.budget_preference || 'Not specified'}

    Recommend appropriate study materials considering:
    - Learning style preferences
    - Subject-specific resources
    - Difficulty level appropriate for class
    - Mix of free and paid resources based on budget
    
    Return ONLY valid JSON in this format:
    {
      "recommendations": [
        {
          "id": "material_id",
          "title": "Material Title",
          "subject": "Subject",
          "type": "book/video/practice_test/notes/online_course",
          "matchScore": 85,
          "reasoning": "Why this material suits the student",
          "difficulty": "Beginner/Intermediate/Advanced",
          "duration": "Time requirement",
          "cost": "free/paid"
        }
      ]
    }
  `

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No valid JSON found')
    
    const parsed = JSON.parse(jsonMatch[0])
    return parsed.recommendations || []
  } catch (error) {
    console.error('Error generating study material recommendations:', error)
    return generateFallbackStudyMaterialRecommendations(profile)
  }
}

// Fallback functions for when AI fails
function generateFallbackRecommendations(
  profile: UserProfile, 
  courses: any[], 
  colleges: any[]
): AIRecommendations {
  return {
    courses: generateFallbackCourseRecommendations(profile, courses),
    colleges: generateFallbackCollegeRecommendations(profile, colleges),
    careers: generateFallbackCareerRecommendations(profile),
    studyMaterials: generateFallbackStudyMaterialRecommendations(profile),
    lastUpdated: new Date().toISOString()
  }
}

function generateFallbackCourseRecommendations(profile: UserProfile, courses: any[]): CourseRecommendation[] {
  // If no courses provided, return default recommendations
  if (!courses || courses.length === 0) {
    return [
      {
        courseId: "default-btech-cs",
        title: "B.Tech Computer Science",
        category: "Engineering",
        matchScore: 85,
        reasoning: `Based on current market trends, this course offers excellent career prospects.`,
        duration: "4 years",
        fees: "₹2-8 LPA",
        eligibility: ["12th with PCM"],
        careerOutcomes: ["Software Engineer", "Data Scientist", "System Analyst"]
      },
      {
        courseId: "default-bba",
        title: "Bachelor of Business Administration",
        category: "Business",
        matchScore: 80,
        reasoning: "Versatile degree with opportunities across industries.",
        duration: "3 years",
        fees: "₹1-5 LPA",
        eligibility: ["12th with any stream"],
        careerOutcomes: ["Business Manager", "Marketing Executive", "HR Manager"]
      },
      {
        courseId: "default-bsc",
        title: "B.Sc in Data Science",
        category: "Science",
        matchScore: 75,
        reasoning: "Growing field with high demand for skilled professionals.",
        duration: "3 years",
        fees: "₹1.5-6 LPA",
        eligibility: ["12th with PCM"],
        careerOutcomes: ["Data Scientist", "Business Analyst", "Research Analyst"]
      }
    ]
  }

  return courses.slice(0, 5).map((course, index) => ({
    courseId: course.id,
    title: course.title,
    category: course.category,
    matchScore: 80 - index * 5,
    reasoning: `This course aligns with your interests in ${profile.academic_interests?.join(', ') || 'various fields'}.`,
    duration: course.duration,
    fees: course.averageSalary || "₹2-8 LPA",
    eligibility: course.prerequisites || [],
    careerOutcomes: course.careerOutcomes || []
  }))
}

function generateFallbackCollegeRecommendations(profile: UserProfile, colleges: any[]): CollegeRecommendation[] {
  // If no colleges provided, return default recommendations
  if (!colleges || colleges.length === 0) {
    return [
      {
        collegeId: "default-iit-delhi",
        name: "Indian Institute of Technology Delhi",
        location: "Delhi, Delhi",
        distance: profile.state === "Delhi" ? "Same state" : "Different state",
        matchScore: 90,
        reasoning: "Premier engineering institution with excellent placement records.",
        type: "Government",
        fees: "₹2-2.5 Lakh",
        placements: "95% placement rate with ₹15 LPA average",
        courses: ["B.Tech CSE", "B.Tech Mechanical", "B.Tech Electrical"]
      },
      {
        collegeId: "default-du",
        name: "University of Delhi",
        location: "Delhi, Delhi",
        distance: profile.state === "Delhi" ? "Same state" : "Different state",
        matchScore: 85,
        reasoning: "Prestigious university with diverse course offerings.",
        type: "Government",
        fees: "₹15,000-50,000",
        placements: "80% placement rate with ₹8 LPA average",
        courses: ["B.A. Economics", "B.Sc. Computer Science", "B.Com"]
      },
      {
        collegeId: "default-bits",
        name: "BITS Pilani",
        location: "Pilani, Rajasthan",
        distance: profile.state === "Rajasthan" ? "Same state" : "Different state",
        matchScore: 80,
        reasoning: "Top private engineering college with industry connections.",
        type: "Private",
        fees: "₹4-5 Lakh",
        placements: "90% placement rate with ₹12 LPA average",
        courses: ["B.E. Computer Science", "B.E. Electronics", "B.E. Mechanical"]
      }
    ]
  }

  return colleges.slice(0, 5).map((college, index) => ({
    collegeId: college.id,
    name: college.name,
    location: `${college.location?.city || 'Unknown'}, ${college.location?.state || 'Unknown'}`,
    distance: college.location?.state === profile.state ? "Same state" : "Different state",
    matchScore: 80 - index * 5,
    reasoning: `This college offers courses that match your academic interests.`,
    type: college.type,
    fees: `₹${college.fees?.min || '50,000'}-${college.fees?.max || '2,00,000'}`,
    placements: `${college.placements?.percentage || 70}% placement rate`,
    courses: college.courses || []
  }))
}

function generateFallbackCareerRecommendations(profile: UserProfile): CareerRecommendation[] {
  const fallbackCareers = [
    {
      careerId: "software-engineer",
      title: "Software Engineer",
      category: "Technology",
      matchScore: 85,
      reasoning: "High demand field with good growth prospects.",
      salaryRange: "₹6-15 LPA",
      demandLevel: "High",
      skillsRequired: ["Programming", "Problem Solving"],
      educationPath: ["B.Tech Computer Science", "Programming Skills"]
    },
    {
      careerId: "data-scientist",
      title: "Data Scientist",
      category: "Technology",
      matchScore: 80,
      reasoning: "Growing field with excellent career prospects.",
      salaryRange: "₹8-20 LPA",
      demandLevel: "High",
      skillsRequired: ["Statistics", "Programming", "Analytics"],
      educationPath: ["Engineering/Statistics", "Data Science Certification"]
    },
    {
      careerId: "doctor",
      title: "Medical Doctor",
      category: "Healthcare",
      matchScore: 75,
      reasoning: "Noble profession with high social impact.",
      salaryRange: "₹5-25 LPA",
      demandLevel: "High",
      skillsRequired: ["Medical Knowledge", "Empathy", "Critical Thinking"],
      educationPath: ["NEET", "MBBS", "Specialization"]
    },
    {
      careerId: "teacher",
      title: "Teacher/Educator",
      category: "Education",
      matchScore: 70,
      reasoning: "Rewarding career shaping future generations.",
      salaryRange: "₹3-10 LPA",
      demandLevel: "Medium",
      skillsRequired: ["Communication", "Patience", "Subject Knowledge"],
      educationPath: ["Bachelor's Degree", "B.Ed", "Teaching Experience"]
    },
    {
      careerId: "business-analyst",
      title: "Business Analyst",
      category: "Business",
      matchScore: 65,
      reasoning: "Growing demand in various industries.",
      salaryRange: "₹4-12 LPA",
      demandLevel: "Medium",
      skillsRequired: ["Analytics", "Communication", "Business Acumen"],
      educationPath: ["Business/Engineering Degree", "Analytics Certification"]
    }
  ]
  
  return fallbackCareers.slice(0, 5)
}

function generateFallbackStudyMaterialRecommendations(profile: UserProfile): StudyMaterialRecommendation[] {
  return [
    {
      id: "ncert-books",
      title: "NCERT Textbooks",
      subject: "All Subjects",
      type: "book",
      matchScore: 90,
      reasoning: "Standard curriculum books for your class level.",
      difficulty: "Intermediate",
      duration: "Full academic year",
      cost: "free"
    },
    {
      id: "khan-academy",
      title: "Khan Academy Videos",
      subject: "Mathematics",
      type: "video",
      matchScore: 85,
      reasoning: "Visual learning approach matching your style.",
      difficulty: "Beginner",
      duration: "30 minutes per topic",
      cost: "free"
    },
    {
      id: "byju-app",
      title: "BYJU'S Learning App",
      subject: "Science",
      type: "online_course",
      matchScore: 80,
      reasoning: "Interactive content for better understanding.",
      difficulty: "Intermediate",
      duration: "1 hour per day",
      cost: "paid"
    }
  ]
}

// Enhanced recommendation functions with more sophisticated AI prompts
export async function generateEnhancedRecommendations(
  profile: EnhancedUserProfile,
  availableCourses: any[] = [],
  availableColleges: any[] = []
): Promise<AIRecommendations> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const [courses, colleges, careers, studyMaterials] = await Promise.all([
      generateAdvancedCourseRecommendations(model, profile, availableCourses),
      generateAdvancedCollegeRecommendations(model, profile, availableColleges),
      generateAdvancedCareerRecommendations(model, profile),
      generateAdvancedStudyMaterials(model, profile)
    ])

    return {
      courses,
      colleges,
      careers,
      studyMaterials,
      lastUpdated: new Date().toISOString()
    }
  } catch (error) {
    console.error('Error generating enhanced recommendations:', error)
    return generateFallbackRecommendations(profile, availableCourses, availableColleges)
  }
}

async function generateAdvancedCourseRecommendations(
  model: any,
  profile: EnhancedUserProfile,
  availableCourses: any[]
): Promise<CourseRecommendation[]> {
  const prompt = `
    You are an expert education counselor. Based on this comprehensive student profile, recommend the top 5 most suitable courses:

    STUDENT PROFILE:
    - Personal: Age ${profile.age}, Class ${profile.class}, Location: ${profile.city}, ${profile.state}
    - Academic Interests: ${profile.academic_interests?.join(', ') || 'Not specified'}
    - Preferred Subjects: ${profile.preferred_subjects?.join(', ') || 'Not specified'}
    - Career Aspirations: ${profile.career_aspirations?.join(', ') || 'Not specified'}
    - Learning Style: ${profile.learning_style || 'Not specified'}
    - Budget: ${profile.budget_preference || 'Not specified'}
    ${profile.aptitudeScores ? `- Aptitude Scores: Analytical: ${profile.aptitudeScores.analytical}/100, Creative: ${profile.aptitudeScores.creative}/100, Technical: ${profile.aptitudeScores.technical}/100, Social: ${profile.aptitudeScores.social}/100` : ''}
    ${profile.extracurriculars ? `- Extracurriculars: ${profile.extracurriculars.join(', ')}` : ''}
    ${profile.achievements ? `- Achievements: ${profile.achievements.join(', ')}` : ''}

    Consider Indian education system, current job market trends, emerging technologies, and the student's unique profile.
    
    Return ONLY valid JSON:
    {
      "recommendations": [
        {
          "courseId": "unique_id",
          "title": "Course Name",
          "category": "Technology/Science/Arts/Business/etc",
          "matchScore": 95,
          "reasoning": "Detailed explanation of why this course perfectly matches the student's profile, interests, and aptitude scores",
          "duration": "X months/years",
          "fees": "₹X - ₹Y or Free",
          "eligibility": ["requirement1", "requirement2"],
          "careerOutcomes": ["specific_job1", "specific_job2", "specific_job3"]
        }
      ]
    }
  `

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No valid JSON found')
    
    const parsed = JSON.parse(jsonMatch[0])
    return parsed.recommendations || []
  } catch (error) {
    console.error('Error generating advanced course recommendations:', error)
    return generateFallbackCourseRecommendations(profile, availableCourses)
  }
}

async function generateAdvancedCollegeRecommendations(
  model: any,
  profile: EnhancedUserProfile,
  availableColleges: any[]
): Promise<CollegeRecommendation[]> {
  const prompt = `
    You are a college admission expert. Based on this student profile, recommend the top 5 most suitable colleges in India:

    STUDENT PROFILE:
    - Personal: Age ${profile.age}, Class ${profile.class}
    - Location: ${profile.city}, ${profile.state}
    - Academic Interests: ${profile.academic_interests?.join(', ') || 'Not specified'}
    - Budget: ${profile.budget_preference || 'Not specified'}
    - Location Preference: ${profile.location_preference || 'Not specified'}
    ${profile.aptitudeScores ? `- Aptitude Scores: Analytical: ${profile.aptitudeScores.analytical}/100, Creative: ${profile.aptitudeScores.creative}/100, Technical: ${profile.aptitudeScores.technical}/100, Social: ${profile.aptitudeScores.social}/100` : ''}
    ${profile.achievements ? `- Achievements: ${profile.achievements.join(', ')}` : ''}

    Consider factors like:
    - Academic reputation and rankings
    - Distance and accessibility from student's location
    - Fee structure and affordability
    - Course availability matching interests
    - Placement records and industry connections
    - Campus facilities and environment
    
    Return ONLY valid JSON:
    {
      "recommendations": [
        {
          "collegeId": "unique_id",
          "name": "College Name",
          "location": "City, State",
          "distance": "Distance/accessibility from student location",
          "matchScore": 90,
          "reasoning": "Detailed explanation of why this college is perfect for the student",
          "type": "Government/Private/Deemed",
          "fees": "₹X - ₹Y per year",
          "placements": "X% placement rate, average package ₹Y LPA",
          "courses": ["available_course1", "available_course2"]
        }
      ]
    }
  `

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No valid JSON found')
    
    const parsed = JSON.parse(jsonMatch[0])
    return parsed.recommendations || []
  } catch (error) {
    console.error('Error generating advanced college recommendations:', error)
    return generateFallbackCollegeRecommendations(profile, availableColleges)
  }
}

async function generateAdvancedCareerRecommendations(
  model: any,
  profile: EnhancedUserProfile
): Promise<CareerRecommendation[]> {
  const prompt = `
    You are a career counseling expert. Based on this comprehensive student profile, recommend the top 5 career paths:

    STUDENT PROFILE:
    - Personal: Age ${profile.age}, Class ${profile.class}
    - Academic Interests: ${profile.academic_interests?.join(', ') || 'Not specified'}
    - Career Aspirations: ${profile.career_aspirations?.join(', ') || 'Not specified'}
    - Learning Style: ${profile.learning_style || 'Not specified'}
    ${profile.aptitudeScores ? `- Aptitude Scores: Analytical: ${profile.aptitudeScores.analytical}/100, Creative: ${profile.aptitudeScores.creative}/100, Technical: ${profile.aptitudeScores.technical}/100, Social: ${profile.aptitudeScores.social}/100` : ''}
    ${profile.extracurriculars ? `- Extracurriculars: ${profile.extracurriculars.join(', ')}` : ''}
    ${profile.achievements ? `- Achievements: ${profile.achievements.join(', ')}` : ''}
    ${profile.future_goals ? `- Future Goals: ${profile.future_goals.join(', ')}` : ''}

    Consider:
    - Current and future job market trends in India and globally
    - Alignment with aptitude scores and interests
    - Growth potential and earning prospects
    - Skills required and career progression
    - Industry demand and stability
    - Work-life balance and job satisfaction
    
    Return ONLY valid JSON:
    {
      "recommendations": [
        {
          "careerId": "unique_id",
          "title": "Career Title",
          "category": "Technology/Healthcare/Business/Arts/etc",
          "matchScore": 95,
          "reasoning": "Detailed explanation of why this career perfectly aligns with the student's aptitude, interests, and goals",
          "salaryRange": "₹X-Y LPA in India",
          "demandLevel": "High/Medium/Low",
          "skillsRequired": ["skill1", "skill2", "skill3"],
          "educationPath": ["step1", "step2", "step3"]
        }
      ]
    }
  `

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No valid JSON found')
    
    const parsed = JSON.parse(jsonMatch[0])
    return parsed.recommendations || []
  } catch (error) {
    console.error('Error generating advanced career recommendations:', error)
    return generateFallbackCareerRecommendations(profile)
  }
}

async function generateAdvancedStudyMaterials(
  model: any,
  profile: EnhancedUserProfile
): Promise<StudyMaterialRecommendation[]> {
  const prompt = `
    You are an educational resource expert. Based on this student profile, recommend the top 8 study materials:

    STUDENT PROFILE:
    - Class: ${profile.class || 'Not specified'}
    - Preferred Subjects: ${profile.preferred_subjects?.join(', ') || 'Not specified'}
    - Learning Style: ${profile.learning_style || 'Not specified'}
    - Study Hours Per Day: ${profile.study_hours_per_day || 'Not specified'}
    - Budget: ${profile.budget_preference || 'Not specified'}
    ${profile.aptitudeScores ? `- Aptitude Scores: Analytical: ${profile.aptitudeScores.analytical}/100, Creative: ${profile.aptitudeScores.creative}/100, Technical: ${profile.aptitudeScores.technical}/100` : ''}

    Consider:
    - Learning style preferences (visual, auditory, kinesthetic, reading/writing)
    - Subject-specific high-quality resources
    - Difficulty level appropriate for class and aptitude
    - Mix of free and paid resources based on budget
    - Indian educational context and curriculum
    - Popular platforms like Khan Academy, BYJU'S, Vedantu, Unacademy, NCERT
    
    Return ONLY valid JSON:
    {
      "recommendations": [
        {
          "id": "unique_id",
          "title": "Material/Resource Title",
          "subject": "Subject Name",
          "type": "book/video/online_course/practice_test/notes/app",
          "matchScore": 95,
          "reasoning": "Why this material perfectly suits the student's learning style and needs",
          "difficulty": "Beginner/Intermediate/Advanced",
          "duration": "Time requirement",
          "cost": "free/paid",
          "url": "https://example.com (if available)"
        }
      ]
    }
  `

  try {
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No valid JSON found')
    
    const parsed = JSON.parse(jsonMatch[0])
    return parsed.recommendations || []
  } catch (error) {
    console.error('Error generating advanced study materials:', error)
    return generateFallbackStudyMaterialRecommendations(profile)
  }
}