"use client";

import { motion } from "framer-motion";
import { Palette, Code, PenTool, FileText, Search, Sparkles, GraduationCap } from "lucide-react";

const services = [
  {
    icon: <Palette size={28} />,
    title: "Web Design",
    description: "Beautiful, modern websites designed to impress your visitors and convert them into clients.",
  },
  {
    icon: <Code size={28} />,
    title: "Web Development",
    description: "Fast, scalable, and clean code. We build websites and web apps using the latest technologies.",
  },
  {
    icon: <PenTool size={28} />,
    title: "Graphic Design",
    description: "Eye-catching visuals, banners, social media graphics, and more to elevate your brand.",
  },
  {
    icon: <FileText size={28} />,
    title: "Content Writing",
    description: "Compelling content that tells your story, boosts SEO, and keeps your audience engaged.",
  },
  {
    icon: <Search size={28} />,
    title: "SEO",
    description: "Rank higher on Google with proven SEO strategies that drive organic traffic to your site.",
  },
  {
    icon: <Sparkles size={28} />,
    title: "Logo & Branding",
    description: "Memorable logos and complete brand identities that make your business stand out.",
  },
];

const collegeProjects = [
  {
    title: "E-Commerce Platform",
    tech: "Next.js · Tailwind · MongoDB",
    description: "A full-stack online store with cart, payments, and admin dashboard.",
  },
  {
    title: "Hospital Management System",
    tech: "React · Node.js · MySQL",
    description: "Patient records, appointments, and billing management system.",
  },
  {
    title: "Social Media App",
    tech: "React Native · Firebase",
    description: "Mobile app with real-time chat, posts, likes, and notifications.",
  },
  {
    title: "Portfolio Website",
    tech: "Next.js · Framer Motion",
    description: "Animated personal portfolio with blog and contact form.",
  },
];

export default function Services() {
  return (
    <>
      {/* Services Section */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-violet-600 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2">Our Services</h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto text-lg">
              Everything your business needs to grow online — under one roof.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group p-8 rounded-2xl border border-slate-100 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-50 transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-violet-50 group-hover:bg-violet-100 text-violet-600 flex items-center justify-center mb-5 transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* College Projects Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-violet-50 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-violet-600 font-semibold text-sm uppercase tracking-widest">Academic Work</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2 flex items-center justify-center gap-3">
              <GraduationCap className="text-violet-600" size={40} />
              College Projects
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto text-lg">
              We also help students build impressive college projects that stand out.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {collegeProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-white border border-slate-100 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-50 transition-all duration-300"
              >
                <span className="text-xs font-semibold text-violet-500 bg-violet-50 px-3 py-1 rounded-full">
                  {project.tech}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-4 mb-2">{project.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{project.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}