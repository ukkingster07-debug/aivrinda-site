import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'

interface AnimatedHeadingProps {
  text: string
  className?: string
  initialDelay?: number
  charDelay?: number
}

export default function AnimatedHeading({
  text,
  className = '',
  initialDelay = 200,
  charDelay = 30,
}: AnimatedHeadingProps) {
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), initialDelay)
    return () => clearTimeout(t)
  }, [initialDelay])

  const lines = text.split('\n')

  const charStyle = (lineIndex: number, lineLength: number, charIndex: number): CSSProperties => ({
    opacity: started ? 1 : 0,
    transform: started ? 'translateX(0)' : 'translateX(-18px)',
    transition: 'opacity 500ms ease, transform 500ms ease',
    transitionDelay: `${lineIndex * lineLength * charDelay + charIndex * charDelay}ms`,
  })

  return (
    <h1 className={className} style={{ letterSpacing: '-0.04em' }}>
      {lines.map((line, lineIndex) => {
        const words = line.split(' ')
        let cursor = 0

        return (
          <span key={lineIndex} className="block">
            {words.map((word, wordIndex) => {
              const start = cursor
              const isLast = wordIndex === words.length - 1
              cursor += word.length + (isLast ? 0 : 1)

              return (
                // words are non-breaking units so lines never wrap mid-word
                <span key={wordIndex} className="inline-block whitespace-nowrap">
                  {word.split('').map((char, ci) => (
                    <span
                      key={ci}
                      className="inline-block"
                      style={charStyle(lineIndex, line.length, start + ci)}
                    >
                      {char}
                    </span>
                  ))}
                  {!isLast && (
                    <span
                      className="inline-block"
                      style={charStyle(lineIndex, line.length, start + word.length)}
                    >
                      {'\u00A0'}
                    </span>
                  )}
                </span>
              )
            })}
          </span>
        )
      })}
    </h1>
  )
}
