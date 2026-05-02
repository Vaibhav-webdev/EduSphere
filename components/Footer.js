import Link from "next/link";
import { GraduationCap, Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  quickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Admissions", href: "/pricing" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "/contact" },
  ],
  programs: [
    { label: "Playgroup", href: "/programs#playgroup" },
    { label: "Pre-Kindergarten", href: "/programs#pre-k" },
    { label: "Kindergarten", href: "/programs#kindergarten" },
    { label: "Primary School", href: "/programs#primary" },
    { label: "After School Care", href: "/programs#aftercare" },
  ],
  resources: [
    { label: "Parent Guide", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "School Events", href: "#" },
    { label: "Gallery", href: "#" },
    { label: "Careers", href: "#" },
  ],
};

export const FacebookIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.4V12h2.4V9.8c0-2.4 1.4-3.8 3.6-3.8 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4V12h2.6l-.4 2.9h-2.2v7A10 10 0 0 0 22 12" />
  </svg>
);

export const InstagramIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 5.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm5.5-.9a1.1 1.1 0 1 1-1.1 1.1 1.1 1.1 0 0 1 1.1-1.1zM12 9a3 3 0 1 0 3 3 3 3 0 0 0-3-3z"/>
  </svg>
);

export const YoutubeIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26.5 26.5 0 0 0 2 12a26.5 26.5 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26.5 26.5 0 0 0 22 12a26.5 26.5 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z"/>
  </svg>
);

export const LinkedinIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.9 6.5A1.9 1.9 0 1 1 5 4.6a1.9 1.9 0 0 1 1.9 1.9zM4.5 8.5h3v11h-3zm7 0h2.9v1.5h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.6v6.5h-3v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3v6h-3z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      {/* Main Footer */}
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-brand-purple flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-baloo font-bold text-xl">
                Edu<span className="text-brand-yellow">Sphere</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Empowering young minds to become confident, creative, and
              compassionate individuals. Building India&apos;s future, one child
              at a time.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { Icon: FacebookIcon, href: "#" },
                { Icon: LinkedinIcon, href: "#" },
                { Icon: InstagramIcon, href: "#" },
                { Icon: YoutubeIcon, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-purple transition-colors duration-300"
                  aria-label="Social media link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-baloo font-bold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-baloo font-bold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Programs
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.programs.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-baloo font-bold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-yellow mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  123 Education Street, Learning City, 560001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-yellow flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-yellow flex-shrink-0" />
                <a
                  href="mailto:info@edusphere.com"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  info@edusphere.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-main py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © 2025 EduSphere. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              Terms of Use
            </Link>
            <Link
              href="#"
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
          <p className="text-xs text-gray-500">
            Made with ❤️ for Education
          </p>
        </div>
      </div>
    </footer>
  );
}