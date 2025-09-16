import { NextRequest, NextResponse } from 'next/server'
import { generateStreamSuggestions } from '@/lib/gemini'

export async function POST(request: NextRequest) {
  try {
    const { responses } = await request.json()
    
    if (!responses || !Array.isArray(responses)) {
      return NextResponse.json(
        { error: 'Invalid responses format' },
        { status: 400 }
      )
    }

    const suggestions = await generateStreamSuggestions(responses)
    
    return NextResponse.json({ suggestions })
  } catch (error) {
    console.error('Error generating stream suggestions:', error)
    return NextResponse.json(
      { error: 'Failed to generate suggestions' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'Stream suggestions API endpoint. Use POST with quiz responses.' },
    { status: 200 }
  )
}