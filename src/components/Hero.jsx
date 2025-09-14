// src/components/HeroSlider.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// ✅ import files from src/assets
import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";

export default function HeroSlider() {
  const slides = [
    { img: hero1, title: "Anya Consulting & Services", tagline: "MOVING YOU FORWARD", desc: "Helping clients solve complex HR challenges using innovative techniques." },
    { img: hero2, title: "Staffing & Recruitment",         tagline: "GLOBAL TALENT SOLUTIONS", desc: "Temporary and permanent staffing solutions tailored for organizations worldwide." },
    { img: hero3, title: "Training & Development",         tagline: "BUILDING FUTURE SKILLS",   desc: "Corporate training, IT programs, and e-learning modules for professionals." }
  ];

  return (
    <div className="relative w-full h-[80vh]">
      <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 3000, disableOnInteraction: false }} pagination={{ clickable: true }} loop className="h-full">
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="w-full h-full bg-cover bg-center relative" style={{ backgroundImage: `url(${s.img})` }}>
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
                <h1 className="text-3xl md:text-5xl font-bold">{s.title}</h1>
                <h2 className="text-2xl md:text-4xl font-extrabold mt-4 text-blue-400">{s.tagline}</h2>
                <p className="mt-6 max-w-2xl">{s.desc}</p>
                <div className="mt-8 flex gap-4">
                  <button className="btn-primary">Read More</button>
                  <a href="/contact" className="px-5 py-3 rounded-xl border border-white hover:bg-white hover:text-black transition">Contact Us</a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

































// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/pagination";

// export default function HeroSlider() {
//   const slides = [
//     {
//       img: "/assets/hero1.jpg",
//       title: "UR TURN Consulting & Services",
//       tagline: "MOVING YOU FORWARD",
//       desc: "Helping clients solve complex HR challenges using innovative techniques."
//     },
//     {
//       img: "/assets/hero2.jpg",
//       title: "Staffing & Recruitment",
//       tagline: "GLOBAL TALENT SOLUTIONS",
//       desc: "Temporary and permanent staffing solutions tailored for organizations worldwide."
//     },
//     {
//       img: "/assets/hero3.jpg",
//       title: "Training & Development",
//       tagline: "BUILDING FUTURE SKILLS",
//       desc: "Corporate training, IT programs, and e-learning modules for professionals."
//     }
//   ];

//   return (
//     <div className="relative w-full h-[80vh]">
//       <Swiper
//         modules={[Autoplay, Pagination]}
//         autoplay={{ delay: 3000, disableOnInteraction: false }}
//         pagination={{ clickable: true }}
//         loop={true}
//         className="h-full"
//       >
//         {slides.map((slide, i) => (
//           <SwiperSlide key={i}>
//             <div
//               className="w-full h-full bg-cover bg-center relative"
//               style={{ backgroundImage: `${slide.img}` }}
//             >
//               {/* Overlay */}
//               <div className="absolute inset-0 bg-black/40"></div>

//               {/* Text content */}
//               <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
//                 <h1 className="text-3xl md:text-5xl font-bold">{slide.title}</h1>
//                 <h2 className="text-2xl md:text-4xl font-extrabold mt-4 text-blue-400">
//                   {slide.tagline}
//                 </h2>
//                 <p className="mt-6 max-w-2xl">{slide.desc}</p>
//                 <div className="mt-8 flex gap-4">
//                   <button className="btn-primary">Read More</button>
//                   <button className="px-5 py-3 rounded-xl border border-white hover:bg-white hover:text-black transition">
//                     Contact Us
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// }












// import { useSelector } from 'react-redux'
// import { Link } from 'react-router-dom'

// export default function Hero() {
//   const { company } = useSelector(s => s.site)
//   return (
//     <section className="relative overflow-hidden">
//       <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-50 to-white" />
//       <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
//         <div>
//           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
//             {company.name} <span className="block text-brand">{company.tagline}</span>
//           </h1>
//           <p className="mt-6 text-lg text-slate-600 max-w-prose">{company.shortAbout}</p>
//           <div className="mt-8 flex gap-4">
//             <Link className="btn-primary" to="/contact">Upload Resume</Link>
//             <Link className="px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50" to="/services">Explore Services</Link>
//           </div>
//         </div>
//         <div className="relative">
//           <div className="aspect-video rounded-2xl bg-slate-200 shadow-smooth flex items-center justify-center text-slate-500">
//             {/* placeholder hero image */}
//             <span className="text-xl">Corporate Team • Hero Image</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
