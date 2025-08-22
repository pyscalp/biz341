import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../components/Button';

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

const Input = ({ label, name, type, register, errors, placeholder }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      id={name}
      type={type}
      placeholder={placeholder}
      {...register(name)}
      className={`w-full px-4 py-2 border rounded-md focus:ring-primary focus:border-primary transition ${errors[name] ? 'border-red-500' : 'border-gray-300'}`}
    />
    {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>}
  </div>
);

export default function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    // In a real app, you would handle form submission here (e.g., send to an API)
    // For this demo, we'll just log the data.
    if (typeof window !== 'undefined') {
      alert("Pesan Terkirim! (Lihat console untuk data)");
    }
    console.log(data);
  };

  return (
    <div className="bg-light">
      <PageHeader title="Hubungi Kami" subtitle="Kami siap mendengar dari Anda." />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div 
            className="bg-white p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-dark mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input label="Nama Lengkap" name="fullName" type="text" placeholder="John Doe"
                register={register("fullName", { required: "Nama lengkap wajib diisi" })}
                errors={errors}
              />
              <Input label="Alamat Email" name="email" type="email" placeholder="anda@email.com"
                register={register("email", { required: "Email wajib diisi", pattern: { value: /^\S+@\S+$/i, message: "Format email tidak valid" } })}
                errors={errors}
              />
              <Input label="Subjek" name="subject" type="text" placeholder="Pertanyaan tentang pendaftaran"
                register={register("subject", { required: "Subjek wajib diisi" })}
                errors={errors}
              />
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Pesan Anda</label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Tulis pesan Anda di sini..."
                  {...register("message", { required: "Pesan tidak boleh kosong" })}
                  className={`w-full px-4 py-2 border rounded-md focus:ring-primary focus:border-primary transition ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
              </div>
              <Button type="submit" variant="primary" className="w-full">
                Kirim Pesan <Send className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-dark mb-6">Informasi Kontak</h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-dark">Alamat</h4>
                    <p>Jl. Raya Cilimus No. 123, Kuningan, Jawa Barat, 45556</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-dark">Telepon</h4>
                    <a href="tel:+62232123456" className="hover:text-primary">(0232) 123-456</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-dark">Email</h4>
                    <a href="mailto:info@smpn1cilimus.sch.id" className="hover:text-primary">info@smpn1cilimus.sch.id</a>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-gray-300 h-64 rounded-lg shadow-lg flex items-center justify-center text-gray-500">
              <p>Peta Lokasi (Placeholder)</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}