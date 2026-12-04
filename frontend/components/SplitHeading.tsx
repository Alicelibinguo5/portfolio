// A two-line heading: the plain label, then a short italic phrase set in from the left.
// Example: "Focus areas" / "where I go deep".
type Props = {
  label: string
  phrase: string
  as?: 'h1' | 'h2'
  className?: string
}

export default function SplitHeading({ label, phrase, as: Tag = 'h2', className = '' }: Props) {
  return (
    <Tag className={`split-heading ${Tag === 'h1' ? 'split-heading--page' : ''} ${className}`}>
      <span className="split-label">{label}</span>
      <span className="split-phrase">{phrase}</span>
    </Tag>
  )
}
