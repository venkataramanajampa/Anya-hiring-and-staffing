export default function SectionHeading({ overline, title, center=false }) {
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      {overline && <p className="text-brand font-semibold">{overline}</p>}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">{title}</h2>
    </div>
  )
}
