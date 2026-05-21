import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Network, 
  Router, 
  Code2, 
  Palette, 
  FileJson, 
  Globe, 
  Terminal, 
  Lightbulb, 
  Rocket, 
  CheckCircle2, 
  ArrowRight, 
  Download, 
  Phone, 
  Mail, 
  Linkedin,
  Server,
  Cloud,
  ShieldCheck,
  Wrench,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { PORTFOLIO_DATA } from './constants';

const IconMap: any = {
  Lightbulb,
  Rocket,
  Network,
  Router,
  Code2,
  Palette,
  FileJson,
  Globe,
  Terminal,
  CheckCircle2
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string; subtitle: string; light?: boolean }) => (
  <div className="mb-12">
    <h2 className={`font-display text-4xl md:text-5xl font-bold mb-4 ${light ? 'text-brand-text' : 'text-brand-text'}`}>
      {title} <span className="text-brand-secondary">{subtitle}</span>
    </h2>
  </div>
);

export default function App() {
  const [activeNav, setActiveNav] = useState('Beranda');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // States for Gallery Slider & Contact Form
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? PORTFOLIO_DATA.gallery.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev === PORTFOLIO_DATA.gallery.length - 1 ? 0 : prev + 1));
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);

    const subject = encodeURIComponent(`Pertanyaan Portofolio dari ${formData.name}`);
    const body = encodeURIComponent(
      `Halo Syahdat,\n\nSaya telah mengunjungi portofolio Anda dan tertarik untuk berkolaborasi.\n\nDetail Pengirim:\n- Nama: ${formData.name}\n- Email: ${formData.email}\n\nPesan:\n${formData.message}\n\nSalam hangat,\n${formData.name}`
    );
    const mailtoUrl = `mailto:syahdatpancautama@gmail.com?subject=${subject}&body=${body}`;

    // Open user's email client
    window.location.href = mailtoUrl;

    setTimeout(() => {
      setIsSending(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1200);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Beranda', 'Tentang', 'Sertifikasi', 'Proyek', 'Pengalaman'];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-bg/80 backdrop-blur-md border-b border-brand-outline/20 py-4' : 'bg-transparent py-6'}`}>
        <div className="container-custom flex items-center justify-between">
          <div className="font-display font-bold text-xl tracking-tight text-brand-text">
            {PORTFOLIO_DATA.shortName}
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`}
                onClick={() => setActiveNav(link)}
                className={`text-sm font-medium transition-colors hover:text-brand-secondary ${activeNav === link ? 'text-brand-secondary font-semibold' : 'text-brand-text-dim'}`}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <button className="bg-brand-surface border border-brand-outline/30 px-6 py-2 rounded text-sm font-medium hover:bg-brand-surface-light hover:border-brand-secondary/50 transition-all">
              Hubungi Saya
            </button>
          </div>

          <button className="md:hidden text-brand-text" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-brand-surface border-b border-brand-outline/20 p-6 md:hidden flex flex-col gap-4"
            >
              {navLinks.map((link) => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase()}`}
                  onClick={() => {
                    setActiveNav(link);
                    setMobileMenuOpen(false);
                  }}
                  className="text-lg font-medium text-brand-text"
                >
                  {link}
                </a>
              ))}
              <button className="w-full bg-brand-secondary text-brand-bg py-3 rounded font-bold mt-2">
                Hubungi Saya
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="beranda" className="section-padding pt-40 md:pt-48 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,#7bd0ff_0%,transparent_50%)]"></div>
          </div>
          
          <div className="container-custom relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full mb-6">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[10px] font-mono font-bold text-green-500 tracking-widest uppercase">Available for new projects</span>
              </div>
              
              <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
                {PORTFOLIO_DATA.name.split(' ').slice(0, 2).join(' ')}<br />
                <span className="text-brand-secondary">{PORTFOLIO_DATA.name.split(' ').slice(2).join(' ')}</span>
              </h1>
              
              <p className="text-brand-text-dim text-lg md:text-xl max-w-lg mb-10 leading-relaxed italic">
                {PORTFOLIO_DATA.bio}
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="bg-brand-secondary hover:bg-brand-secondary/90 text-brand-bg px-8 py-4 rounded font-bold flex items-center gap-2 group transition-all">
                  Hubungi Saya <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="/cv/CV Syahdat Professional.pdf"
                  download
                  className="bg-brand-surface border border-brand-outline/30 text-brand-text hover:bg-brand-surface-light px-8 py-4 rounded font-bold flex items-center gap-2 transition-all"
                >
                  Unduh CV <Download className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square max-w-md mx-auto"
            >
              <div className="absolute inset-0 border-2 border-brand-secondary/20 rounded-lg transform translate-x-4 translate-y-4"></div>
              <div className="absolute inset-0 bg-brand-surface rounded-lg overflow-hidden border border-brand-outline/20">
                <img 
                  src={PORTFOLIO_DATA.profileImage} 
                  alt={PORTFOLIO_DATA.name} 
                  className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
                
                {/* Status Card Overlap */}
                <div className="absolute bottom-6 left-6 right-6 glass-card p-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex items-center justify-center w-8 h-8 rounded bg-brand-secondary/20 text-brand-secondary">
                      <Network className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-brand-text-dim uppercase tracking-widest mb-1">System_Status: {PORTFOLIO_DATA.status}</div>
                      <p className="text-sm font-medium leading-snug">
                        {PORTFOLIO_DATA.statusMessage}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="tentang" className="section-padding bg-brand-bg/50">
          <div className="container-custom">
            <div className="grid md:grid-cols-[300px_1fr] gap-12">
              <aside>
                <SectionHeading title="Tentang" subtitle="Saya" />
              </aside>
              
              <div className="space-y-16">
                <div>
                  <div className="flex items-center gap-3 mb-6 text-brand-secondary">
                    <Router className="w-6 h-6" />
                    <h3 className="font-display text-xl font-bold">Latar Belakang</h3>
                  </div>
                  <p className="text-brand-text-dim text-lg leading-relaxed">
                    {PORTFOLIO_DATA.about.story}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {PORTFOLIO_DATA.about.traits.map((trait, idx) => {
                    const TraitIcon = IconMap[trait.icon];
                    return (
                      <div key={idx} className="glass-card p-8 group hover:border-brand-secondary/30 transition-all">
                        <div className="w-12 h-12 rounded-lg bg-brand-surface-light flex items-center justify-center text-brand-secondary mb-6 group-hover:scale-110 transition-transform">
                          <TraitIcon className="w-6 h-6" />
                        </div>
                        <h4 className="font-display text-xl font-bold mb-4">{trait.title}</h4>
                        <p className="text-brand-text-dim leading-relaxed">
                          {trait.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-8 text-brand-secondary">
                    <Code2 className="w-6 h-6" />
                    <h3 className="font-display text-xl font-bold">Keahlian & Teknologi</h3>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {PORTFOLIO_DATA.about.skills.map((skill, idx) => {
                      const SkillIcon = IconMap[skill.icon];
                      return (
                        <div key={idx} className="flex items-center gap-2 px-5 py-3 bg-brand-surface border border-brand-outline/20 rounded hover:border-brand-secondary/40 transition-all font-mono text-sm group">
                          {SkillIcon && <SkillIcon className="w-4 h-4 text-brand-text-dim group-hover:text-brand-secondary" />}
                          {skill.name}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-8 text-brand-secondary">
                    <Globe className="w-6 h-6" />
                    <h3 className="font-display text-xl font-bold">Apa yang saya tawarkan</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
                    {PORTFOLIO_DATA.about.offers.map((offer, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className="mt-1 text-brand-secondary">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className="font-bold mb-2">{offer.title}</h5>
                          <p className="text-sm text-brand-text-dim leading-relaxed">{offer.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="sertifikasi" className="section-padding">
          <div className="container-custom">
            <h2 className="font-display text-4xl font-bold mb-4">Sertifikasi</h2>
            <p className="text-brand-text-dim max-w-2xl mb-12 italic">
              Validasi kompetensi profesional dan teknis dalam analisis data serta infrastruktur jaringan.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              {PORTFOLIO_DATA.certifications.map((certs, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <div className="relative aspect-[16/10] bg-brand-surface rounded-lg overflow-hidden border border-brand-outline/20 mb-6">
                    <img 
                      src={certs.image} 
                      alt={certs.title} 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2">{certs.title}</h3>
                  <p className="text-brand-text-dim text-sm italic">{certs.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="proyek" className="section-padding bg-brand-container-lowest">
          <div className="container-custom">
            <h2 className="font-display text-4xl font-bold mb-4">Proyek <span className="text-brand-secondary">Pilihan</span></h2>
            <p className="text-brand-text-dim max-w-2xl mb-16 italic">
              Kumpulan proyek infrastruktur dan pengembangan aplikasi yang telah saya kerjakan.
            </p>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
              {PORTFOLIO_DATA.projects.map((project, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <div className="relative aspect-video bg-brand-surface rounded-lg overflow-hidden border border-brand-outline/30 mb-8">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover opacity-40 group-hover:opacity-80 transition-all duration-700"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-brand-bg/80 backdrop-blur-md border border-brand-outline/30 rounded text-[10px] font-mono font-bold tracking-widest text-brand-text">
                      {project.category}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-display text-2xl font-bold group-hover:text-brand-secondary transition-colors">{project.title}</h3>
                    <p className="text-brand-text-dim leading-relaxed pr-8">{project.description}</p>
                    <div className="text-[10px] font-mono text-brand-secondary tracking-widest font-bold">{project.location}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="section-padding bg-brand-bg/30 border-t border-brand-outline/10">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-display text-4xl font-bold mb-4">Galeri <span className="text-brand-secondary">Aktivitas & Kegiatan</span></h2>
              <p className="text-brand-text-dim italic">
                Dokumentasi visual dari instalasi server, konfigurasi infrastruktur, dan kegiatan teknis jaringan secara nyata.
              </p>
            </div>

            {/* Premium Interactive Slider */}
            <div className="relative max-w-4xl mx-auto glass-card p-4 md:p-6 overflow-hidden rounded-2xl border border-brand-outline/25 shadow-2xl">
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-brand-bg border border-brand-outline/20">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide}
                    src={PORTFOLIO_DATA.gallery[currentSlide].image}
                    alt={PORTFOLIO_DATA.gallery[currentSlide].title}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover select-none"
                  />
                </AnimatePresence>

                {/* Slider Navigations */}
                <button
                  onClick={handlePrevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-bg/70 backdrop-blur-md border border-brand-outline/30 flex items-center justify-center text-brand-text hover:bg-brand-secondary hover:text-brand-bg hover:border-brand-secondary hover:scale-105 transition-all duration-300 shadow-lg z-20 group"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                </button>
                <button
                  onClick={handleNextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand-bg/70 backdrop-blur-md border border-brand-outline/30 flex items-center justify-center text-brand-text hover:bg-brand-secondary hover:text-brand-bg hover:border-brand-secondary hover:scale-105 transition-all duration-300 shadow-lg z-20 group"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                </button>

                {/* Bullet Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20 px-3 py-1.5 bg-brand-bg/50 backdrop-blur-md rounded-full border border-brand-outline/20">
                  {PORTFOLIO_DATA.gallery.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? 'bg-brand-secondary w-6' : 'bg-brand-text-dim/60 hover:bg-brand-text'}`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Slide Captions */}
              <div className="mt-6 space-y-2 px-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-brand-text">
                    {PORTFOLIO_DATA.gallery[currentSlide].title}
                  </h3>
                  <div className="font-mono text-[10px] font-semibold px-2 py-0.5 bg-brand-secondary/15 border border-brand-secondary/30 rounded text-brand-secondary tracking-widest uppercase self-start sm:self-auto">
                    Dokumentasi {currentSlide + 1} / {PORTFOLIO_DATA.gallery.length}
                  </div>
                </div>
                <p className="text-brand-text-dim text-sm leading-relaxed">
                  {PORTFOLIO_DATA.gallery[currentSlide].description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Education */}
        <section id="pengalaman" className="section-padding">
          <div className="container-custom grid md:grid-cols-2 gap-24">
            <div>
              <div className="flex items-center gap-3 mb-12">
                <div className="w-10 h-10 rounded-lg bg-brand-surface flex items-center justify-center text-brand-secondary">
                  <Server className="w-5 h-5" />
                </div>
                <h2 className="font-display text-3xl font-bold">Pengalaman Kerja</h2>
              </div>
              <div className="space-y-12">
                {PORTFOLIO_DATA.experience.map((exp, idx) => (
                  <div key={idx} className="relative pl-8 border-l border-brand-outline/20">
                    <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-brand-secondary ring-4 ring-brand-bg"></div>
                    <div className="text-xs font-mono text-brand-secondary font-bold tracking-widest mb-2">{exp.period}</div>
                    <h3 className="font-display text-xl font-bold mb-1">{exp.title}</h3>
                    <div className="text-sm font-semibold text-brand-text-dim mb-4">{exp.position}</div>
                    <p className="text-sm text-brand-text-dim leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-12">
                <div className="w-10 h-10 rounded-lg bg-brand-surface flex items-center justify-center text-brand-secondary">
                  <Globe className="w-5 h-5" />
                </div>
                <h2 className="font-display text-3xl font-bold">Pendidikan</h2>
              </div>
              <div className="space-y-12">
                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <div key={idx} className="relative pl-8 border-l border-brand-outline/20">
                    <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-brand-secondary ring-4 ring-brand-bg"></div>
                    <div className="text-xs font-mono text-brand-secondary font-bold tracking-widest mb-2">{edu.period}</div>
                    <h3 className="font-display text-xl font-bold mb-1">{edu.title}</h3>
                    <div className="text-sm text-brand-text-dim leading-relaxed">{edu.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-padding mb-20">
          <div className="container-custom">
            <div className="glass-card p-12 md:p-20 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="grid lg:grid-cols-[1fr_400px] gap-20 relative z-10">
                <div>
                  <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">Ayo <span className="text-brand-secondary">Berkolaborasi</span></h2>
                  <p className="text-brand-text-dim text-lg mb-12 italic max-w-md">
                    Tertarik untuk membangun infrastruktur yang lebih baik atau membutuhkan bantuan teknis? Jangan ragu untuk menghubungi saya.
                  </p>
                  
                  <div className="space-y-8">
                    <div className="flex items-center gap-5 group">
                      <div className="w-12 h-12 rounded bg-brand-surface flex items-center justify-center text-brand-text-dim group-hover:text-brand-secondary transition-colors">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="text-lg font-mono">{PORTFOLIO_DATA.contact.phone}</div>
                    </div>
                    <div className="flex items-center gap-5 group">
                      <div className="w-12 h-12 rounded bg-brand-surface flex items-center justify-center text-brand-text-dim group-hover:text-brand-secondary transition-colors">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="text-lg font-mono">{PORTFOLIO_DATA.contact.email}</div>
                    </div>
                    <div className="flex items-center gap-5 group">
                      <div className="w-12 h-12 rounded bg-brand-surface flex items-center justify-center text-brand-text-dim group-hover:text-brand-secondary transition-colors">
                        <Linkedin className="w-5 h-5" />
                      </div>
                      <div className="text-lg underline underline-offset-8 decoration-brand-outline hover:decoration-brand-secondary transition-all">{PORTFOLIO_DATA.contact.linkedin}</div>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Nama Anda" 
                      className="w-full bg-brand-bg text-brand-text border border-brand-outline/30 px-6 py-4 rounded focus:outline-none focus:border-brand-secondary transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="Alamat Email" 
                      className="w-full bg-brand-bg text-brand-text border border-brand-outline/30 px-6 py-4 rounded focus:outline-none focus:border-brand-secondary transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <textarea 
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Pesan Anda" 
                      rows={5}
                      className="w-full bg-brand-bg text-brand-text border border-brand-outline/30 px-6 py-4 rounded focus:outline-none focus:border-brand-secondary transition-colors text-sm resize-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-brand-secondary disabled:bg-brand-secondary/50 text-brand-bg font-bold py-4 rounded hover:bg-brand-secondary/90 transition-all flex items-center justify-center gap-2"
                  >
                    {isSending ? 'Membuka Email...' : 'Kirim Pesan'}
                  </button>

                  <AnimatePresence>
                    {submitSuccess && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-4 bg-green-500/10 border border-green-500/20 text-green-500 rounded text-center text-xs font-semibold"
                      >
                        Membuka aplikasi email Anda ke syahdatpancautama@gmail.com. Terima kasih!
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-brand-outline/10">
        <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="font-display font-bold text-lg mb-2">{PORTFOLIO_DATA.name}</div>
            <p className="text-xs text-brand-text-dim font-mono tracking-wide">
              © {new Date().getFullYear()} Muhammad Syahdat Panca Utama. All rights reserved.
            </p>
          </div>
          
          <div className="flex gap-8">
            {PORTFOLIO_DATA.socials.map((social) => (
              <a 
                key={social.name} 
                href={social.url} 
                className="text-sm font-mono text-brand-text-dim hover:text-brand-secondary transition-colors"
                target="_blank"
                rel="no-referrer"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
