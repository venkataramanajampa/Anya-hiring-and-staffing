import { useSelector } from 'react-redux'

export default function TopBar() {
  const { company } = useSelector(s => s.site)
  return (
    <div className="hidden md:block bg-slate-900 text-slate-100 text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        <div className="space-x-6">
          <span>🕘 {company.workHours}</span>
          <span>📍 {company.addressLine}</span>
        </div>
        <div className="space-x-4">
          <a href={`tel:${company.phone}`} className="hover:underline">📞 {company.phone}</a>
          <a href={company.social.facebook} className="hover:opacity-80">🌐</a>
        </div>
      </div>
    </div>
  )
}
