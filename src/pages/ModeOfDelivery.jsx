import SectionHeading from '../components/SectionHeading'

export default function ModeOfDelivery() {
  return (
    <section className="section">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading overline="How We Work" title="Our Mode of Delivery" center />
        <div className="card p-8 space-y-4">
          <p>• Discovery workshops with stakeholders to define outcomes and SLAs.</p>
          <p>• Blended delivery model: onsite coordination + remote execution.</p>
          <p>• Standard operating procedures and governance dashboards.</p>
          <p>• Continuous improvement via feedback loops and training.</p>
        </div>
      </div>
    </section>
  )
}
