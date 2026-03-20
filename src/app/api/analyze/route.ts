import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
});

interface JobFormData {
  jobTitle: string;
  company: string;
  location: string;
  salary: string;
  description: string;
  requirements: string;
}

interface AnalysisResult {
  result: 'REAL' | 'FAKE';
  confidence: number;
  riskScore: number;
  redFlags: string[];
  greenFlags: string[];
  analysisDetails: string;
}

async function analyzeJobWithAI(jobData: JobFormData): Promise<AnalysisResult> {
  const prompt = `
You are a job fraud detection expert. Analyze the following job posting and determine if it is REAL or FAKE.

Job Title: ${jobData.jobTitle}
Company: ${jobData.company || 'Not provided'}
Location: ${jobData.location || 'Not provided'}
Salary: ${jobData.salary || 'Not provided'}
Description: ${jobData.description}
Requirements: ${jobData.requirements || 'Not provided'}

Respond ONLY with a valid JSON object in this exact format:
{
  "result": "REAL" or "FAKE",
  "confidence": <number between 0 and 1>,
  "riskScore": <integer 0-100>,
  "redFlags": ["flag1", "flag2"],
  "greenFlags": ["flag1", "flag2"],
  "analysisDetails": "A 2-3 sentence explanation of your verdict."
}
`;

  const response = await openai.chat.completions.create({
    model: 'llama-3.1-8b-instant',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.2,
  });

  const raw = response.choices[0].message.content!;
  return JSON.parse(raw) as AnalysisResult;
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ success: false, error: 'Groq API key not configured' }, { status: 500 });
    }

    const body: JobFormData = await request.json();

    if (!body.jobTitle || !body.description) {
      return NextResponse.json({ success: false, error: 'Title and description are required' }, { status: 400 });
    }

    const analysis = await analyzeJobWithAI(body);

    const savedAnalysis = await db.jobAnalysis.create({
      data: {
        jobTitle: body.jobTitle,
        company: body.company || null,
        location: body.location || null,
        salary: body.salary || null,
        description: body.description,
        requirements: body.requirements || null,
        result: analysis.result,
        confidence: analysis.confidence,
        riskScore: analysis.riskScore,
        redFlags: JSON.stringify(analysis.redFlags),
        greenFlags: JSON.stringify(analysis.greenFlags),
        analysisDetails: analysis.analysisDetails,
      },
    });

    return NextResponse.json({
      success: true,
      id: savedAnalysis.id,
      result: {
        ...analysis,
        id: savedAnalysis.id,
        createdAt: savedAnalysis.createdAt.toISOString(),
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('POST Error:', message);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      const history = await db.jobAnalysis.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10,
      });
      return NextResponse.json({ success: true, history });
    }

    const analysis = await db.jobAnalysis.findUnique({ where: { id } });

    if (!analysis) return NextResponse.json({ success: false }, { status: 404 });

    return NextResponse.json({
      success: true,
      result: {
        ...analysis,
        redFlags: JSON.parse(analysis.redFlags),
        greenFlags: JSON.parse(analysis.greenFlags),
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}