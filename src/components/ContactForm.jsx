import { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const submit = (e) => {
    e.preventDefault()
    alert('Form submitted. (Wire this to your backend later)')
  }

  return (
    <form onSubmit={submit} className="card p-6 space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Name"
          value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
        <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Email"
          value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
      </div>
      <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Mobile Number"
        value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})}/>
      <textarea rows={5} className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Message"
        value={form.message} onChange={e=>setForm({...form, message:e.target.value})}/>
      <button className="btn-primary w-full md:w-auto">Send Message</button>
    </form>
  )
}
