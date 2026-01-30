"use client"; // Ensures the code runs without errors in Next.js App Router

import React from 'react';

export default function AIInnovationPage() {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden selection:bg-blue-500 selection:text-white bg-black font-sans">
      
      {/* 1. Unique AI Background Layer */}
      <div className="fixed inset-0 z-[-1]">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ 
            // Using a high-end, unique futuristic AI neural network image
            backgroundImage: "url('https://images.unsplash.com/photo-1676277791608-ac54525aa94d?auto=format&fit=crop&q=80&w=2000')", 
            filter: 'brightness(0.35) contrast(1.1) saturate(1.2)' 
          }}
        />
        {/* Modern Gradients for Depth */}
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/40 to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.1)_0%,transparent_50%)]"></div>
      </div>

      {/* 2. Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-lg border-b border-white/10 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="text-3xl font-extrabold tracking-tighter bg-linear-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            NEURAL.GEN
          </div>
          <div className="hidden md:flex space-x-10 text-xs uppercase tracking-[0.3em] font-bold">
            <a href="#home" className="hover:text-blue-400 transition-all duration-300">Home</a>
            <a href="#about" className="hover:text-blue-400 transition-all duration-300">About</a>
            <a href="#contact" className="hover:text-blue-400 transition-all duration-300">Contact</a>
          </div>
        </div>
      </nav>

      {/* 3. Main Content Container */}
      <main className="relative">
        
        {/* HERO SECTION */}
        <section id="home" className="h-screen flex flex-col items-center justify-center px-6 text-center">
          <div className="max-w-5xl space-y-8">
            <div className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] uppercase tracking-widest animate-pulse">
              Next-Generation Artificial Intelligence
            </div>
            <h1 className="text-6xl md:text-9xl font-black tracking-tight leading-[0.9] text-white">
              Redefining <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-cyan-300 to-emerald-400">
                Cognition.
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
              Experience the pinnacle of digital craftsmanship. A unique blend of neural aesthetics and high-performance code.
            </p>
            <div className="pt-6">
              <a href="#about" className="group relative px-12 py-5 bg-white text-black font-black rounded-full transition-all duration-500 hover:bg-blue-400 hover:text-white overflow-hidden shadow-2xl">
                <span className="relative z-10">EXPLORE INNOVATION</span>
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION (The "Masala" Details) */}
        <section id="about" className="min-h-screen py-32 px-6 flex items-center">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
               {/* Decorative Glow */}
               <div className="absolute -inset-4 bg-linear-to-r from-blue-600 to-emerald-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
               <div className="relative rounded-3xl overflow-hidden border border-white/20 bg-gray-900">
                  <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000" 
                    alt="Cyber Tech" 
                    className="object-cover w-full h-125 opacity-60 grayscale hover:grayscale-0 transition duration-700 scale-105 group-hover:scale-100" 
                  />
               </div>
            </div>
            
            <div className="space-y-10">
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">
                Engineering the <span className="text-blue-500 italic">Unseen</span>
              </h2>
              <div className="space-y-6 text-gray-400 text-xl font-light leading-relaxed">
                <p>
                  This project utilizes the power of **Next.js** and **Tailwind CSS** to create a seamless, single-page experience. Every element is optimized for speed and visual impact.
                </p>
                <p>
                  From the glassmorphism navigation to the smooth-scroll transitions, the architecture ensures a futuristic "Ghar" (home) for your digital portfolio.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-mono text-emerald-400">#UniqueAI</div>
                <div className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-mono text-blue-400">#Web3Design</div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-32 px-6 flex flex-col items-center justify-center">
          <div className="max-w-3xl w-full">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Get In Touch</h2>
              <p className="text-gray-500 text-lg uppercase tracking-widest font-semibold italic">"Connect with the Core"</p>
            </div>
            
            <form className="space-y-8 p-10 md:p-16 bg-white/5 border border-white/10 rounded-[40px] backdrop-blur-3xl shadow-3xl" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-2">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl focus:border-blue-500 outline-none transition-all placeholder:text-gray-700" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-2">Email Address</label>
                  <input type="email" placeholder="john@future.com" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl focus:border-blue-500 outline-none transition-all placeholder:text-gray-700" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-2">Your Message</label>
                <textarea placeholder="Tell us about your project..." rows={5} className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl focus:border-blue-500 outline-none transition-all placeholder:text-gray-700 resize-none"></textarea>
              </div>
              <button className="w-full py-6 bg-linear-to-r from-blue-600 to-emerald-600 rounded-2xl font-black text-xs uppercase tracking-[0.4em] hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-[0_20px_40px_rgba(37,99,235,0.3)]">
                Initialize Connection
              </button>
            </form>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="py-16 text-center border-t border-white/5 bg-black">
        <div className="text-gray-600 text-[10px] tracking-[0.5em] uppercase font-bold">
          © 2026 NEURAL.GEN ARCHIVE • Designed for the Future
        </div>
      </footer>
    </div>
  );
}