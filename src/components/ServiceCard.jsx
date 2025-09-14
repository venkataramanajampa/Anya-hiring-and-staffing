export default function ServiceCard({ title, description }) {
  return (
    <div className="card p-6 hover:shadow-xl transition h-full">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-slate-600">{description}</p>
      <span className="mt-4 inline-flex text-brand font-medium">Learn more →</span>
    </div>
  );
}




// export default function ServiceCard({ title, description }) {
//   return (
//     <div className="card p-6 hover:shadow-xl transition">
//       <h3 className="text-xl font-semibold">{title}</h3>
//       <p className="mt-3 text-slate-600">{description}</p>
//     </div>
//   )
// }
