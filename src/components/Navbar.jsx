import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useState } from 'react'
import logoUrl from '../assets/logo.svg'

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg text-sm font-medium ${isActive ? 'text-brand' : 'text-slate-700 hover:text-brand'}`

export default function Navbar() {
  const { services } = useSelector(s => s.site)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const goToService = (slug) => {
    setOpen(false)
    navigate(`/services/${slug}`)
  }

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoUrl} alt="UR TURN" className="h-10 w-10" />
            <span className="font-semibold text-xl">Anya</span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About Us</NavLink>

            {/* Hover dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <button className="px-3 py-2 text-slate-700 hover:text-brand text-sm font-medium">
                Services ▾
              </button>

              {open && (
                <div className="absolute left-0 mt-2 w-72 bg-white rounded-xl shadow-lg ring-1 ring-black/5 z-50 overflow-hidden">
                  {services.map((s) => (
                    <button
                      key={s.slug}
                      onClick={() => goToService(s.slug)}
                      className="w-full text-left px-4 py-2.5 hover:bg-slate-50 text-sm"
                    >
                      {s.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/mode-of-delivery" className={navLinkClass}>Mode of Delivery</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact Us</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/contact" className="btn-primary hidden sm:inline-flex">Upload Resume</Link>
          </div>
        </div>
      </div>
    </header>
  )
}










// import { Link, NavLink } from 'react-router-dom'
// import TopBar from './TopBar'
// import logoUrl from '../assets/logo.svg'

// const navLinkClass = ({ isActive }) =>
//   `px-3 py-2 rounded-lg text-sm font-medium ${isActive ? 'text-brand' : 'text-slate-700 hover:text-brand'}`

// export default function Navbar() {
//   return (
//     <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-100">
//       <TopBar />
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="flex items-center justify-between py-4">
//           <Link to="/" className="flex items-center gap-3">
//             <img src={logoUrl} alt="UR TURN" className="h-10 w-10" />
//             <span className="font-semibold text-xl">Anya</span>
//           </Link>

//           <nav className="hidden md:flex items-center gap-2">
//             <NavLink to="/" className={navLinkClass}>Home</NavLink>
//             <NavLink to="/about" className={navLinkClass}>About Us</NavLink>
//             <NavLink to="/services" className={navLinkClass}>Services</NavLink>
//             <NavLink to="/mode-of-delivery" className={navLinkClass}>Mode of Delivery</NavLink>
//             <NavLink to="/contact" className={navLinkClass}>Contact Us</NavLink>
//           </nav>

//           <div className="flex items-center gap-3">
//             <Link to="/contact" className="btn-primary hidden sm:inline-flex">Upload Resume</Link>
//             {/* Mobile menu later */}
//           </div>
//         </div>
//       </div>
//     </header>
//   )
// }
