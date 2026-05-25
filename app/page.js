"use client";

import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      title: "Residential Structural Engineering",
      desc: "Structural engineering solutions for custom homes, granny flats, duplexes, renovations, upper-storey additions and small residential developments across Sydney and NSW.",
    },
    {
      title: "Commercial Structural Design",
      desc: "Engineering consultancy for small commercial buildings, retail upgrades and mixed-use projects where practical construction support is required.",
    },
    {
      title: "Structural Alterations",
      desc: "Beam design, wall removals, structural openings and engineering support for residential renovation and modification works.",
    },
    {
      title: "Retaining Wall Engineering",
      desc: "Residential retaining wall design, excavation support, structural assessments and drainage coordination services.",
    },
    {
      title: "Construction Support",
      desc: "Construction stage inspections, builder coordination, engineering certification and practical site support.",
    },
    {
      title: "Engineering Reports",
      desc: "Structural inspections, dilapidation reports, engineer certifications and council compliance documentation.",
    },
  ];

  const projects = [
    {
      title: "Residential House Extension Engineering",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop",
      location: "Rouse Hill, NSW",
      desc: "Structural engineering design and construction support for a residential house extension including beam design, footing upgrades, wall removal engineering and council documentation.",
    },
    {
      title: "Granny Flat Structural Design",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1800&auto=format&fit=crop",
      location: "Kellyville, NSW",
      desc: "Engineering documentation and practical design support for a small-scale granny flat project including footing, slab and structural framing considerations.",
    },
    {
      title: "Residential Retaining Wall Project",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1800&auto=format&fit=crop",
      location: "Castle Hill, NSW",
      desc: "Residential retaining wall engineering support including wall design, structural assessment, site coordination and construction-stage advice.",
    },
  ];

  const referrals = [
    {
      name: "Residential Builder",
      text: "AHC INTERIOR provided practical engineering support with fast turnaround times and clear communication throughout construction.",
    },
    {
      name: "Home Renovation Client",
      text: "The team helped us understand the structural requirements for our renovation and provided clear documentation for the builder.",
    },
    {
      name: "Architectural Designer",
      text: "The engineering team worked closely with our design consultants and builders to deliver practical outcomes.",
    },
  ];

  const process = [
    {
      title: "Initial Consultation & Project Review",
      desc: "Reviewing architectural plans, residential construction requirements, site conditions and project objectives to determine the most suitable engineering approach.",
    },
    {
      title: "Structural Concept Development",
      desc: "Developing practical structural systems including footing layouts, slab design, framing systems, retaining wall concepts and beam coordination.",
    },
    {
      title: "Engineering Calculations & Documentation",
      desc: "Preparing structural calculations, engineering drawings and documentation aligned with Australian Standards and construction requirements.",
    },
    {
      title: "Consultant & Builder Coordination",
      desc: "Working closely with architects, certifiers, builders and contractors to streamline approvals, resolve construction queries and support project delivery.",
    },
    {
      title: "Construction Stage Inspections",
      desc: "Undertaking site inspections during footing, slab, reinforcement, steel and framing stages to verify construction compliance and structural integrity.",
    },
    {
      title: "Final Certification & Completion",
      desc: "Providing engineering certification, compliance documentation and practical support to assist project completion and council requirements.",
    },
  ];

  return (
    <main className="bg-white text-slate-900 font-sans scroll-smooth">
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/75 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-white">
            <h1 className="text-2xl font-bold tracking-wide">AHC INTERIOR</h1>
            <p className="text-xs text-slate-300 tracking-[0.2em] uppercase">Engineering & Construction Support</p>
          </div>
          <nav className="hidden lg:flex items-center gap-8 text-white text-sm uppercase tracking-wide">
            <a href="#home">Home</a>
            <a href="#services">Our Services</a>
            <a href="#about">About Us</a>
            <a href="#projects">Projects</a>
            <a href="#referrals">Customer Referrals</a>
            <a href="#process">Engineering Process</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" className="relative min-h-screen flex items-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2200&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-40 text-white">
          <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-5xl">
            <p className="uppercase tracking-[0.25em] text-sm mb-6 text-slate-200">Residential Engineering & Construction Support Company</p>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">Structural Engineering Solutions Designed Around Real Construction Outcomes</h1>
            <p className="text-xl leading-relaxed text-slate-200 max-w-3xl mb-10">AHC INTERIOR provides residential engineering consultancy and practical construction support services for homeowners, builders and developers across Sydney and New South Wales.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="bg-white text-black px-8 py-4 rounded-2xl font-semibold">Discuss Your Project</a>
              <a href="#projects" className="border border-white px-8 py-4 rounded-2xl font-semibold">View Projects</a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          {[
            ["300+", "Residential Projects Delivered"],
            ["12+", "Years Combined Industry Experience"],
            ["24hr", "Typical Response Time"],
            ["NSW", "Engineering + Construction Support"],
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-[2rem] p-10 shadow-lg border border-slate-100">
              <h3 className="text-5xl font-bold mb-4">{item[0]}</h3>
              <p className="text-slate-600 text-lg">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mb-20">
            <p className="uppercase tracking-[0.2em] text-sm text-slate-500 mb-4">Engineering Services</p>
            <h2 className="text-5xl font-bold leading-tight mb-8">Engineering & Construction Support Services</h2>
            <p className="text-lg text-slate-600 leading-relaxed">Practical engineering and construction support for residential building projects, small house projects, granny flats, renovations, retaining walls and structural alteration works.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-slate-50 rounded-[2rem] p-10 shadow-lg border border-slate-100 hover:-translate-y-2 transition">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 mb-8"></div>
                <h3 className="text-2xl font-bold mb-5">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-28 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-20">
            <div>
              <p className="uppercase tracking-[0.2em] text-sm text-slate-400 mb-4">About AHC INTERIOR</p>
              <h2 className="text-5xl font-bold leading-tight mb-8">Engineering Capability Backed By Practical Construction Knowledge</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">AHC INTERIOR provides both residential engineering consultancy and practical construction support services for homeowners, builders and developers across Sydney and New South Wales.</p>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">Our experience across residential construction environments allows us to support projects from early design coordination through to construction stage inspections and practical site support.</p>
              <p className="text-slate-300 text-lg leading-relaxed">We focus on practical, buildable and cost-effective engineering outcomes aligned with Australian Standards and real construction conditions.</p>
            </div>
            <div className="rounded-[2rem] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop" alt="Residential construction support" className="w-full h-[520px] object-cover" />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {["Residential Structural Design", "Builder Coordination", "Construction Stage Inspections"].map((item) => (
              <div key={item} className="bg-white/5 rounded-[2rem] p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-4">{item}</h3>
                <p className="text-slate-300">Practical engineering support designed for real residential construction projects.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-28 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-5xl mb-20">
            <p className="uppercase tracking-[0.2em] text-sm text-slate-500 mb-4">Residential Projects</p>
            <h2 className="text-5xl font-bold leading-tight mb-8">Residential Engineering Experience Across Sydney</h2>
            <p className="text-lg text-slate-600 leading-relaxed">Our project experience includes house extensions, granny flats, retaining walls, residential renovations and small residential construction support across Sydney and New South Wales.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-10">
            {projects.map((project) => (
              <div key={project.title} className="bg-white rounded-[2rem] overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300">
                <div className="h-[320px] overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                </div>
                <div className="p-8">
                  <p className="text-sm uppercase tracking-[0.15em] text-slate-500 mb-3">{project.location}</p>
                  <h3 className="text-2xl font-bold mb-5">{project.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-6">{project.desc}</p>
                  <div className="space-y-3 text-slate-600 text-sm">
                    <p>• Residential structural documentation</p>
                    <p>• Builder and consultant coordination</p>
                    <p>• Construction stage support</p>
                    <p>• Australian Standards compliance</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="referrals" className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mb-20">
            <p className="uppercase tracking-[0.2em] text-sm text-slate-500 mb-4">Customer Referrals</p>
            <h2 className="text-5xl font-bold leading-tight mb-8">Trusted By Builders, Designers & Property Owners</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {referrals.map((item) => (
              <div key={item.name} className="bg-slate-50 rounded-[2rem] p-10 shadow-lg border border-slate-100">
                <h3 className="text-2xl font-bold mb-5">{item.name}</h3>
                <p className="text-slate-600 leading-relaxed text-lg mb-6">“{item.text}”</p>
                <div className="text-yellow-500 text-xl">★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-28 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="uppercase tracking-[0.2em] text-sm text-slate-500 mb-4">Engineering Process</p>
            <h2 className="text-5xl font-bold leading-tight mb-10">A Structured Approach To Residential Project Delivery</h2>
            <div className="space-y-10">
              {process.map((step, index) => (
                <div key={step.title} className="flex gap-6 items-start">
                  <div className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl shrink-0 shadow-lg">{index + 1}</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-lg">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1800&auto=format&fit=crop" alt="Residential structural engineering process" className="w-full h-[320px] object-cover" />
            </div>
            <div className="bg-white rounded-[2rem] p-10 shadow-xl border border-slate-100">
              <h3 className="text-3xl font-bold mb-6">Practical Support From Design Through Construction</h3>
              <p className="text-slate-600 leading-relaxed text-lg">Our team understands that successful engineering outcomes require more than calculations and drawings. We focus on delivering practical solutions that integrate efficiently with real residential construction environments.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-28">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.2em] text-sm text-slate-500 mb-4">Contact Us</p>
          <h2 className="text-5xl font-bold leading-tight mb-8">Discuss Your Next Residential Engineering Project</h2>
          <div className="grid md:grid-cols-3 gap-8 text-left mt-16">
            <div className="bg-slate-50 rounded-[2rem] p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Phone</h3>
              <p className="text-slate-600">0402766466</p>
            </div>
            <div className="bg-slate-50 rounded-[2rem] p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Email</h3>
              <p className="text-slate-600">office@ahcinterior.com.au</p>
            </div>
            <div className="bg-slate-50 rounded-[2rem] p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Office</h3>
              <p className="text-slate-600">Unit G01, 5 Money Close<br />Rouse Hill NSW 2155</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
