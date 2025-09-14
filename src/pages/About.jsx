import SectionHeading from '../components/SectionHeading'

export default function About() {
  return (
    <section className="section">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading overline="Welcome To Anya" title="Who We Are?" center />
        <p className="text-lg text-slate-700">
          Anya Consulting & Services is an efficient organization with a footprint across
          HR Consulting, Development, Education & Training, Outsourcing (RPO), Temporary & Permanent
          Staffing. We provide reliable services to corporates and individuals with a decade of
          experience catering to industry needs.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="card p-6">
            <h3 className="font-semibold text-xl">Mission</h3>
            <p className="mt-2 text-slate-600">Enable organizations to scale with the right talent and effective training.</p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-xl">Vision</h3>
            <p className="mt-2 text-slate-600">Be the most trusted partner for workforce solutions and learning.</p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-xl">Focus</h3>
            <p className="mt-2 text-slate-600">Quality, speed, and outcomes via technology‑enabled delivery.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
