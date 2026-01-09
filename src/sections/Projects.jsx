import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ecomerceImg from '../assets/images/ecomerce.png';
import propertyImg from '../assets/images/SISTEM PROPERTY.png';
import waterQualityImg from '../assets/images/QUALITY WATER.jpg';

const projects = [
  {
    id: 1,
    title: 'E-Commerce System',
    description: 'Sistem e-commerce lengkap dengan manajemen produk, keranjang belanja, pembayaran, dan dashboard admin.',
    image: ecomerceImg,
    tags: ['React', 'Node.js', 'MongoDB', 'Payment Integration'],
    category: 'project',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Sistem Manajemen Property',
    description: 'Sistem manajemen properti untuk mengelola daftar properti, pelanggan, transaksi, dan laporan.',
    image: propertyImg,
    tags: ['PHP', 'MySQL', 'Laravel', 'Property Management'],
    category: 'project',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 3,
    title: 'Sistem Deteksi Kualitas Air',
    description: 'Sistem IoT untuk mendeteksi dan memonitor kualitas air secara real-time dengan analisis data.',
    image: waterQualityImg,
    tags: ['IoT', 'Sensor', 'Data Analysis', 'Real-time Monitoring'],
    category: 'project',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 4,
    title: 'Magang Bank Indonesia',
    description: 'Menghitung nilai inflasi Indeks Harga Konsumen, mengumpulkan data dari website resmi pemerintah, dan memperbarui data sesuai kebutuhan satuan kerja.',
    image: '🏦',
    tags: ['Data Analysis', 'Excel', 'Research'],
    category: 'experience',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 5,
    title: 'Juara Essay FORKESTRA BI 2023',
    description: 'Juara Essay Terbaik Kategori Mahasiswa Forum Ekonomi Sulawesi Tenggara Bank Indonesia Tahun 2023.',
    image: '🏆',
    tags: ['Writing', 'Economics', 'Research'],
    category: 'achievement',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    id: 6,
    title: 'Juara 2 LKTIN Nasional 2023',
    description: 'Juara 2 Lomba Karya Tulis Ilmiah Tingkat Nasional (LKTIN) Fakultas Teknik Universitas Halu Oleo.',
    image: '🥈',
    tags: ['Scientific Writing', 'Research', 'Innovation'],
    category: 'achievement',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 7,
    title: 'UI/UX Competition 2022',
    description: 'Peserta UI/UX Competition "Design Web E-Learning" Universitas Mandala Waluya Tahun 2022.',
    image: '🎨',
    tags: ['UI/UX', 'Figma', 'Design'],
    category: 'achievement',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 8,
    title: 'Siaga Peduli - Ketua Koordinator',
    description: 'Ketua Koordinator Wilayah Kendari Divisi Siaga Disaster Emergency di organisasi Siaga Peduli.',
    image: '🚨',
    tags: ['Leadership', 'Volunteer', 'Emergency Response'],
    category: 'organization',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 9,
    title: 'HMTI - Divisi Keagamaan',
    description: 'Anggota Divisi Keagamaan Himpunan Mahasiswa Teknik Informatika, melaksanakan program pengembangan keagamaan.',
    image: '🕌',
    tags: ['Organization', 'Event Planning', 'Teamwork'],
    category: 'organization',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-green-500 to-teal-500',
  },
  {
    id: 10,
    title: 'Oracle Academy - Java Foundations',
    description: 'Peserta Oracle Academy "Award of Course Completion" Java Foundations Tahun 2023.',
    image: '☕',
    tags: ['Java', 'Programming', 'Certification'],
    category: 'achievement',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-amber-500 to-red-500',
  },
  {
    id: 11,
    title: 'Inspire To Torokeku',
    description: 'Berpartisipasi menjadi relawan di Desa Torokeku, Kab. Konawe Selatan, Sulawesi Tenggara.',
    image: '🤝',
    tags: ['Volunteer', 'Community Service', 'Social'],
    category: 'organization',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-indigo-500 to-purple-500',
  },
];

const categories = [
  { id: 'all', label: 'All' },
  { id: 'project', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievement', label: 'Achievements' },
  { id: 'organization', label: 'Organizations' },
];

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="relative h-full glass-dark rounded-2xl overflow-hidden card-hover">
        {/* Glow Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className={`absolute -inset-0.5 bg-gradient-to-r ${project.color} rounded-2xl blur-xl opacity-50`}
        />

        {/* Card Content */}
        <div className="relative h-full bg-dark-800 rounded-2xl overflow-hidden border border-white/5">
          {/* Project Preview */}
          <div className={`relative h-48 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}>
            {typeof project.image === 'string' && project.image.length <= 2 ? (
              <motion.span
                animate={{ 
                  scale: isHovered ? 1.2 : 1,
                  rotate: isHovered ? 10 : 0 
                }}
                transition={{ duration: 0.4 }}
                className="text-7xl filter drop-shadow-2xl"
              >
                {project.image}
              </motion.span>
            ) : (
              <motion.img
                animate={{ 
                  scale: isHovered ? 1.05 : 1,
                  rotate: isHovered ? 2 : 0 
                }}
                transition={{ duration: 0.4 }}
                src={project.image}
                alt={project.title}
                className={`w-full h-full object-cover filter drop-shadow-2xl ${project.title === 'Sistem Deteksi Kualitas Air' ? 'object-position-top' : ''}`}
                style={project.title === 'Sistem Deteksi Kualitas Air' ? { objectPosition: 'center 5%' } : {}}
              />
            )}

            {/* Overlay on Hover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              className="absolute inset-0 bg-dark-900/80 backdrop-blur-sm flex items-center justify-center gap-4"
            >
              <motion.a
                href={project.liveUrl}
                initial={{ scale: 0 }}
                animate={{ scale: isHovered ? 1 : 0 }}
                transition={{ delay: 0.1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 bg-white text-dark-900 rounded-full flex items-center justify-center font-bold"
                aria-label="View Live"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </motion.a>
              <motion.a
                href={project.githubUrl}
                initial={{ scale: 0 }}
                animate={{ scale: isHovered ? 1 : 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 bg-white/10 backdrop-blur text-white rounded-full flex items-center justify-center"
                aria-label="View Code"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </motion.a>
            </motion.div>
          </div>

          {/* Project Info */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-purple transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium bg-white/5 text-gray-300 rounded-full border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'all' || project.category === activeCategory
  );

  return (
    <section id="projects" className="py-24 relative">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-neon-blue/10 rounded-full blur-[150px] -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-neon-pink mb-4"
          >
            Portfolio & Achievements
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Pengalaman kerja, penghargaan, dan kontribusi organisasi yang telah membentuk perjalanan saya
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-neon-purple to-neon-blue text-white shadow-lg shadow-neon-purple/30'
                  : 'glass text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://www.linkedin.com/in/sulaiman-a527272a4/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full font-semibold text-white hover:bg-white/10 transition-colors duration-300"
          >
            <span>View Full Profile on LinkedIn</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}