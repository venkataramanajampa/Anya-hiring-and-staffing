import { useSelector } from 'react-redux'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { Link } from 'react-router-dom'

export default function Services() {
  // Either selector works; this one is explicit:
  const services = useSelector(state => state.site.services)

  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading overline="What We Offer" title="Our Services" center />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           {services.map((s, i) =>  <Link key={s.slug} to={`/services/${s.slug}`} className="block">
                <ServiceCard title={s.title} description={s.description} />
              </Link>)}
        </div>
      </div>
    </section>
  )
}















// import { useSelector } from 'react-redux'
// import SectionHeading from '../components/SectionHeading'
// import ServiceCard from '../components/ServiceCard'

// export default function Services() {
//   const { services } = useSelector(s => s.site)
//   return (
//     <section className="section">
//       <div className="max-w-7xl mx-auto px-6">
//         <SectionHeading overline="What We Offer" title="Our Services" center />
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {services.map((s, i) => (
//             <ServiceCard key={i} title={s.title} description={s.description} />
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
