import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Cpu, Building, List } from 'lucide-react';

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

const Section = ({ title, icon, children }) => (
  <motion.section 
    className="py-16"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6 }}
  >
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="text-primary">{icon}</div>
        <h2 className="text-3xl font-bold text-dark">{title}</h2>
      </div>
      {children}
    </div>
  </motion.section>
);

const FeatureCard = ({ title, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
    <h4 className="font-bold text-lg text-primary mb-2">{title}</h4>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default function Services() {
  const extracurriculars = [
    { title: "Pramuka", description: "Membentuk karakter mandiri, disiplin, dan cinta alam." },
    { title: "PMR (Palang Merah Remaja)", description: "Mengajarkan kepedulian sosial dan keterampilan pertolongan pertama." },
    { title: "Klub Olahraga", description: "Mencakup sepak bola, basket, dan bulu tangkis untuk kesehatan dan prestasi." },
    { title: "Kesenian", description: "Mengasah bakat di bidang seni musik, tari tradisional, dan teater." },
    { title: "KIR (Kelompok Ilmiah Remaja)", description: "Mendorong siswa untuk berpikir kritis dan melakukan penelitian sederhana." },
    { title: "Klub Bahasa Inggris", description: "Meningkatkan kemampuan berkomunikasi dalam bahasa Inggris." },
  ];

  const facilities = [
    { title: "Ruang Kelas Nyaman", description: "Dilengkapi proyektor dan sirkulasi udara yang baik." },
    { title: "Perpustakaan", description: "Koleksi buku lengkap, dari fiksi hingga referensi ilmiah." },
    { title: "Laboratorium Komputer", description: "Akses internet cepat dan perangkat lunak pembelajaran terkini." },
    { title: "Laboratorium IPA", description: "Peralatan lengkap untuk praktikum Fisika, Kimia, dan Biologi." },
    { title: "Lapangan Olahraga", description: "Area multifungsi untuk berbagai cabang olahraga." },
    { title: "Kantin Sehat", description: "Menyediakan makanan bergizi dengan pengawasan kebersihan." },
  ];

  return (
    <div className="bg-light">
      <PageHeader title="Program & Fasilitas" subtitle="Menyediakan Lingkungan Belajar Terbaik" />

      {/* Kurikulum */}
      <div className="bg-white">
        <Section title="Struktur Kurikulum" icon={<BookOpen size={40} />}>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-gray-600">
                SMPN 1 Cilimus menerapkan Kurikulum Merdeka yang memberikan fleksibilitas bagi guru untuk menciptakan pembelajaran berkualitas yang sesuai dengan kebutuhan dan minat belajar siswa.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Pembelajaran intrakurikuler yang beragam.</li>
                <li>Projek Penguatan Profil Pelajar Pancasila (P5).</li>
                <li>Struktur kurikulum yang fleksibel dan relevan.</li>
                <li>Fokus pada pengembangan karakter dan kompetensi.</li>
              </ul>
            </div>
            <div className="flex justify-center">
              <img src="/images/placeholder-chart.svg" alt="Struktur Kurikulum" loading="lazy" className="w-full max-w-sm" />
            </div>
          </div>
        </Section>
      </div>

      {/* Ekstrakurikuler */}
      <Section title="Kegiatan Ekstrakurikuler" icon={<Users size={40} />}>
        <p className="text-gray-600 mb-8 max-w-3xl">
          Kami percaya pengembangan diri tidak hanya terjadi di dalam kelas. Berbagai kegiatan ekstrakurikuler tersedia untuk menyalurkan bakat dan minat siswa.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {extracurriculars.map((item, index) => (
            <FeatureCard key={index} title={item.title} description={item.description} />
          ))}
        </div>
      </Section>

      {/* Fasilitas */}
      <div className="bg-white">
        <Section title="Fasilitas Sekolah" icon={<Building size={40} />}>
          <p className="text-gray-600 mb-8 max-w-3xl">
            Untuk mendukung proses belajar mengajar yang optimal, kami menyediakan fasilitas yang lengkap dan terawat dengan baik.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((item, index) => (
              <FeatureCard key={index} title={item.title} description={item.description} />
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}