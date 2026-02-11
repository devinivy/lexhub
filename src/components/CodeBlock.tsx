import { codeToHtml } from 'shiki'

interface CodeBlockProps {
  code: string
  lang?: string
  className?: string
}

export async function CodeBlock({
  code,
  lang = 'text',
  className,
}: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang,
    theme: 'github-light',
  })

  return (
    <div
      className={`code-block overflow-x-auto ${className ?? ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
