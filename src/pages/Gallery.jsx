import React from 'react';
import { motion } from 'framer-motion';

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

const galleryImages = [
  { src: '/images/gallery-1.svg', alt: 'Kegiatan Belajar Mengajar di Kelas', category: 'Kegiatan' },
  { src: '/images/gallery-2.svg', alt: 'Upacara Bendera Hari Senin', category: 'Acara' },
  { src: '/images/gallery-3.svg', alt: 'Gedung Sekolah Tampak Depan', category: 'Fasilitas' },
  { src: '/images/gallery-4.svg', alt: 'Siswa di Laboratorium Komputer', category: 'Fasilitas' },
  { src: '/images/gallery-5.svg', alt: 'Tim Basket Sekolah', category: 'Ekstrakurikuler' },
  { src: '/images/gallery-6.svg', alt: 'Pentas Seni Tahunan', category: 'Acara' },
  { src: '/images/gallery-7.svg', alt: 'Siswa membaca buku di perpustakaan', category: 'Fasilitas' },
  { src: '/images/gallery-8.svg', alt: 'Kegiatan Pramuka di alam terbuka', category: 'Ekstrakurikuler' },
];

export default function Gallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20,
      },
    },
  };

  return (
    <div className="bg-light">
      <PageHeader title="Galeri Sekolah" subtitle="Momen-Momen Berharga di SMPN 1 Cilimus" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg"
              variants={itemVariants}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <div className="text-white">
                  <p className="font-bold">{image.alt}</p>
                  <span className="text-sm bg-primary px-2 py-1 rounded-full">{image.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}