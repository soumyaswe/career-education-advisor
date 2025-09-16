import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_GEMINI_API_KEY || '');

export interface QuizResponse {
  questionId: number;
  selectedOption: string;
  category: 'personality' | 'interests' | 'skills' | 'values' | 'learning_style';
  weight?: number;
}

export interface StreamSuggestion {
  stream: string;
  subjects: string[];
  suitabilityScore: number;
  reasoning: string;
  careerPaths: string[];
  colleges: string[];
  expectedSalary: string;
  marketDemand: 'High' | 'Medium' | 'Low';
}

export interface CourseComparison {
  stream1: StreamSuggestion;
  stream2: StreamSuggestion;
  comparison: {
    jobProspects: string;
    salaryComparison: string;
    difficultyLevel: string;
    timeToEmployment: string;
    recommendation: string;
  };
}

export async function generateStreamSuggestions(responses: QuizResponse[]): Promise<StreamSuggestion[]> {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

  // Categorize responses
  const personalityAnswers = responses.filter(r => r.category === 'personality').map(r => r.selectedOption);
  const interestAnswers = responses.filter(r => r.category === 'interests').map(r => r.selectedOption);
  const skillsAnswers = responses.filter(r => r.category === 'skills').map(r => r.selectedOption);
  const valuesAnswers = responses.filter(r => r.category === 'values').map(r => r.selectedOption);
  const learningAnswers = responses.filter(r => r.category === 'learning_style').map(r => r.selectedOption);

  const prompt = `
    Based on the following comprehensive quiz responses from an Indian student, suggest the top 3 most suitable academic streams for higher secondary education (Class 11-12):

    PERSONALITY TRAITS:
    ${personalityAnswers.join('\n- ')}

    INTERESTS:
    ${interestAnswers.join('\n- ')}

    SKILLS & STRENGTHS:
    ${skillsAnswers.join('\n- ')}

    VALUES & MOTIVATIONS:
    ${valuesAnswers.join('\n- ')}

    LEARNING STYLE:
    ${learningAnswers.join('\n- ')}

    Please provide detailed suggestions for the most suitable streams considering the Indian education system (CBSE/State boards). Return ONLY a valid JSON response in this exact format:

    {
      "suggestions": [
        {
          "stream": "Science - PCM (Physics, Chemistry, Mathematics)",
          "subjects": ["Physics", "Chemistry", "Mathematics", "English", "Computer Science"],
          "suitabilityScore": 85,
          "reasoning": "Based on your strong analytical skills and interest in technology, this stream aligns perfectly with your logical thinking abilities and problem-solving approach.",
          "careerPaths": ["Engineering", "Software Development", "Data Science", "Research Scientist", "Technology Consultant"],
          "colleges": ["IITs", "NITs", "Engineering Colleges", "Technology Universities"],
          "expectedSalary": "₹4-15 LPA",
          "marketDemand": "High"
        }
      ]
    }

    Consider:
    - Indian higher secondary streams: Science (PCM/PCB), Commerce, Arts/Humanities, Vocational
    - Popular career paths in India
    - Current job market trends
    - Entrance exams (JEE, NEET, CA, etc.)
    - Return exactly 3 suggestions ranked by suitability
    - Ensure suitabilityScore is between 70-95
    - Include realistic salary ranges for Indian market
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean the response to extract JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No valid JSON found in response');
    }
    
    const parsed = JSON.parse(jsonMatch[0]);
    return parsed.suggestions || [];
  } catch (error) {
    console.error('Error generating stream suggestions:', error);
    // Fallback suggestions based on common patterns
    return [
      {
        stream: "Science - PCM (Physics, Chemistry, Mathematics)",
        subjects: ["Physics", "Chemistry", "Mathematics", "English", "Computer Science"],
        suitabilityScore: 80,
        reasoning: "Based on your analytical thinking and problem-solving skills, this stream offers excellent opportunities in engineering and technology fields.",
        careerPaths: ["Engineering", "Software Development", "Data Science", "Research", "Technology"],
        colleges: ["IITs", "NITs", "Engineering Colleges"],
        expectedSalary: "₹4-15 LPA",
        marketDemand: "High"
      },
      {
        stream: "Science - PCB (Physics, Chemistry, Biology)",
        subjects: ["Physics", "Chemistry", "Biology", "English", "Mathematics"],
        suitabilityScore: 75,
        reasoning: "Your interest in scientific exploration and helping others aligns well with medical and life sciences.",
        careerPaths: ["Medicine", "Pharmacy", "Biotechnology", "Healthcare", "Research"],
        colleges: ["Medical Colleges", "AIIMS", "Universities"],
        expectedSalary: "₹5-20 LPA",
        marketDemand: "High"
      },
      {
        stream: "Commerce",
        subjects: ["Accountancy", "Business Studies", "Economics", "English", "Mathematics"],
        suitabilityScore: 70,
        reasoning: "Your organizational skills and interest in strategic thinking suit business and commerce fields.",
        careerPaths: ["CA", "MBA", "Banking", "Finance", "Business Management"],
        colleges: ["Commerce Colleges", "Universities", "Business Schools"],
        expectedSalary: "₹3-12 LPA",
        marketDemand: "Medium"
      }
    ];
  }
}

export async function compareStreams(stream1: string, stream2: string, userResponses: QuizResponse[]): Promise<CourseComparison> {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

  const userProfile = {
    personality: userResponses.filter(r => r.category === 'personality').map(r => r.selectedOption),
    interests: userResponses.filter(r => r.category === 'interests').map(r => r.selectedOption),
    skills: userResponses.filter(r => r.category === 'skills').map(r => r.selectedOption),
    values: userResponses.filter(r => r.category === 'values').map(r => r.selectedOption)
  };

  const prompt = `
    Compare these two academic streams for an Indian student: "${stream1}" vs "${stream2}"
    
    Student Profile:
    Personality: ${userProfile.personality.join(', ')}
    Interests: ${userProfile.interests.join(', ')}
    Skills: ${userProfile.skills.join(', ')}
    Values: ${userProfile.values.join(', ')}
    
    Provide a detailed comparison considering Indian education system, job market, and entrance exams. Return ONLY valid JSON:
    
    {
      "comparison": {
        "jobProspects": "Detailed comparison of career opportunities and job availability",
        "salaryComparison": "Expected salary ranges and growth potential comparison",
        "difficultyLevel": "Academic rigor, entrance exam difficulty, and study requirements",
        "timeToEmployment": "Duration to get employed after graduation",
        "recommendation": "Which stream is better for this specific student and detailed reasoning"
      }
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No valid JSON found in response');
    }
    
    const parsed = JSON.parse(jsonMatch[0]);
    return {
      stream1: {} as StreamSuggestion,
      stream2: {} as StreamSuggestion,
      comparison: parsed.comparison
    };
  } catch (error) {
    console.error('Error comparing streams:', error);
    return {
      stream1: {} as StreamSuggestion,
      stream2: {} as StreamSuggestion,
      comparison: {
        jobProspects: `Both ${stream1} and ${stream2} offer good career opportunities. Science streams typically lead to technical careers while Commerce opens business and finance paths.`,
        salaryComparison: "Initial salaries may vary, but both streams offer good growth potential with proper skill development.",
        difficultyLevel: "Both streams require dedication. Science involves more conceptual learning while Commerce focuses on practical applications.",
        timeToEmployment: "Generally 3-4 years for basic employment, with specialized roles requiring additional qualifications.",
        recommendation: `Based on your profile, consider your stronger interests and aptitude. Both streams have excellent prospects in the Indian job market.`
      }
    };
  }
}