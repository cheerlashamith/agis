import React, { useRef } from 'react';
import '../styles/fonts.css';
import { Navbar } from './components/Navbar';
import { DashboardPreview } from './components/DashboardPreview';
import { motion } from 'motion/react';
import { ChevronRight, BarChart3, Globe, Shield, Zap, Users, ArrowRight, Truck, Cpu, Share2, Users2, LineChart } from 'lucide-react';

const LandingPage = () => {
  const homeRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (section: string) => {
    const refs: Record<string, React.RefObject<HTMLDivElement | null>> = {
      home: homeRef,
      features: featuresRef,
      about: aboutRef,
      cta: ctaRef
    };

    const target = refs[section];
    if (target && target.current) {
      target.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const capabilities = [
    { 
      icon: Zap, 
      title: 'Rapid Crisis Response', 
      desc: 'Accelerated emergency coordination for hospitality. Instant alerts, SITREP updates, and responder tracking.',
      size: 'large',
      gradient: 'from-orange-500/10 to-transparent'
    },
    { 
      icon: Truck, 
      title: 'Smart Supply Chains', 
      desc: 'AI-driven rerouting that predicts storms, port congestion, and supplier failures before they impact delivery.',
      size: 'small',
      gradient: 'from-blue-500/10 to-transparent'
    },
    { 
      icon: Cpu, 
      title: 'AI Command Center', 
      desc: 'A unified situational overview with real-time anomaly detection across your entire global network.',
      size: 'small',
      gradient: 'from-[#ef4d23]/10 to-transparent'
    },
    { 
      icon: Share2, 
      title: 'Decentralized Sync', 
      desc: 'Connect distributed teams, local emergency services, and logistics partners through one secure interface.',
      size: 'small',
      gradient: 'from-emerald-500/10 to-transparent'
    },
    { 
      icon: Users2, 
      title: 'Multi-agent Triage', 
      desc: 'Autonomous AI agents that rank urgency and allocate rescue or logistics resources under high-stress conditions.',
      size: 'large',
      gradient: 'from-purple-500/10 to-transparent'
    },
    { 
      icon: LineChart, 
      title: 'Predictive Analytics', 
      desc: 'Reinforcement learning models simulating crisis escalation and supply chain risk for proactive mitigation.',
      size: 'small',
      gradient: 'from-amber-500/10 to-transparent'
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#ededed] font-sans antialiased text-slate-900 scroll-smooth">
      {/* Hero Section */}
      <div className="p-3 sm:p-4" ref={homeRef}>
        <section className="relative w-full h-[calc(100vh-24px)] sm:h-[calc(100vh-32px)] overflow-hidden bg-[#d9d9d9] rounded-2xl sm:rounded-3xl shadow-xl flex flex-col">
          
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disableRemotePlayback
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            poster="https://images.unsplash.com/photo-1557683316-973673baf926?w=1600&q=60"
          >
            <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_064411_9e9d7f84-9277-41f4-ab10-59172d89e6be.mp4" type="video/mp4" />
          </video>

          {/* Video Overlay */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>

          {/* Foreground Content Wrapper */}
          <div className="relative z-10 flex flex-col h-full overflow-y-auto no-scrollbar">
            
            <Navbar onScrollTo={scrollToSection} />

            {/* Hero Content */}
            <div className="flex flex-col items-center px-4 py-auto my-auto text-center shrink-0">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-1.5 shadow-sm border border-neutral-100 text-[13px] font-bold text-slate-800">
                 <div className="w-2 h-2 rounded-full bg-[#ef4d23]"></div>
                 Aegis Flow Platform
              </div>

              {/* Headline */}
              <h1 
                className="mt-5 sm:mt-6 max-w-5xl tracking-[-0.02em] font-medium leading-[1.05] text-slate-900"
                style={{ fontSize: 'clamp(36px, 7vw, 76px)' }}
              >
                Intelligent Crisis <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontWeight: 400 }}>Response</span> <br /> & Resilient Supply Chain
              </h1>

              {/* Subtitle */}
              <p 
                className="mt-4 sm:mt-6 text-neutral-700 px-2 font-medium max-w-2xl mx-auto"
                style={{ fontSize: 'clamp(14px, 3.5vw, 17px)' }}
              >
                The unified AI-powered ecosystem for rapid hospitality emergency management and adaptive global logistics coordination.
              </p>

              {/* CTA Button */}
              <button 
                onClick={() => scrollToSection('cta')}
                className="mt-6 sm:mt-8 inline-flex items-center gap-3 bg-[#0b0f1a] text-white rounded-full pl-6 sm:pl-7 pr-2 py-2 sm:py-2.5 text-[14px] font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg pointer-events-auto"
              >
                Request Deployment
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/15 flex items-center justify-center">
                  <ChevronRight size={18} />
                </div>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Features Section */}
      <section id="features" ref={featuresRef} className="py-24 sm:py-32 bg-white mt-20 rounded-t-[40px] shadow-[0_-20px_50px_-12px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tighter uppercase">Mission Critical Capabilities</h2>
            <p className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto font-medium">Bridging the gap between emergency readiness and global logistics resilience through autonomous intelligence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {capabilities.map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group relative overflow-hidden p-8 rounded-[32px] bg-slate-50 border border-slate-100 transition-all duration-500 hover:shadow-2xl hover:shadow-[#ef4d23]/10 hover:-translate-y-1 ${feature.size === 'large' ? 'md:col-span-2' : 'md:col-span-1'}`}
              >
                {/* Decorative Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Icon Container */}
                <div className="relative w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                  <feature.icon size={28} className="text-slate-900 group-hover:text-[#ef4d23] transition-colors" />
                </div>

                <div className="relative">
                  <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight group-hover:text-[#ef4d23] transition-colors uppercase">{feature.title}</h3>
                  <p className="text-slate-500 leading-relaxed font-medium text-base group-hover:text-slate-700 transition-colors">{feature.desc}</p>
                </div>

                {/* Subtle Decorative Element */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-10 transition-opacity">
                  <feature.icon size={120} strokeWidth={0.5} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="py-24 sm:py-32 bg-[#f5f2ee]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#ef4d23]/10 text-[#ef4d23] rounded-full px-4 py-1.5 text-[13px] font-bold mb-6">
             The Aegis Flow Mission
          </div>
          <h2 className="text-3xl sm:text-6xl font-semibold text-slate-900 leading-tight mb-8">Unified Command for an <span className="italic" style={{ fontFamily: "'Instrument Serif', serif" }}>Unpredictable</span> World.</h2>
          <div className="space-y-6 text-slate-600 text-lg sm:text-xl leading-relaxed max-w-4xl mx-auto">
            <p>Aegis Flow was born from the need to solve disconnected communications during large-scale hospitality emergencies and hidden logistics delays.</p>
            <p>Our platform integrates IoT sensors, real-time geolocation, and predictive ML to provide lifesaving situational awareness and self-healing supply chain logistics.</p>
          </div>
          <div className="mt-16 flex flex-wrap justify-center gap-10 sm:gap-20">
            <div>
              <div className="text-4xl sm:text-6xl font-bold text-[#ef4d23]">2s</div>
              <div className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-2">Detection Latency</div>
            </div>
            <div>
              <div className="text-4xl sm:text-6xl font-bold text-[#ef4d23]">98.4%</div>
              <div className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-2">Rerouting Accuracy</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-24 sm:py-32 bg-[#0b0f1a] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-6xl font-semibold mb-8">Ready to evolve your response?</h2>
          <p className="text-slate-400 text-xl mb-12">Join the global initiative securing hospitality and logistics networks.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input 
              type="email" 
              placeholder="Enter organizational email" 
              className="bg-white/10 border border-white/20 rounded-full px-8 py-4 w-full sm:w-96 text-lg focus:outline-none focus:border-[#ef4d23] transition-colors"
            />
            <button className="bg-[#ef4d23] text-white rounded-full px-10 py-4 text-lg font-bold hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-2">
              Request Deployment <ArrowRight size={20} />
            </button>
          </div>
          <p className="mt-8 text-slate-500 text-sm">Enterprise-grade security. FedRAMP & GDPR compliant infrastructure.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 py-16">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    const cx = 16 + 10 * Math.cos(rad);
                    const cy = 16 + 10 * Math.sin(rad);
                    return <circle key={angle} cx={cx} cy={cy} r="3.5" fill="#ef4d23" />;
                  })}
                  <circle cx="16" cy="16" r="3.5" fill="#ef4d23" />
                </svg>
                <span className="font-bold text-xl tracking-tight uppercase">Aegis Flow</span>
             </div>
             <p className="text-slate-500">Intelligent Crisis Response & Resilient Supply Chain Coordination Platform.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Product</h4>
            <ul className="space-y-4 text-slate-600">
              <li><a href="#" className="hover:text-[#ef4d23] transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-[#ef4d23] transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-[#ef4d23] transition-colors">Enterprise</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Resources</h4>
            <ul className="space-y-4 text-slate-600">
              <li><a href="#" className="hover:text-[#ef4d23] transition-colors">PR Guide</a></li>
              <li><a href="#" className="hover:text-[#ef4d23] transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-[#ef4d23] transition-colors">API Docs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Connect</h4>
            <ul className="space-y-4 text-slate-600">
              <li><a href="#" className="hover:text-[#ef4d23] transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-[#ef4d23] transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-[#ef4d23] transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-neutral-100 flex flex-col sm:flex-row justify-between text-slate-400 text-sm">
           <p>© 2026 Aegis Flow Platform. All rights reserved.</p>
           <div className="flex gap-8 mt-4 sm:mt-0">
              <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
           </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
};

export default LandingPage;
