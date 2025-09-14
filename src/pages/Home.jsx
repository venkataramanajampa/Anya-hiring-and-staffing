import { useSelector } from 'react-redux'
import HeroSlider from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { Link } from 'react-router-dom'

export default function Home() {
  const { services, objectives } = useSelector(s => s.site)
  return (
    <>
      <HeroSlider />
      <section className="section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading overline="Who We Are" title="Anya Consulting & Services" center />
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <p className="text-lg text-slate-700">
              Anya is an experienced HR partner providing staffing, managed services, and
              training solutions. Our team blends domain expertise with modern delivery models to
              help organizations scale efficiently.
            </p>
            <div className="aspect-video rounded-2xl bg-slate-100 shadow-smooth flex items-center justify-center">
              <img className='w-full' src="http://www.urturn.co/img/home1/top-agency-banner.jpg" alt="" />
              {/* <span className="text-slate-500">Analytics/People Image</span> */}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {objectives.map((o, i) => (
              <div key={i} className="card p-6">
                <h3 className="text-xl font-semibold">{o.title}</h3>
                <p className="mt-3 text-slate-600">{o.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading overline="What We Offer" title="Explore Our Solutions / Services" center />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) =>  <Link key={s.slug} to={`/services/${s.slug}`} className="block">
      <ServiceCard title={s.title} description={s.description} />
    </Link>)}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="card p-10 bg-gradient-to-br from-sky-50 to-white">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="text-3xl font-bold">Our Mode of Delivery</h3>
                <p className="mt-4 text-slate-700">
                  All programs and services are grounded in industry research and delivered by
                  practitioners. Methods are time‑tested to assure effectiveness for participants.
                </p>
                <Link to="/mode-of-delivery" className="btn-primary mt-6 inline-flex">Learn More</Link>
              </div>
              <div className="aspect-video rounded-2xl bg-slate-100 shadow-smooth flex items-center justify-center">
                <span className="text-slate-500">Delivery Illustration</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
