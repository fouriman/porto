import { motion } from 'framer-motion';

const technologies = [
  { name: 'MS Word', icon: '📝', color: '#2B579A' },
  { name: 'MS Excel', icon: '📊', color: '#217346' },
  { name: 'MS PowerPoint', icon: '📽️', color: '#D24726' },
  { name: 'Google Docs', icon: '📄', color: '#4285F4' },
  { name: 'Spreadsheet', icon: '📈', color: '#0F9D58' },
  { name: 'Google Meet', icon: '📹', color: '#00897B' },
  { name: 'Figma', icon: '🎯', color: '#F24E1E' },
  { name: 'Canva', icon: '🎨', color: '#00C4CC' },
  { name: 'Java', icon: '☕', color: '#ED8B00' },
  { name: 'Leadership', icon: '👑', color: '#FFD700' },
  { name: 'Teamwork', icon: '🤝', color: '#4CAF50' },
  { name: 'Problem Solving', icon: '💡', color: '#FF9800' },
  { name: 'Event Organizing', icon: '📅', color: '#9C27B0' },
  { name: 'Public Relations', icon: '🎤', color: '#E91E63' },
  { name: 'Instagram', icon: '📷', color: '#E4405F' },
  { name: 'TikTok', icon: '🎵', color: '#000000' },
];

const TechIcon = ({ tech }) => (
  <div className="flex items-center gap-3 px-6 py-3 glass rounded-xl whitespace-nowrap group cursor-default mx-4">
    <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
      {tech.icon}
    </span>
    <span 
      className="font-medium text-gray-300 group-hover:text-white transition-colors duration-300"
      style={{ textShadow: `0 0 20px ${tech.color}40` }}
    >
      {tech.name}
    </span>
  </div>
);

const MarqueeRow = ({ items, reverse = false, speed = 25 }) => (
  <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
    <motion.div
      initial={{ x: reverse ? '-50%' : '0%' }}
      animate={{ x: reverse ? '0%' : '-50%' }}
      transition={{
        duration: speed,
        repeat: Infinity,
        ease: 'linear',
      }}
      className="flex shrink-0"
    >
      {[...items, ...items].map((tech, index) => (
        <TechIcon key={`${tech.name}-${index}`} tech={tech} />
      ))}
    </motion.div>
    <motion.div
      initial={{ x: reverse ? '-50%' : '0%' }}
      animate={{ x: reverse ? '0%' : '-50%' }}
      transition={{
        duration: speed,
        repeat: Infinity,
        ease: 'linear',
      }}
      className="flex shrink-0"
    >
      {[...items, ...items].map((tech, index) => (
        <TechIcon key={`${tech.name}-duplicate-${index}`} tech={tech} />
      ))}
    </motion.div>
  </div>
);

export default function TechStack() {
  const firstRow = technologies.slice(0, 8);
  const secondRow = technologies.slice(8);

  return (
    <section id="techstack" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-neon-purple/10 rounded-full blur-[120px] -z-10" />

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
            className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-neon-cyan mb-4"
          >
            Skills & Technologies
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Marquee Container */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-6"
        >
          <MarqueeRow items={firstRow} speed={30} />
          <MarqueeRow items={secondRow} reverse speed={35} />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {[
            { number: '4+', label: 'Project' },
            { number: '2+', label: 'Awards Won' },
            { number: '3+', label: 'Organizations' },
            { number: '16+', label: 'Skills' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 glass rounded-2xl"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm sm:text-base">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
