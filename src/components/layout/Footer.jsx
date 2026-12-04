import Link from "next/link";
import { MessageCircle, Mail, MapPin, Phone } from "lucide-react";
// import { Facebook, Instagram, Linkedin } from "lucide-react";
import Logo from "../../../public/assests/Logo.jpeg";
import 'primeicons/primeicons.css';


export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand & Description */}
          {/* <div className="col-span-1 lg:col-span-1"><Link href="/" className="text-5xl font-black text-white tracking-tighter mb-4 inline-block">T</Link>
            <Link href="/" className="text-3xl font-black text-white tracking-tighter mb-4 inline-block">
              ONE<span className="text-brand-cyan"><Link href="/" className="text-5xl font-black text-white tracking-tighter mb-4 inline-block">U</Link>P</span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mt-4">
              Smart Solutions. Better Spaces. Stronger Businesses. Bringing technology, creativity, and practical expertise together under one roof in Hyderabad.
            </p>
          </div> */}
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <img src={Logo.src} alt="ToneUp Solutions Logo" className="w-32 h-auto" />
            </Link>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-brand-cyan transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-brand-cyan transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-brand-cyan transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Our Services</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-300">
              <li><Link href="/services/home-automation" className="hover:text-brand-cyan transition-colors">Home Automation</Link></li>
              <li><Link href="/services/web-development" className="hover:text-brand-cyan transition-colors">Web Development</Link></li>
              <li><Link href="/services/digital-marketing" className="hover:text-brand-cyan transition-colors">Digital Marketing</Link></li>
              <li><Link href="/services/video-editing" className="hover:text-brand-cyan transition-colors">Video Editing</Link></li>
              <li><Link href="/services/interior-works" className="hover:text-brand-cyan transition-colors">Interior Works</Link></li>
              <li><Link href="/services/renovations" className="hover:text-brand-cyan transition-colors">Renovation/Remodelling Works</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <a href="https://www.google.com/maps/place/ToneUp+Solutions/@17.408404,78.399009,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb97039e7b6559:0xe662d44d2a80e623!8m2!3d17.408404!4d78.401013!16s%2Fg%2F11_05d50nb?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">
                  <MapPin size={18} className="text-brand-cyan shrink-0 mt-0.5" />
                  <span>Hyderabad, Telangana, India</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-cyan shrink-0" />
                <a href="mailto:info@toneupsolutions.in" className="hover:text-brand-cyan transition-colors">info@toneupsolutions.in</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={18} className="text-brand-cyan shrink-0" />
                <a href="https://wa.me/918978147676?text=Hello%20ToneUp%20Solutions%2C%20I%20would%20like%20to%20discuss%20my%20requirements." target="_blank" rel="noopener noreferrer" className="hover:text-brand-cyan transition-colors">Chat on WhatsApp</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={18} className="text-brand-cyan shrink-0" />
                <a href="https://wa.me/918978147066?text=Hello%20ToneUp%20Solutions%2C%20I%20would%20like%20to%20discuss%20my%20requirements." target="_blank" rel="noopener noreferrer" className="hover:text-brand-cyan transition-colors">Chat on WhatsApp</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-cyan shrink-0" />
                <a href="tel:+918978147676" className="hover:text-brand-cyan transition-colors">+91 8978147676</a><br />

              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-cyan shrink-0" />
                <a href="tel:+918978147066" className="hover:text-brand-cyan transition-colors">+91 8978147066</a>
              </li>
            </ul>
          </div>
        </div>
        {/* Social Media Links */}
        <div className="mt-8 mb-8 flex flex-col items-center gap-4">
          <h4 className="text-lg font-semibold text-white">Follow Us</h4>

          <div className="flex items-center gap-6">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/profile.php?id=61596603033940#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow ToneUp Solutions on Facebook"
              className="text-gray-400 hover:text-brand-cyan transition-colors text-xl"
            >
              <i className="pi pi-facebook"></i>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/toneupsolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow ToneUp Solutions on Instagram"
              className="text-gray-400 hover:text-brand-cyan transition-colors text-xl"
            >
              <i className="pi pi-instagram"></i>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@toneupsolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Subscribe to ToneUp Solutions on YouTube"
              className="text-gray-400 hover:text-brand-cyan transition-colors text-xl"
            >
              <i className="pi pi-youtube"></i>
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} ToneUp Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}