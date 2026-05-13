"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Store",
    category: "Web Development",
    description: "Full-stack online store with cart, payments, and admin dashboard.",
    tech: ["Next.js", "Tailwind", "MongoDB"],
    color: "from-violet-500 to-indigo-500",
  },
  {
    title: "Brand Identity",
    category: "Logo & Branding",
    description: "Complete brand identity including logo, colors, and typography.",
    tech: ["Illustrator", "Figma"],
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "SEO Campaign",
    category: "SEO",
    description: "Increased organic traffic by 200% in 3 months for a local business.",
    tech: ["SEMrush", "Google Analytics"],
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "Hospital Management",
    category: "College Project",
    description: "Patient records, appointments, and billing management system.",
    tech: ["React", "Node.js", "MySQL"],
    color: "from-orange-500 to-amber-500",
  },
  {
    title: "Travel Blog",
    category: "Content Writing",
    description: "50+ SEO-optimized travel articles driving 10k monthly visitors.",
    tech: ["WordPress", "SEO"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Social Media App",
    category: "Web Development",
    description: "Mobile app with real-time chat, posts, likes, and notifications.",
    tech: ["React Native", "Firebase"],
    color: "from-purple-500 to-violet-500",
  },
];

export default function Portfolio() {
  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-violet-600 font-semibold text-sm uppercase tracking-widest">Our Work</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2">Portfolio</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto text-lg">
            A selection of projects we're proud of.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-violet-50 transition-all duration-300"
            >
              {/* Colored Top */}
              <div className={`h-40 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                <span className="text-white text-4xl font-extrabold opacity-20 group-hover:opacity-30 transition-opacity">
                  {project.title.charAt(0)}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs font-semibold text-violet-500 bg-violet-50 px-3 py-1 rounded-full">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-3 mb-2">{project.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}