"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, User, MessageSquare, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: data,
    });

    if (response.ok) {
      setSubmitted(true);
    }
    setLoading(false);
  }

  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-violet-600 font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-6">
            Let's Work <span className="text-violet-600">Together</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed mb-8">
            Have a project in mind? Whether it's a website, design, content, or a college project — we're here to help. Fill out the form and we'll get back to you within 24 hours.
          </p>

          <div className="flex flex-col gap-4">
            {[
              { icon: <Mail size={18} />, text: "saurav258singh.com" },
              { icon: <MessageSquare size={18} />, text: "Response within 24 hours" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-600">
                <div className="w-9 h-9 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-slate-50 rounded-2xl p-8 border border-slate-100"
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle size={56} className="text-violet-600 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
              <p className="text-slate-500">Thanks for reaching out. We'll get back to you within 24 hours.</p>
            </div>
          ) : ( 
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Web3Forms Access Key - REPLACE WITH YOUR KEY */}
              <input type="hidden" name="access_key" value="b73b3dbb-70f3-4a47-a7da-73dd20e8799a" />
              <input type="hidden" name="subject" value="New Contact from Pixel Studio Website" />

              {/* Name */}
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-2">
                  <User size={14} /> Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-100 outline-none transition-all text-slate-800 text-sm bg-white"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-2">
                  <Mail size={14} /> Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-100 outline-none transition-all text-slate-800 text-sm bg-white"
                />
              </div>

              {/* Service */}
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                  Service Needed
                </label>
                <select
                  name="service"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-100 outline-none transition-all text-slate-800 text-sm bg-white"
                >
                  <option value="">Select a service...</option>
                  <option value="Web Design">Web Design</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Graphic Design">Graphic Design</option>
                  <option value="Content Writing">Content Writing</option>
                  <option value="SEO">SEO</option>
                  <option value="Logo & Branding">Logo & Branding</option>
                  <option value="College Project">College Project</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-2">
                  <MessageSquare size={14} /> Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-100 outline-none transition-all text-slate-800 text-sm bg-white resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400 text-white font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
              >
                {loading ? "Sending..." : <>Send Message <Send size={16} /></>}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}