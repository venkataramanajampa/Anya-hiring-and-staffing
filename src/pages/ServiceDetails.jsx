import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ServiceDetail() {
  const { slug } = useParams();
  const { services } = useSelector((s) => s.site);
  const svc = services.find((s) => s.slug === slug);

  if (!svc) {
    return (
      <section className="section">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-2xl font-semibold">Service not found</h1>
          <Link to="/services" className="btn-primary mt-6 inline-flex">Back to Services</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="max-w-6xl mx-auto px-6 space-y-8">
        {/* Hero banner (optional) */}
        <div
          className="w-full h-64 md:h-80 rounded-2xl bg-cover bg-center shadow-smooth"
          style={{ backgroundImage: `url(${svc.hero || ''})` }}
        >
          <div className="w-full h-full rounded-2xl bg-black/30 flex items-end p-6">
            <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow">
              {svc.title}
            </h1>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <p className="text-lg text-slate-700">{svc.description}</p>

            <div className="mt-6 space-y-3">
              {(svc.bullets || []).map((b, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand" />
                  <p className="text-slate-700">{b}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="card p-6">
            <h3 className="text-lg font-semibold">Why choose us</h3>
            <ul className="mt-3 list-disc pl-5 text-slate-700 space-y-1">
              <li>Domain-experienced recruiters/trainers</li>
              <li>Measured SLAs and quality gates</li>
              <li>Scalable, tech-enabled delivery</li>
            </ul>
            <Link to="/contact" className="btn-primary mt-6 inline-flex">Talk to us</Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
