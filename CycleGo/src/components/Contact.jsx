import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Showroom",
      desc: "123 Maharaja Cycle Mart, Cycling District, Chennai, TN 600001",
    },
    {
      icon: Phone,
      title: "Phone Support",
      desc: "+91 98765 43210\nMon - Sat: 9:00 AM - 8:00 PM",
    },
    {
      icon: Mail,
      title: "Email Us",
      desc: "support@heropro.com\nsales@heropro.com",
    },
    {
      icon: Clock,
      title: "Working Hours",
      desc: "Monday - Saturday: 9:00 AM - 8:00 PM\nSunday: 10:00 AM - 5:00 PM",
    },
  ];

  return (
    <section id="contact" className="py-40 relative bg-[#050816]">
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#F97316]/5 rounded-full blur-[150px] -translate-x-1/2" />

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Get in Touch</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 font-[Outfit]">
            Contact Maharaja Cycle Mart
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Have a question about a product or want to book a service? We're here to help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#E30613]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1 font-[Outfit]">{info.title}</h4>
                      <p className="text-sm text-slate-400 whitespace-pre-line leading-relaxed">{info.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-48 rounded-2xl overflow-hidden glass-card relative group">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                alt="Map location"
                className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816] to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#E30613] transition-colors"
                >
                  <MapPin className="w-4 h-4" /> Get Directions
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-3 glass-card p-8 md:p-10"
          >
            <h3 className="text-2xl font-bold text-white mb-6 font-[Outfit]">Send us a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E30613] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E30613] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E30613] transition-colors appearance-none">
                  <option className="bg-[#0B1022]">Product Inquiry</option>
                  <option className="bg-[#0B1022]">Book a Service</option>
                  <option className="bg-[#0B1022]">Feedback</option>
                  <option className="bg-[#0B1022]">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Message</label>
                <textarea
                  rows="4"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E30613] transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button type="submit" className="flex-1 btn-primary flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send Message
                </button>
                <button type="button" className="flex-1 bg-white text-[#050816] font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#E30613] hover:text-white transition-colors py-3">
                  Book Appointment
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
