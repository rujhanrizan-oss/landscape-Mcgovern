/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Menu, X, Star, ArrowRight, Instagram, Facebook, Phone, MapPin } from 'lucide-react';

// --- Types ---

interface Review {
  name: string;
  text: string;
  rating: number;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter"
        >
          MCGOVERN
        </motion.div>
        
        <button 
          id="menu-toggle"
          onClick={() => setIsOpen(true)}
          className="p-2 hover:opacity-70 transition-opacity text-white"
        >
          <Menu size={32} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed inset-0 z-[100] bg-obsidian flex flex-col items-center justify-center space-y-8"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 p-2 hover:rotate-180 transition-transform duration-500 text-white"
            >
              <X size={40} />
            </button>
            <nav className="flex flex-col items-center space-y-6 text-4xl md:text-6xl font-display font-bold">
              {['Home', 'Projects', 'Process', 'Reviews', 'Contact'].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="hover:text-forest transition-colors cursor-pointer text-white"
                >
                  {item}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20;
    const y = (clientY / innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  return (
    <section 
      id="home" 
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-obsidian"
      onMouseMove={handleMouseMove}
    >
      {/* 3D Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black z-10" />
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover grayscale opacity-30 scale-110 blur-[2px]"
        >
          <source 
            src="https://assets.mixkit.co/videos/preview/mixkit-modern-house-with-a-luxury-pool-and-garden-42654-large.mp4" 
            type="video/mp4" 
          />
        </video>
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dark-rock.png')]"
        />
      </div>

      <motion.div 
        style={{ 
          opacity,
          rotateX: -mousePos.y,
          rotateY: mousePos.x,
          perspective: 1000
        }}
        className="relative z-20 text-center px-4 max-w-5xl transition-transform duration-200 ease-out"
      >
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-sm tracking-[0.5em] uppercase mb-4 text-forest"
        >
          Established in Liverpool
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-9xl font-display font-bold leading-none mb-8 tracking-tighter text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          Precision. <br />
          Luxury. <br />
          Landscapes.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto font-light"
        >
          Liverpool’s 5-star standard for professional exterior renovation. 
          From 1 George Harrison Close to the finest homes in the city.
        </motion.p>
        
        <motion.button
          id="cta-hero"
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(10, 31, 17, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          className="mt-12 px-10 py-5 bg-white text-obsidian font-bold text-lg rounded-full flex items-center gap-3 mx-auto transition-all hover:bg-forest hover:text-white"
        >
          Start Your Transformation <ArrowRight size={20} />
        </motion.button>
      </motion.div>

      {/* Floating 3D Badge Simulation */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="fixed bottom-10 right-10 z-40 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl hidden md:flex items-center gap-4 cursor-pointer hover:bg-white/20 transition-colors"
      >
        <div className="bg-forest p-2 rounded-lg">
          <Star className="text-yellow-400 fill-yellow-400" size={24} />
        </div>
        <div className="text-left">
          <div className="font-display font-bold text-lg text-white">5.0 Google Rating</div>
          <div className="text-xs text-white/50 uppercase tracking-widest text-left">Verified Reputation</div>
        </div>
      </motion.div>
    </section>
  );
};

const ProjectsGrid = () => {
  const projects = [
    { id: 1, title: 'Kensington Front-of-House', category: 'Renovation', img: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=1000' },
    { id: 2, title: 'Modern Brutalist Patio', category: 'Hardscape', img: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=1000' },
    { id: 3, title: 'Tiered Garden Architecture', category: 'Total Transformation', img: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1000' },
    { id: 4, title: 'Luxury Driveway Integration', category: 'Design & Build', img: 'https://images.unsplash.com/photo-1621333100650-327c54f4ba07?auto=format&fit=crop&q=80&w=1000' },
  ];

  return (
    <section id="projects" className="py-32 px-8 bg-obsidian">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-7xl font-display font-bold mb-16 tracking-tighter text-white">The Hardscape Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ 
                rotateX: 5,
                rotateY: -5,
                scale: 1.02
              }}
              className="group relative h-[400px] md:h-[600px] overflow-hidden rounded-3xl cursor-pointer"
              style={{ perspective: 1000 }}
            >
              <img 
                src={project.img} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-10 left-10 translate-y-10 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                <p className="text-forest font-bold uppercase tracking-widest text-sm mb-2">/ {project.category}</p>
                <h3 className="text-3xl font-display font-bold text-white">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="process" className="py-32 px-8 bg-brutalist/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="flex-1">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-display font-bold leading-tight tracking-tighter text-white"
          >
            The <br />
            McGovern <br />
            Standard.
          </motion.h2>
        </div>
        <div className="flex-1 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="text-forest font-bold uppercase tracking-widest mb-4">Work Ethic</h4>
            <p className="text-2xl text-white/70 font-light leading-relaxed">
              Fast-paced, flat-out work ethic. We don't just build gardens; we architect outdoor environments with surgical precision. High-standard finishes. Zero mess left behind.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              { title: '6-Day Specialty', desc: 'Rapid turnaround for full transformations.' },
              { title: 'Zero-Mess Guarantee', desc: 'Spotless hand-over on every project.' },
              { title: 'Bespoke Design', desc: 'No two projects are ever the same.' },
              { title: 'Elite Sourcing', desc: 'Only the finest stone and textures.' },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl"
              >
                <h5 className="font-display font-bold text-lg mb-2 text-white">{feature.title}</h5>
                <p className="text-sm text-white/50">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ReviewsSlider = () => {
  const reviews: Review[] = [
    { name: "Lindsay Williams", text: "Exceptional quality. The team transformed our front house in record time. Professional from start to finish.", rating: 5 },
    { name: "Carla Leigh", text: "I've never seen a team work so fast and keep everything so clean. The result is beyond what we imagined for our landscape.", rating: 5 },
    { name: "Paul Harrison", text: "The brutalist design they executed for our patio is a masterpiece. Highly recommend for luxury builds.", rating: 5 }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="py-32 bg-obsidian overflow-hidden">
      <div className="max-w-4xl mx-auto px-8 text-center text-white">
        <div className="flex justify-center gap-1 mb-12">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="text-yellow-400 fill-yellow-400" size={32} />
          ))}
        </div>
        
        <div className="relative h-[300px] md:h-64">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <p className="text-2xl md:text-4xl font-display font-medium mb-8 leading-snug">
                "{reviews[index].text}"
              </p>
              <p className="text-forest font-bold tracking-widest uppercase">{reviews[index].name}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-8 bg-obsidian">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-white/10 to-forest/20 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] bg-forest rounded-full blur-[100px] pointer-events-none"
          />
          
          <h2 className="text-4xl md:text-8xl font-display font-bold mb-8 tracking-tighter relative z-10 text-white">
            Ready for <br /> Transformation?
          </h2>
          
          <p className="text-lg md:text-xl text-white/60 mb-12 max-w-xl mx-auto relative z-10">
            Join the elite homes in Liverpool. Secure your luxury exterior renovation slot today.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
            <motion.a
              id="call-cta"
              href="tel:+447453843384"
              whileHover={{ scale: 1.05 }}
              className="w-full md:w-auto px-12 py-6 bg-white text-obsidian font-bold text-xl rounded-2xl flex items-center justify-center gap-3"
            >
              <Phone size={24} /> +44 7453 843384
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="w-full md:w-auto px-12 py-6 bg-transparent border border-white/20 hover:bg-white/10 text-white font-bold text-xl rounded-2xl transition-all"
            >
              Email Us
            </motion.button>
          </div>
          
          <div className="mt-12 text-forest font-bold tracking-widest text-sm uppercase relative z-10">
            6-Day Turnaround Specialty • All Liverpool Covered
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-8 border-t border-white/5 bg-obsidian">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <div className="text-2xl font-display font-bold tracking-tighter mb-2 text-white">MCGOVERN</div>
          <p className="text-sm text-white/30">© 2024 McGovern Landscapes. Built for the Elite.</p>
        </div>
        
        <div className="flex gap-8 text-white">
          <a href="#" className="hover:text-forest transition-colors"><Instagram /></a>
          <a href="#" className="hover:text-forest transition-colors"><Facebook /></a>
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/70">
            <MapPin size={16} /> Liverpool, UK
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <main className="min-h-screen bg-obsidian selection:bg-forest selection:text-white">
      <Navbar />
      <Hero />
      <ProjectsGrid />
      <About />
      <ReviewsSlider />
      <Contact />
      <Footer />
    </main>
  );
}
