export default function Logo({ className = 'text-2xl' }) {
  return (
    <span
      className={`font-logo font-semibold tracking-tight text-ink ${className}`}
    >
      IDo<span className="text-brand">STEM</span>
    </span>
  )
}
