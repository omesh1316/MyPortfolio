import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, FileText } from 'lucide-react';
import { Typewriter } from 'react-simple-typewriter';

const education = {
  title: "Diploma in Computer Technology",
  issuer: "State Board of Technical Education",
  date: "2021 - 2024",
  icon: <GraduationCap size={40} className="text-cyber-accent" />
};

const certifications = [
  {
    title: "Data Science Internship Certificate",
    issuer: "Tech Company",
    date: "2023",
    icon: <Award size={32} className="text-cyber-accent" />
  },
  { title: "Semester 6 Marksheet", issuer: "Diploma in Computer Technology", date: "2024", icon: <FileText size={32} className="text-cyber-accent" /> },
  { title: "Semester 5 Marksheet", issuer: "Diploma in Computer Technology", date: "2023", icon: <FileText size={32} className="text-cyber-accent" /> },
  { title: "Semester 4 Marksheet", issuer: "Diploma in Computer Technology", date: "2023", icon: <FileText size={32} className="text-cyber-accent" /> },
  { title: "Semester 3 Marksheet", issuer: "Diploma in Computer Technology", date: "2022", icon: <FileText size={32} className="text-cyber-accent" /> },
  { title: "Semester 2 Marksheet", issuer: "Diploma in Computer Technology", date: "2022", icon: <FileText size={32} className="text-cyber-accent" /> },
  { title: "Semester 1 Marksheet", issuer: "Diploma in Computer Technology", date: "2021", icon: <FileText size={32} className="text-cyber-accent" /> }
];

const Certifications = () => {
  return (
    <div className="pt-20 pb-32">
      <h2 className="text-4xl font-bold mb-16 text-center text-cyber-accent h-[48px]">
        <Typewriter
          words={['Education & Certifications', 'My Qualifications', 'My Achievements']}
          loop={true}
          cursor
          cursorStyle='_'
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1000}
        />
      </h2>

      <div className="max-w-4xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-3xl border-2 border-cyber-accent flex flex-col items-center text-center hover:glow-border transition-shadow cursor-pointer bg-gradient-to-br from-cyber-card to-[#2a1b4d]"
        >
          <div className="w-20 h-20 rounded-full bg-cyber-accent/10 flex items-center justify-center mb-6">
            {education.icon}
          </div>
          <h3 className="text-2xl font-bold mb-2">{education.title}</h3>
          <p className="text-gray-300 mb-2">{education.issuer}</p>
          <p className="text-gray-400 font-mono text-sm">{education.date}</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass p-6 rounded-2xl flex flex-col items-center text-center group hover:border-cyber-accent transition-all cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(167,139,250,0.2)]"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-cyber-accent/20 group-hover:scale-110 transition-all">
              {cert.icon}
            </div>
            <h3 className="text-lg font-bold mb-1 text-white group-hover:text-cyber-accent transition-colors">{cert.title}</h3>
            <p className="text-sm text-gray-400 mb-2">{cert.issuer}</p>
            <p className="text-xs text-gray-500 font-mono">{cert.date}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;
