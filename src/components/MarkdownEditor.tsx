'use client'

import dynamic from 'next/dynamic'
import '@uiw/react-md-editor/markdown-editor.css'
import '@uiw/react-markdown-preview/markdown.css'

const MDEditor = dynamic(() => import('@uiw/react-md-editor'), {
  ssr: false,
  loading: () => (
    <div className="h-[280px] rounded-lg border border-gray-300 bg-gray-50 animate-pulse" />
  ),
})

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  id?: string
}

export default function MarkdownEditor({
  value,
  onChange,
  id,
}: MarkdownEditorProps) {
  return (
    <div data-color-mode="light">
      <MDEditor
        value={value}
        onChange={next => onChange(next ?? '')}
        height={280}
        preview="live"
        visibleDragbar={false}
        commandsFilter={command =>
          command.name === 'fullscreen' ? false : command
        }
        textareaProps={{
          id,
          placeholder: '마크다운으로 메모를 작성하세요',
        }}
      />
    </div>
  )
}
