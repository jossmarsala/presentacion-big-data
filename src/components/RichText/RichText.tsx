import { Fragment } from 'react'

const TOKEN = /(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`)/g

interface RichTextProps {
  text: string
}

/**
 * Renders the inline emphasis used by the source document:
 * **bold**, _italic_ and `code`.
 */
export default function RichText({ text }: RichTextProps) {
  return (
    <>
      {text.split(TOKEN).map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>
        }
        if (part.startsWith('_') && part.endsWith('_')) {
          return <em key={index}>{part.slice(1, -1)}</em>
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={index} className="pp-inline-code">
              {part.slice(1, -1)}
            </code>
          )
        }
        return <Fragment key={index}>{part}</Fragment>
      })}
    </>
  )
}
