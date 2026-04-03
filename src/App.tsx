/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Youtube, 
  Instagram, 
  Twitter, 
  MessageSquare, 
  ExternalLink, 
  Users, 
  Play, 
  Ghost,
  Gamepad2,
  ChevronDown,
  ArrowRight,
  Globe
} from 'lucide-react';

// --- Data ---

const CREATORS = [
  {
    name: "بدر",
    image: "https://i.ibb.co/x8RJWgBD/1.jpg", // Attempting direct link format
    fallback: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    type: "wilr",
    followers: "1300 متابع",
    links: [
      { icon: <Youtube size={18} />, url: "https://www.youtube.com/@sh511s", label: "YouTube" },
      { icon: <Globe size={18} />, url: "https://kick.com/wilr1", label: "Kick" },
      { icon: <MessageSquare size={18} />, url: "https://www.tiktok.com/@s3oo511o?_r=1&_t=ZS-94j4NDZGB8c", label: "TikTok" },
    ]
  },
  {
    name: "عبدالعزيز",
    image: "https://i.ibb.co/5WSTNh7f/2.jpg",
    fallback: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400",
    type: "azozpep",
    followers: "330 متابع",
    links: [
      { icon: <Youtube size={18} />, url: "https://www.youtube.com/c/XKasa", label: "YouTube" },
      { icon: <Globe size={18} />, url: "https://kick.com/x2kasa", label: "Kick" },
      { icon: <Ghost size={18} />, url: "https://www.snapchat.com/add/x2kasa", label: "Snapchat" },
    ]
  },
  {
    name: "خالد",
    image: "https://i.ibb.co/Rp53gtBK/3.jpg",
    fallback: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    type: "Kasa",
    followers: "2200 متابع",
    links: [
      { icon: <Youtube size={18} />, url: "https://www.youtube.com/c/XKasa", label: "YouTube" },
      { icon: <Globe size={18} />, url: "https://kick.com/x2kasa", label: "Kick" },
      { icon: <Ghost size={18} />, url: "https://www.snapchat.com/add/x2kasa", label: "Snapchat" },
    ]
  },
  {
    name: "محمد",
    image: "https://i.ibb.co/4R0bhG1Q/4.jpg",
    fallback: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    type: "MO",
    followers: "٦٦ متابع",
    links: [
      { icon: <Youtube size={18} />, url: "https://youtube.com/@osama_oss10?si=3HLlEN-0ZJGtpoAZ", label: "YouTube" },
    ]
  },
  {
    name: "أسامة",
    image: "https://i.ibb.co/7dnxg0sr/5.jpg",
    fallback: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    type: "MO",
    followers: "٦٦ متابع",
    links: [
      { icon: <Youtube size={18} />, url: "https://youtube.com/@osama_oss10?si=3HLlEN-0ZJGtpoAZ", label: "YouTube" },
    ]
  },
  {
    name: "محمد",
    image: "https://i.ibb.co/1J4YBhyw/6.jpg",
    fallback: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    type: "7mod",
    followers: "511 و 2400 متابع",
    links: [
      { icon: <Youtube size={18} />, url: "https://youtube.com/@i7MOD_6", label: "YouTube" },
      { icon: <Globe size={18} />, url: "https://kick.com/7mod-6", label: "Kick" },
      { icon: <MessageSquare size={18} />, url: "https://tiktok.com/@i7mod_6", label: "TikTok" },
    ]
  },
  {
    name: "حمود",
    image: "https://i.ibb.co/bj5PmVCv/7.jpg",
    fallback: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    type: "SH",
    followers: "76 متابع",
    links: [
      { icon: <Youtube size={18} />, url: "https://www.youtube.com/@sh511s", label: "YouTube" },
    ]
  },
  {
    name: "عبدالله",
    image: "https://i.ibb.co/jv5rKWj1/8.jpg",
    fallback: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=400",
    type: "Zoro",
    followers: "98الف متابع",
    links: [
      { icon: <Youtube size={18} />, url: "https://youtube.com/@zorog45?si=GOntQQvKnTmw9p1k", label: "YouTube" },
      { icon: <Instagram size={18} />, url: "https://www.instagram.com/zorog45?igsh=MWUyMzAyNnFidWxydw==", label: "Instagram" },
    ]
  },
  {
    name: "سعود",
    image: "https://i.ibb.co/WvhFmHBk/9.jpg",
    fallback: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=400",
    type: "SH",
    followers: "75 متابع",
    links: [
      { icon: <Youtube size={18} />, url: "https://www.youtube.com/@sh511s", label: "YouTube" },
      { icon: <MessageSquare size={18} />, url: "https://www.tiktok.com/@s3oo511o?_r=1&_t=ZS-94j4NDZGB8c", label: "TikTok" },
    ]
  }
];

const LOGO_URL = "https://i.ibb.co/Xf9qjHm6/logo.png"; // Attempting direct link

// --- Components ---

