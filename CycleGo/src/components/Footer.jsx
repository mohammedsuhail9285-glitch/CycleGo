import { Bike, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#050816] pt-40 pb-20 border-t border-white/10 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-[#E30613]/5 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#F97316]/5 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-4 pr-4">
            <Link to="/" className="flex items-center gap-3 group inline-flex mb-6">
              <div className="bg-primary-600 text-white p-2.5 rounded-xl shadow-lg shadow-primary-600/20">
                <Bike className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tighter text-white font-[Outfit]">
                  CYCLE<span className="text-primary-500">GO</span>
                </h2>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Experience the pinnacle of cycling with our premium bicycles, genuine accessories, and expert repair services.
            </p>
            <div className="flex items-center gap-4">
              <SocialLink svg={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>} />
              <SocialLink svg={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>} />
              <SocialLink svg={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>} />
              <SocialLink svg={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>} />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold mb-6 font-[Outfit]">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <FooterLink href="#" text="Home" />
              <FooterLink href="/products" text="Bicycles" />
              <FooterLink href="/products?category=Accessories" text="Accessories" />
              <FooterLink href="/service" text="Repair & Service" />
              <FooterLink href="/deals" text="Today's Deals" />
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold mb-6 font-[Outfit]">Support</h3>
            <ul className="space-y-4 text-sm">
              <FooterLink href="#" text="Contact Us" />
              <FooterLink href="#" text="FAQs" />
              <FooterLink href="#" text="Warranty Policy" />
              <FooterLink href="#" text="Shipping Info" />
              <FooterLink href="#" text="Terms & Conditions" />
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-white font-bold mb-6 font-[Outfit]">Stay Updated</h3>
            <p className="text-slate-400 text-sm mb-6">
              Subscribe to our newsletter for the latest product drops, exclusive offers, and cycling tips.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-primary-500 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700 transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} CycleGo. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ svg }) {
  return (
    <a
      href="#"
      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all duration-300 hover:scale-110"
      aria-label="Social Media"
    >
      {svg}
    </a>
  );
}

function FooterLink({ href, text }) {
  return (
    <li>
      <Link
        to={href}
        className="text-slate-400 hover:text-primary-500 transition-colors flex items-center gap-2 group"
      >
        <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-primary-500 transition-colors" />
        {text}
      </Link>
    </li>
  );
}