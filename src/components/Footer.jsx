import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, BookOpen } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { name: 'Facebook', url: '#', icon: 'f' }, // Placeholder icons
    { name: 'Instagram', url: '#', icon: 'i' },
    { name: 'YouTube', url: '#', icon: 'y' },
  ];

  const quickLinks = [
    { name: 'Profil Sekolah', path: '/profil' },
    { name: 'Program & Kurikulum', path: '/program' },
    { name: 'Galeri Kegiatan', path: '/galeri' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <footer className="bg-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold">SMPN 1 CILIMUS</span>
            </Link>
            <p className="text-gray-300">
              Membentuk generasi cerdas, kreatif, dan berakhlak mulia melalui pendidikan berkualitas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-300 hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hubungi Kami</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                <span>Jl. Raya Cilimus No. 123, Kuningan, Jawa Barat, 45556</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <a href="tel:+62123456789" className="hover:text-accent transition-colors">(0232) 123-456</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <a href="mailto:info@smpn1cilimus.sch.id" className="hover:text-accent transition-colors">info@smpn1cilimus.sch.id</a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Ikuti Kami</h3>
            <div className="flex space-x-4">
              {socialLinks.map(social => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer"
                   className="w-10 h-10 bg-gray-700 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                  <span className="font-bold text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} SMPN 1 Cilimus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}