const AnimatedLogo = ({ size = "w-10 h-10", glowSize = "blur-xl" }: { size?: string, glowSize?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${size}`}>
      {/* Pulsing Glow (Idle State) */}
      <motion.div
        className={`absolute inset-0 rounded-full bg-target-yellow/40 ${glowSize} -z-10`}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Particles (Subtle Particle Flow) */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-target-yellow rounded-full"
          animate={{
            x: [0, (i - 1) * 20, 0],
            y: [0, -30 - (i * 10), 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 1.5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main Logo Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ 
          duration: 1.5, 
          ease: [0.16, 1, 0.3, 1], // Custom ease for "landing" feel
          opacity: { duration: 1 },
          scale: { duration: 1.2 }
        }}
        whileHover={{ 
          scale: 1.1,
          filter: "drop-shadow(0 0 20px rgba(250,204,21,0.9))",
        }}
        className="w-full h-full cursor-pointer"
      >
        <motion.img
          src={LOGO_URL}
          alt="Target Logo"
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ rotate: { duration: 0.5 } }}
        />
      </motion.div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'الرئيسية', href: '#home' },
    { name: 'من نحن', href: '#about' },
    { name: 'نجوم تارقت ✨', href: '#stars' },
    { name: 'تابعنا', href: '#follow' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-dark py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Right: Logo & Title */}
        <div className="flex items-center gap-3">
          <AnimatedLogo size="w-10 h-10" glowSize="blur-lg" />
          <span className="text-xl font-extrabold tracking-tight text-target-yellow">تارقت | TARGET</span>
        </div>

        {/* Left: Menu Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 p-2 text-target-yellow hover:bg-white/10 rounded-full transition-colors"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={32} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={32} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 glass-dark flex flex-col items-center justify-center gap-8"
          >
            {menuItems.map((item, idx) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="text-4xl font-bold hover:text-target-yellow transition-colors"
              >
                {item.name}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-target-yellow/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-600/10 blur-[120px] rounded-full animate-pulse delay-1000" />
      </div>

      <div className="z-10 mb-8">
        <AnimatedLogo size="w-48 h-48 md:w-64 md:h-64" glowSize="blur-[100px]" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-xl md:text-3xl font-medium text-zinc-400 mb-12"
      >
        هدفنا واضح، هدفنا ثابت ، هدفنا تارقت 😎💛
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 animate-bounce"
      >
        <ChevronDown size={32} className="text-target-yellow" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass p-12 rounded-[2.5rem] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Gamepad2 size={120} />
        </div>
        
        <h2 className="text-4xl font-bold mb-8 text-target-yellow">نبذة عنا</h2>
        <p className="text-xl md:text-2xl leading-relaxed text-zinc-300 font-light">
           <span className="text-white font-bold"></span> نسعى دائماً لتوسيع قاعدتنا الجماهيرية وتخطي الأرقام و نؤمن برؤيتنا وشعارنا الدائم في كل الظروف .
        </p>
        <div className="mt-8 p-6 bg-target-yellow/10 rounded-2xl border border-target-yellow/20 inline-block">
          <p className="text-2xl font-bold italic text-target-yellow">
            "نصنع المستقبل"
          </p>
        </div>
        <p className="mt-8 text-lg text-zinc-400">
         
        </p>
      </motion.div>
    </section>
  );
};

interface CreatorCardProps {
  creator: typeof CREATORS[0];
  index: number;
}

const CreatorCard: React.FC<CreatorCardProps> = ({ creator, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative glass rounded-3xl overflow-hidden hover:border-target-yellow/50 transition-all duration-500 hover:-translate-y-2"
    >
      <div className="aspect-[4/5] relative overflow-hidden">
        <img 
          src={creator.image} 
          alt={creator.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src = creator.fallback;
          }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
        
        <div className="absolute bottom-4 left-4 right-4 text-right">
          <h3 className="text-2xl font-bold mb-1">{creator.name}</h3>
          <p className="text-target-yellow text-sm font-medium mb-3">{creator.type}</p>
          <div className="flex items-center justify-end gap-2 text-zinc-400 text-xs">
            <Users size={14} />
            <span>{creator.followers}</span>
          </div>
        </div>
      </div>
      
      <div className="p-4 flex justify-center gap-4 bg-zinc-900/50">
        {creator.links.map((link, i) => (
          <a 
            key={i} 
            href={link.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/5 hover:bg-target-yellow hover:text-black transition-all duration-300"
            title={link.label}
          >
            {link.icon}
          </a>
        ))}
      </div>
    </motion.div>
  );
};

const Stars = () => {
  return (
    <section id="stars" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-black mb-4"
        >
          نجوم <span className="text-target-yellow">تارقت ✨</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-xl max-w-2xl mx-auto"
        >
          تعرف على العقول المبدعة وصناع المتعة.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {CREATORS.map((creator, idx) => (
          <CreatorCard key={creator.name} creator={creator} index={idx} />
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  const socials = [
    { icon: <Youtube />, url: "https://www.youtube.com/@TeamTargetOP", label: "YouTube" },
    { icon: <MessageSquare />, url: "https://www.tiktok.com/@teamtargetop", label: "TikTok" },
    { icon: <Twitter />, url: "https://x.com/TeamTargetOP", label: "X" },
    { icon: <Instagram />, url: "https://www.instagram.com/teamtargetop", label: "Instagram" },
    { icon: <Instagram />, url: "https://discord.gg/4dzGzkdjFf", label: "Discord" },
  ];

  return (
    <footer id="follow" className="bg-zinc-950 pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-center">
          <div className="text-right">
            <h2 className="text-4xl font-bold mb-6">كن جزءًا من الهدف.. <span className="text-target-yellow">تابعنا الآن!</span></h2>
            <p className="text-zinc-400 text-lg mb-8"></p>
            <a 
              href="https://teamtarget.sa" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-105"
            >
              <MessageSquare />
              متجرنا
            </a>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end gap-4">
            {socials.map((social, idx) => (
              <a 
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 flex items-center justify-center glass rounded-2xl hover:bg-target-yellow hover:text-black transition-all duration-300"
                title={social.label}
              >
                {React.cloneElement(social.icon as React.ReactElement, { size: 28 })}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 text-sm">
          <p>جميع الحقوق محفوظة لتارقت © 2024</p>
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="Target Logo" className="w-6 h-6 object-contain opacity-50" referrerPolicy="no-referrer" />
            <span className="font-bold">TARGET TEAM</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Stars />
      <Footer />
    </div>
  );
}

