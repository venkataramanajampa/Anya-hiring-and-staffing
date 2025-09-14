import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

export default function Footer() {
  const { company } = useSelector(s => s.site)
  return (
    <footer className="bg-slate-900 text-slate-200 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-xl font-semibold">{company.name}</h4>
          <p className="mt-3 text-slate-400">We create proper recruitment channels via sourcing and head-hunting coupled with training.</p>
        </div>
        <div>
          <h5 className="font-semibold">Quick Links</h5>
          <ul className="mt-3 space-y-2">
            <li><Link className="hover:underline" to="/">Home</Link></li>
            <li><Link className="hover:underline" to="/about">About Us</Link></li>
            <li><Link className="hover:underline" to="/services">Services</Link></li>
            <li><Link className="hover:underline" to="/mode-of-delivery">Mode of Delivery</Link></li>
            <li><Link className="hover:underline" to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold">Contact Us</h5>
          <p className="mt-3 text-slate-300">{company.addressLine}</p>
          <p className="mt-2">📞 {company.phone}</p>
        </div>
      </div>
      <div className="border-t border-slate-700 py-4 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  )
}
