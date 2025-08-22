// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Users, Building, Star, MessageCircle } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const AnimatedHeadline = () => {
  const line1 = "Selamat Datang di";
  const line2 = "SMPN 1 CILIMUS";

  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.08,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
      <motion.span variants={sentence} initial="hidden" animate="visible">
        {line1.split("").map((char, index) => (
          <motion.span key={char + "-" + index} variants={letter}>
            {char}
          </motion.span>
        ))}
      </motion.span>
      <br />
      <motion.span className="text-accent" variants={sentence} initial="hidden" animate="visible">
        {line2.split("").map((char, index) => (
          <motion.span key={char + "-" + index} variants={letter}>
            {char}
          </motion.span>
        ))}
      </motion.span>
    </h1>
  );
};

export default function Home() {
  const programs = [
    {
      icon: <BookOpen size={32} />,
      title: "Kurikulum Merdeka",
      description: "Mengadopsi kurikulum terbaru untuk pembelajaran yang relevan dan berpusat pada siswa."
    },
    {
      icon: <Users size={32} />,
      title: "Ekstrakurikuler",
      description: "Beragam pilihan kegiatan untuk mengembangkan bakat, minat, dan soft skills siswa."
    },
    {
      icon: <Building size={32} />,
      title: "Fasilitas Modern",
      description: "Lingkungan belajar yang didukung oleh fasilitas lengkap dan teknologi terkini."
    }
  ];

  const testimonials = [
    {
      quote: "SMPN 1 Cilimus memberikan fondasi yang kuat bagi anak saya, tidak hanya akademis tapi juga karakter. Guru-gurunya sangat peduli.",
      name: "Budi Santoso",
      role: "Orang Tua Siswa"
    },
    {
      quote: "Saya senang belajar di sini! Banyak kegiatan seru dan teman-teman yang baik. Saya jadi lebih percaya diri.",
      name: "Citra Lestari",
      role: "Siswa Kelas IX"
    }
  ];

  return (
    <div className="bg-light">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center bg-gradient-to-br from-primary to-secondary">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 px-4">
          <AnimatedHeadline />
          <motion.p 
            className="mt-4 text-lg md:text-xl text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            Membentuk Generasi Cerdas, Kreatif, dan Berakhlak Mulia
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="mt-8"
          >
            <Button as={Link} to="/profil" variant="primary" className="bg-accent text-dark hover:bg-accent/90 focus:ring-accent">
              Jelajahi Sekarang <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Program Unggulan Kami</h2>
            <p className="mt-4 text-lg text-gray-600">Pendidikan holistik untuk masa depan gemilang.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Card {...program} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Apa Kata Mereka?</h2>
            <p className="mt-4 text-lg text-gray-600">Kesan dari komunitas sekolah kami.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-lg shadow-lg"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center mb-4">
                  <div className="flex text-accent">
                    {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="h-5 w-5" />)}
                  </div>
                </div>
                <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-xl mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-dark">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">Siap Bergabung dengan Kami?</h2>
            <p className="max-w-2xl mx-auto mb-8">
              Jadilah bagian dari keluarga besar SMPN 1 Cilimus dan raih prestasi bersama.
            </p>
            <Button as={Link} to="/kontak" variant="secondary" className="bg-accent text-dark hover:bg-accent/90 focus:ring-accent">
              <MessageCircle className="mr-2 h-5 w-5" /> Hubungi Pendaftaran
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}