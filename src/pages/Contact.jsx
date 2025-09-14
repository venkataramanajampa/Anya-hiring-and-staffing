import { useSelector } from 'react-redux'
import SectionHeading from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  const { company } = useSelector(s => s.site)
  return (
    <section className="section">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
        <div>
          <SectionHeading overline="Write a Message" title="Have Any Questions?" />
          <ContactForm />
        </div>
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-xl font-semibold">Contact Info</h3>
            <p className="mt-3">📍 {company.addressLine}</p>
            <p className="mt-2">📞 {company.phone}</p>
            <p className="mt-2">✉️ {company.email}</p>
          </div>
          <div className="card overflow-hidden">
            <iframe
              title="Office Location"
              className="w-full h-64"
              src="https://maps.google.com/maps?q=Begumpet%20Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed">
            </iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
