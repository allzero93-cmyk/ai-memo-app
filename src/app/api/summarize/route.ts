import { GoogleGenAI } from '@google/genai'
import { NextResponse } from 'next/server'

const GEMINI_MODEL = 'gemini-3.1-flash-lite'
const MAX_CONTENT_LENGTH = 8000

interface SummarizeRequestBody {
  content?: unknown
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) {
    return NextResponse.json(
      { error: 'GEMINI_API_KEY가 설정되지 않았습니다.' },
      { status: 500 }
    )
  }

  let body: SummarizeRequestBody
  try {
    body = (await request.json()) as SummarizeRequestBody
  } catch {
    return NextResponse.json(
      { error: '요청 본문을 읽을 수 없습니다.' },
      { status: 400 }
    )
  }

  if (typeof body.content !== 'string' || !body.content.trim()) {
    return NextResponse.json(
      { error: '요약할 메모 내용이 없습니다.' },
      { status: 400 }
    )
  }

  const content = body.content.trim().slice(0, MAX_CONTENT_LENGTH)

  try {
    const ai = new GoogleGenAI({ apiKey })
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `다음 메모 내용을 한국어로 2~4문장으로 간결하게 요약하세요. 마크다운 문법 기호는 제거하고 핵심만 남기세요.\n\n${content}`,
    })

    const summary = response.text?.trim()
    if (!summary) {
      return NextResponse.json(
        { error: '요약을 생성하지 못했습니다.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ summary })
  } catch (error) {
    console.error('Failed to summarize memo:', error)
    return NextResponse.json(
      { error: '메모 요약 중 오류가 발생했습니다.' },
      { status: 502 }
    )
  }
}
