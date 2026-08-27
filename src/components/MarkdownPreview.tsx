'use client'

import dynamic from 'next/dynamic'
import '@uiw/react-markdown-preview/markdown.css'

const Markdown = dynamic(() => import('@uiw/react-markdown-preview'), {
  ssr: false,
})

interface MarkdownPreviewProps {
  source: string
}

export default function MarkdownPreview({ source }: MarkdownPreviewProps) {
  return (
    <div
      data-color-mode="light"
      className="memo-markdown-preview pointer-events-none max-h-24 overflow-hidden"
    >
      <Markdown source={source} />
    </div>
  )
}
