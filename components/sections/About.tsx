"use client";

import { motion } from "framer-motion";
import { Users, Target, Heart, Award } from "lucide-react";

const values = [
  { icon: <Target size={24} />, title: "Goal Oriented", description: "We focus on results that actually matter for your business." },
  { icon: <Heart size={24} />, title: "Passion Driven", description: "We love what we do and it shows in every project we deliver." },
  { icon: <Users size={24} />, title: "Client First", description: "Your success is our success. We treat every project like our own." },
  { icon: <Award size={24} />, title: "Quality Work", description: "No shortcuts. We deliver polished, professional work every time." },
];

export default function About() {
  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">

        {/* Top */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-violet-600 font-semibold text-sm uppercase tracking-widest">Who We Are</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-6">
              About <span className="text-violet-600">Pixel Studio</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-4">
              Pixel Studio is a freelance creative studio helping businesses and students bring their ideas to life through design, development, and content.
            </p>
            <p className="text-slate-500 text-lg leading-relaxed">
              We believe great digital work should be accessible to everyone — from startups to students. That's why we offer flexible pricing and personalized service for every project.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { number: "50+", label: "Projects Delivered" },
              { number: "30+", label: "Happy Clients" },
              { number: "3+", label: "Years Experience" },
              { number: "5★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100">
                <p className="text-4xl font-extrabold text-violet-600">{stat.number}</p>
                <p className="text-sm text-slate-500 mt-2 font-medium">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-extrabold text-slate-900">Our Values</h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 rounded-2xl border border-slate-100 hover:border-violet-200 hover:shadow-lg transition-all duration-300 text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mx-auto mb-4">
                {value.icon}
              </div>
              <h4 className="font-bold text-slate-900 mb-2">{value.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}