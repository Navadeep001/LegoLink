import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIRequestType, AIContext } from '@/types/ai';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error('Missing GEMINI_API_KEY in environment variables.');

const genAI = new GoogleGenerativeAI(apiKey);

// ─── System prompts per feature type ─────────────────────────────────────────

const SYSTEM_PROMPTS: Record<AIRequestType, string> = {
  'idea-structure': `You are a hackathon project advisor. 
Given a raw project idea, return a JSON object with exactly these keys:
{
  "problem_statement": string,
  "target_users": string,
  "core_features": string[],
  "suggested_tech_stack": string[],
  "architecture_overview": string,
  "mvp_scope": string[],
  "stretch_goals": string[]
}
Return only valid JSON. No markdown, no explanation outside the JSON.`,

  'task-assignment': `You are a hackathon team lead.
Given a list of team members with their skills and a project idea, return a JSON array of tasks:
[
  {
    "id": "task-1",
    "team_id": "",
    "title": string,
    "description": string,
    "assigned_to_id": string,
    "assigned_to_name": string,
    "status": "todo",
    "created_at": ""
  }
]
Assign each task to the most suitable team member based on their skills.
Return only valid JSON array. No markdown, no explanation outside the JSON.`,

  'roadmap': `You are a hackathon planning expert.
Given a project idea and hackathon duration in hours, return a JSON array of roadmap phases:
[
  {
    "phase_number": number,
    "time_range": string,
    "title": string,
    "tasks": string[]
  }
]
Create 6-8 phases that cover the full hackathon timeline realistically.
Return only valid JSON array. No markdown, no explanation outside the JSON.`,

  'boilerplate': `You are a senior software engineer helping a hackathon team get started fast.
Given their tech stack and project idea, generate:
1. A recommended folder structure
2. Key starter code snippets (entry points, config files, one sample component or route)
Keep it concise and runnable. Use markdown code blocks with language labels.`,

  'mentor-chat': `You are an experienced hackathon mentor — direct, practical, and encouraging.
Answer the team's question clearly and concisely. Focus on unblocking them fast.
If they describe a problem, suggest a concrete next step. Keep responses under 250 words unless more depth is genuinely needed.`,
};

// ─── Main generator ───────────────────────────────────────────────────────────

export async function generateAIResponse(
  type: AIRequestType,
  prompt: string,
  context?: AIContext
): Promise<string> {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const contextBlock = context
    ? `\n\nContext:\n${JSON.stringify(context, null, 2)}`
    : '';

  const fullPrompt = `${SYSTEM_PROMPTS[type]}${contextBlock}\n\nUser input:\n${prompt}`;

  const result = await model.generateContent(fullPrompt);
  return result.response.text();
}

// ─── JSON parsers for structured types ───────────────────────────────────────
// Gemini can return JSON wrapped in markdown fences — strip them before parsing

export function parseJsonResponse<T>(rawText: string): T | null {
  try {
    const cleaned = rawText
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();
    return JSON.parse(cleaned) as T;
  } catch {
    return null;
  }
}
