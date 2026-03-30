import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
  baseURL: 'https://api.deepseek.com/v1',
});

export async function POST(req: NextRequest) {
  try {
    const { topic, format, length, guestName, targetAudience } = await req.json();

    const lengthMap: Record<string, string> = {
      short: '15-20 minutes',
      medium: '30-45 minutes',
      long: '60-90 minutes',
    };

    const prompt = `You are an expert podcast scriptwriter and content producer. Create a complete, production-ready podcast episode script.

Episode Details:
- Topic: ${topic}
- Format: ${format}
- Target Length: ${lengthMap[length] || '30-45 minutes'}
${guestName ? `- Guest: ${guestName}` : ''}
${targetAudience ? `- Target Audience: ${targetAudience}` : ''}

Generate a full podcast episode with:

1. **Episode Title & Description** (for show notes and Apple Podcasts/Spotify)
2. **Episode Outline** with timestamps
3. **Full Script** including:
   - Cold Open / Hook
   - Introduction & Welcome
   - Segment breakdowns with timestamps
   - Interview questions (if applicable)
   - Transition segments
   - Key talking points with depth
   - Call-to-action
   - Outro

Make the script engaging, professional, and naturally conversational. Include [HOST], [GUEST], [MUSIC], [AD BREAK] stage directions where relevant.`;

    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1500,
      temperature: 0.8,
    });

    const output = completion.choices[0].message.content || 'No output generated.';
    return NextResponse.json({ output });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
}
