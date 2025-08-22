// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Building, Users, Globe, Heart, User } from 'lucide-react';

const PageHeader = ({ title, subtitle }) => (
  <div className="bg-gradient-to-r from-primary to-secondary text-white py-20">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.h1 
        className="text-4xl md:text-5xl font-bold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h1>
      <motion.p 
        className="mt-4 text-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {subtitle}
      </motion.p>
    </div>
  </div>
);

const Section = ({ children, className = '' }) => (
  <motion.section 
    className={`py-16 ${className}`}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6 }}
  >
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  </motion.section>
);

export default function About() {
  const team = [
    { name: "Dr. H. Sutrisno, M.Pd.", role: "Kepala Sekolah", image: "/images/placeholder-user.svg" },
    { name: "Ahmad Dahlan, S.Pd.", role: "Wakil Kepala Sekolah Kurikulum", image: "/images/placeholder-user.svg" },
    { name: "Siti Aminah, S.Ag.", role: "Wakil Kepala Sekolah Kesiswaan", image: "/images/placeholder-user.svg" },
  ];

  const values = [
    { icon: <Heart className="w-8 h-8 text-primary" />, title: "Berakhlak Mulia", description: "Menanamkan nilai-nilai luhur dan budi pekerti dalam setiap aspek." },
    { icon: <Globe className="w-8 h-8 text-primary" />, title: "Berwawasan Global", description: "Mempersiapkan siswa untuk bersaing di tingkat global dengan tetap berakar pada budaya lokal." },
    { icon: <Users className="w-8 h-8 text-primary" />, title: "Kolaboratif", description: "Mendorong kerjasama dan semangat gotong royong di antara seluruh warga sekolah." },
  ];

  return (
    <div className="bg-light">
      <PageHeader title="Profil Sekolah" subtitle="Mengenal Lebih Dekat SMPN 1 Cilimus" />

      {/* Sejarah Sekolah */}
      <Section className="bg-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-dark mb-4">Sejarah Singkat</h2>
            <p className="text-gray-600 mb-4">
              Didirikan pada tahun 1980, SMPN 1 Cilimus telah menjadi pilar pendidikan di Kabupaten Kuningan. Berawal dari bangunan sederhana, kami terus berkembang dan berinovasi untuk memberikan pendidikan terbaik bagi putra-putri bangsa.
            </p>
            <p className="text-gray-600">
              Dengan komitmen yang tak pernah padam, kami telah melahirkan ribuan alumni yang berprestasi dan berkontribusi di berbagai bidang. Kami bangga menjadi bagian dari perjalanan sukses mereka.
            </p>
          </div>
          <div className="flex justify-center">
            <img src="/images/placeholder-building.svg" alt="Gedung Sekolah SMPN 1 Cilimus" loading="lazy" className="rounded-lg shadow-xl w-full max-w-md" />
          </div>
        </div>
      </Section>

      {/* Visi & Misi */}
      <Section>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-dark mb-4">Visi</h3>
            <p className="text-gray-600">"Terwujudnya lulusan yang cerdas, kreatif, mandiri, berakhlak mulia, dan berwawasan lingkungan."</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-dark mb-4">Misi</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Melaksanakan pembelajaran yang aktif, inovatif, dan menyenangkan.</li>
              <li>Mengembangkan potensi siswa di bidang akademik dan non-akademik.</li>
              <li>Membina akhlak mulia melalui kegiatan keagamaan dan pembiasaan.</li>
              <li>Menciptakan lingkungan sekolah yang bersih, sehat, dan asri.</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Nilai-nilai Kami */}
      <Section className="bg-white">
        <h2 className="text-3xl font-bold text-dark text-center mb-12">Nilai-Nilai Kami</h2>
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center p-6">
              <div className="flex justify-center mb-4">{value.icon}</div>
              <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Tim Kepemimpinan */}
      <Section>
        <h2 className="text-3xl font-bold text-dark text-center mb-12">Tim Kepemimpinan</h2>
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg text-center">
              <img src={member.image} alt={member.name} loading="lazy" className="w-32 h-32 rounded-full mx-auto mb-4 bg-gray-200" />
              <h4 className="text-lg font-bold text-dark">{member.name}</h4>
              <p className="text-primary">{member.role}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}