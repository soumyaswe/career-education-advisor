export interface UserProfile {
  id: string
  full_name: string
  email: string
  age: number
  gender: 'male' | 'female' | 'other' | 'prefer_not_to_say'
  class: string
  state: string
  city: string
  academic_interests: string[]
  preferred_subjects: string[]
  career_aspirations: string[]
  learning_style: 'visual' | 'auditory' | 'kinesthetic' | 'reading_writing'
  study_hours_per_day: number
  budget_preference: 'low' | 'medium' | 'high'
  location_preference: 'same_city' | 'same_state' | 'anywhere_in_india' | 'abroad'
  created_at: string
  updated_at: string
}

export interface PersonalizedRecommendation {
  type: 'course' | 'college' | 'career' | 'study_material'
  title: string
  description: string
  reasoning: string
  relevanceScore: number
  actionUrl?: string
  metadata?: Record<string, any>
}

export interface AIRecommendations {
  courses: CourseRecommendation[]
  colleges: CollegeRecommendation[]
  careers: CareerRecommendation[]
  studyMaterials: StudyMaterialRecommendation[]
  lastUpdated: string
}

export interface CourseRecommendation {
  courseId: string
  title: string
  category: string
  matchScore: number
  reasoning: string
  duration: string
  fees: string
  eligibility: string[]
  careerOutcomes: string[]
}

export interface CollegeRecommendation {
  collegeId: string
  name: string
  location: string
  distance: string
  matchScore: number
  reasoning: string
  type: string
  fees: string
  placements: string
  courses: string[]
}

export interface CareerRecommendation {
  careerId: string
  title: string
  category: string
  matchScore: number
  reasoning: string
  salaryRange: string
  demandLevel: string
  skillsRequired: string[]
  educationPath: string[]
}

export interface StudyMaterialRecommendation {
  id: string
  title: string
  subject: string
  type: 'book' | 'video' | 'practice_test' | 'notes' | 'online_course'
  matchScore: number
  reasoning: string
  difficulty: string
  duration: string
  cost: 'free' | 'paid'
  url?: string
}