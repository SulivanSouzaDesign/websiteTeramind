import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle2, 
  Menu, 
  X, 
  ArrowRight, 
  Calendar, 
  Users, 
  LayoutDashboard, 
  MessageCircle, 
  ShieldCheck, 
  FileText,
  Quote,
  MoveRight,
  Star,
  Zap,
  TrendingUp,
  Heart
} from 'lucide-react';
import AIChatBot from './components/AIChatBot';
import { PLANS, FEATURES, TARGET_AUDIENCE, TESTIMONIALS } from './constants';

// Helper component for Scroll Reveal Animation
const RevealOnScroll: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div 
      ref={ref} 
      className={`reveal ${isVisible ? 'active' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const iconMap: Record<string, React.ReactNode> = {
    Calendar: <Calendar className="w-6 h-6" />,
    Users: <Users className="w-6 h-6" />,
    LayoutDashboard: <LayoutDashboard className="w-6 h-6" />,
    MessageCircle: <MessageCircle className="w-6 h-6" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6" />,
    FileText: <FileText className="w-6 h-6" />
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 96; // 24 * 4 = 96px (height of the navbar)
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    }
  };

  return (
    <div className="min-h-screen font-sans text-[#152C2E] overflow-x-hidden bg-[#F3F0EA] relative">
      {/* Global Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#A3E635] rounded-full filter blur-[120px] opacity-5 animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#152C2E] rounded-full filter blur-[150px] opacity-5"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-dot-pattern"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-[#F3F0EA]/95 backdrop-blur-md shadow-lg border-b border-[#152C2E]/5 py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex-shrink-0 flex items-center gap-2.5 group">
              <div className="w-10 h-10 bg-[#152C2E] rounded-lg flex items-center justify-center text-[#A3E635] group-hover:bg-[#1f3f42] group-hover:scale-105 transition-all shadow-md">
                <span className="font-extrabold text-2xl font-['Inter']">T</span>
              </div>
              <span className="font-bold text-2xl tracking-tight text-[#152C2E] font-['Inter'] group-hover:text-[#152C2E]/80 transition-colors">TeraMind</span>
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8 font-medium text-2xl font-['Inter']">
              {['Recursos', 'Para Quem', 'Planos'].map((item, index) => {
                const id = item.toLowerCase().replace(' ', '-').replace('preços', 'precos').replace('planos', 'precos');
                return (
                  <a 
                    key={index} 
                    href={`#${id}`} 
                    onClick={(e) => scrollToSection(e, id)} 
                    className="relative text-[#152C2E] hover:text-[#152C2E]/70 transition-colors cursor-pointer group py-2"
                  >
                    {item}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#A3E635] transition-all duration-300 group-hover:w-full"></span>
                  </a>
                );
              })}
              <a href="#precos" onClick={(e) => scrollToSection(e, 'precos')} className="bg-[#152C2E] text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-[#1f3f42] hover:-translate-y-1 transition-all shadow-md hover:shadow-xl hover:shadow-[#152C2E]/20 ml-4 cursor-pointer active:scale-95">
                Começar Grátis
              </a>
            </div>

            <div className="lg:hidden">
              <button onClick={toggleMenu} className="text-[#152C2E] p-2 hover:bg-[#152C2E]/5 rounded-lg transition-colors active:scale-90">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-[#F3F0EA] border-b border-gray-200 absolute w-full shadow-2xl animate-[slide-down_0.3s_ease-out]">
            <div className="px-6 pt-4 pb-8 space-y-3 font-['Inter']">
              {['Recursos', 'Para Quem', 'Planos'].map((item) => {
                 const id = item.toLowerCase().replace(' ', '-').replace('preços', 'precos').replace('planos', 'precos');
                 return (
                  <a key={item} href={`#${id}`} onClick={(e) => scrollToSection(e, id)} className="block px-4 py-3 rounded-xl text-xl font-medium hover:bg-white/60 transition-colors cursor-pointer border border-transparent hover:border-gray-200/50">
                    {item}
                  </a>
                 )
              })}
              <a href="#precos" onClick={(e) => scrollToSection(e, 'precos')} className="block w-full text-center mt-6 bg-[#152C2E] text-white px-5 py-4 rounded-xl text-lg font-bold hover:bg-[#1f3f42] transition-colors cursor-pointer shadow-lg active:scale-95">
                Começar Grátis
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-36 pb-16 lg:pt-48 lg:pb-24 px-4 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto px-2 lg:px-4">
          <div className="bg-[#152C2E] rounded-[2.5rem] p-8 md:p-12 lg:p-20 relative text-white overflow-hidden shadow-2xl ring-1 ring-white/10 group">
            
            {/* Animated Background Gradients in Hero */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#A3E635] rounded-full blur-[80px] opacity-20 animate-float"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#4A9C9F] rounded-full blur-[80px] opacity-20 animate-float-delayed"></div>

            <div className="flex flex-col lg:flex-row items-center relative z-10 gap-12 lg:gap-16">
              {/* Text Content */}
              <div className="flex-1 text-center lg:text-left">
                 <RevealOnScroll>
                   <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium mb-8 text-[#A3E635] backdrop-blur-sm hover:bg-white/10 transition-colors cursor-default">
                      <Star size={14} className="mr-2 fill-[#A3E635]" />
                      ✨ A forma mais leve de gerenciar
                   </div>
                 </RevealOnScroll>
                 
                 <RevealOnScroll delay={100}>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight font-['Inter']">
                    Organize sua <br className="hidden lg:block"/>
                    <span className="text-[#A3E635] relative">
                      rotina terapêutica
                      <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#A3E635] opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                         <path d="M0 5 Q 50 15 100 5" stroke="currentColor" strokeWidth="3" fill="none"/>
                      </svg>
                    </span>
                  </h1>
                </RevealOnScroll>

                <RevealOnScroll delay={200}>
                  <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                    Gestão simples, atendimentos organizados e mais tempo para cuidar das pessoas.
                  </p>
                </RevealOnScroll>

                <RevealOnScroll delay={300}>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <a href="#precos" onClick={(e) => scrollToSection(e, 'precos')} className="px-8 py-4 bg-[#A3E635] text-[#152C2E] rounded-full font-bold text-base hover:bg-[#8FDA25] transition-all hover:scale-105 shadow-[0_0_30px_rgba(163,230,53,0.4)] flex items-center justify-center gap-2 cursor-pointer active:scale-95 group/btn">
                      Começar agora
                      <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                    <a href="#recursos" onClick={(e) => scrollToSection(e, 'recursos')} className="px-8 py-4 text-white hover:text-[#A3E635] font-semibold transition-colors flex items-center justify-center gap-2 border border-white/10 rounded-full hover:bg-white/5 cursor-pointer active:scale-95">
                      Ver demonstração
                    </a>
                  </div>
                </RevealOnScroll>
              </div>

              {/* Image Content */}
              <div className="flex-1 w-full max-w-lg lg:max-w-none relative flex justify-center lg:justify-end perspective-1000">
                {/* Wavy Line Decoration */}
                <svg className="absolute -top-12 -left-12 w-40 h-40 text-[#A3E635] opacity-30 z-0 hidden md:block animate-pulse-slow" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                   <path d="M10 50 Q 25 25 50 50 T 90 50" />
                   <path d="M10 60 Q 25 35 50 60 T 90 60" />
                   <path d="M10 70 Q 25 45 50 70 T 90 70" />
                </svg>

                <div className="relative z-10 w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] xl:aspect-square rounded-[2rem] overflow-hidden border-[6px] border-white/10 shadow-2xl max-h-[500px] group/image">
                   {/* Placeholder Image */}
                   <img 
                     src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                     alt="Terapeuta sorrindo" 
                     className="object-cover w-full h-full group-hover/image:scale-110 transition-transform duration-[2s] ease-in-out"
                   />
                   
                   {/* Floating Card 1 - Agenda */}
                   <div className="absolute bottom-6 left-6 right-6 bg-[#F3F0EA]/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-white/50 text-[#152C2E] animate-float">
                      <div className="flex items-center gap-4 mb-3">
                         <div className="w-10 h-10 rounded-full bg-[#152C2E] flex items-center justify-center text-[#A3E635] shrink-0">
                            <Calendar size={18} />
                         </div>
                         <div>
                            <div className="font-bold text-sm">Próxima Sessão</div>
                            <div className="text-xs font-medium text-gray-500">Hoje, 14:00 • Terapia Cognitiva</div>
                         </div>
                      </div>
                      <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                         <div className="h-full bg-[#152C2E] w-3/4 rounded-full animate-[shimmer_2s_infinite]"></div>
                      </div>
                   </div>

                   {/* Floating Card 2 - Status */}
                   <div className="absolute top-8 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-white/50 text-[#152C2E] animate-float-delayed flex items-center gap-2 transform rotate-2 hover:rotate-0 transition-transform cursor-default">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-xs font-bold">Agenda Aberta</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="py-20 lg:py-28 px-6 lg:px-8 relative">
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-gray-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#A3E635] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <RevealOnScroll>
            <div className="mb-16 md:text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight font-['Inter']">Recursos Incríveis</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Funcionalidades essenciais desenvolvidas para simplificar sua vida profissional e potencializar seus resultados.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, index) => {
              const isHighlighted = index === 1; 

              return (
                <RevealOnScroll key={index} delay={index * 100} className="h-full">
                  <div 
                    className={`p-8 lg:p-10 rounded-[2rem] flex flex-col justify-between transition-all duration-500 h-full group ${
                      isHighlighted 
                        ? 'bg-[#152C2E] text-white shadow-2xl hover:-translate-y-2 relative overflow-hidden' 
                        : 'bg-white text-[#152C2E] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:border-[#A3E635]/30'
                    }`}
                  >
                    {isHighlighted && (
                      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_rgba(163,230,53,0.15),_transparent_50%)]"></div>
                    )}
                    
                    <div className="flex flex-col h-full relative z-10">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${
                        isHighlighted ? 'bg-white/10 text-[#A3E635]' : 'bg-[#F3F0EA] text-[#152C2E]'
                      }`}>
                        {iconMap[feature.icon]}
                      </div>
                      <h4 className="text-2xl font-bold mb-4 group-hover:text-[#A3E635] transition-colors duration-300">{feature.title}</h4>
                      <p className={`text-base leading-relaxed mb-8 flex-grow ${isHighlighted ? 'text-gray-300' : 'text-gray-500'}`}>
                        {feature.description}
                      </p>
                      
                      <div className="mt-auto pt-4">
                        <button className={`px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all w-max ${
                          isHighlighted 
                            ? 'bg-[#A3E635] text-[#152C2E] hover:bg-[#8FDA25] hover:pl-8' 
                            : 'bg-[#F3F0EA] text-[#152C2E] hover:bg-[#152C2E] hover:text-white hover:pl-8'
                        }`}>
                          Saiba mais <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section id="para-quem" className="py-20 lg:py-28 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
           <RevealOnScroll>
             <div className="bg-white rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-500">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                   {/* Left Side: Image */}
                   <div className="relative order-2 md:order-1 group">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-[#152C2E]/5 rounded-full z-0 animate-[spin-slow_20s_linear_infinite]">
                         <div className="absolute top-0 left-1/2 w-4 h-4 bg-[#A3E635] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                      </div>
                      <div className="relative z-10 rounded-[2.5rem] overflow-hidden aspect-[3/4] shadow-2xl transform transition-transform duration-700 group-hover:scale-[1.02]">
                         <img 
                            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                            alt="Terapeuta analisando dados" 
                            className="w-full h-full object-cover"
                         />
                         
                         {/* Overlay graphic */}
                         <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <div className="flex items-center gap-3 mb-2">
                               <TrendingUp className="text-[#A3E635]" />
                               <p className="font-bold text-xl">+2.000</p>
                            </div>
                            <p className="text-sm text-gray-200">Profissionais ativos na plataforma</p>
                         </div>
                      </div>
                      
                      {/* Decorative Graphic */}
                      <div className="absolute -bottom-8 -right-8 md:-right-12 z-20 text-[#A3E635] bg-[#152C2E] p-4 rounded-full shadow-lg animate-float-delayed hover:scale-110 transition-transform">
                         <ShieldCheck size={32} />
                      </div>
                   </div>

                   {/* Right Side: Content */}
                   <div className="order-1 md:order-2">
                      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-[#152C2E] leading-tight font-['Inter']">
                         Para quem o TeraMind foi <span className="text-[#152C2E] border-b-4 border-[#A3E635] inline-block pb-1">criado?</span>
                      </h2>
                      <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                         Se você trabalha com pessoas, precisa de organização. Nossa plataforma foi desenhada especificamente para profissionais do cuidado que desejam focar no essencial: o ser humano.
                      </p>

                      <div className="space-y-4 mb-12">
                         {TARGET_AUDIENCE.slice(0, 5).map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4 group p-3 rounded-xl hover:bg-[#F3F0EA] transition-all duration-300 hover:translate-x-2 -mx-3 cursor-default">
                               <div className="w-10 h-10 rounded-full bg-[#F3F0EA] flex items-center justify-center text-[#152C2E] group-hover:bg-[#A3E635] group-hover:text-[#152C2E] transition-all shrink-0 shadow-sm">
                                  <CheckCircle2 size={18} strokeWidth={2.5} />
                               </div>
                               <span className="font-semibold text-lg text-[#152C2E]">{item}</span>
                            </div>
                         ))}
                      </div>

                      <button className="bg-[#152C2E] text-white px-10 py-4 rounded-full font-bold hover:bg-[#1f3f42] transition-colors shadow-xl shadow-[#152C2E]/10 flex items-center gap-2 group">
                         Saiba mais sobre nós <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                   </div>
                </div>
             </div>
           </RevealOnScroll>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="precos" className="py-20 lg:py-28 px-6 lg:px-8 relative overflow-hidden">
        {/* Background blobs for pricing */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-white/50 blur-3xl -z-10 rounded-t-full"></div>

        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <div className="text-center mb-16 md:mb-20">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight font-['Inter']">Planos Flexíveis</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Escolha a melhor opção para o seu momento profissional. 14 dias grátis em qualquer plano, sem compromisso.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
            {PLANS.map((plan, index) => (
              <RevealOnScroll key={index} delay={index * 150} className="h-full">
                <div 
                  className={`relative rounded-[2.5rem] p-8 lg:p-10 flex flex-col transition-all duration-300 h-full group ${
                    plan.recommended 
                      ? 'bg-[#152C2E] text-white shadow-2xl scale-105 z-10 border-2 border-[#A3E635]/20 hover:border-[#A3E635]/50' 
                      : 'bg-white text-[#152C2E] border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-2'
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 animate-bounce">
                      <div className="bg-[#A3E635] text-[#152C2E] px-4 py-1.5 rounded-bl-2xl rounded-tr-2xl text-xs font-extrabold uppercase tracking-wide shadow-sm flex items-center gap-1">
                        <Zap size={12} fill="currentColor" /> Mais Popular
                      </div>
                    </div>
                  )}
                  
                  <h4 className={`text-xl font-bold mb-3 ${plan.recommended ? 'text-gray-100' : 'text-gray-800'}`}>{plan.name}</h4>
                  <div className="flex items-baseline mb-6">
                    <span className="text-5xl font-extrabold tracking-tight">{plan.price}</span>
                    <span className={`ml-2 text-sm font-semibold ${plan.recommended ? 'text-gray-400' : 'text-gray-500'}`}>/mês</span>
                  </div>
                  <p className={`text-sm mb-8 leading-relaxed font-medium ${plan.recommended ? 'text-gray-300' : 'text-gray-500'}`}>{plan.description}</p>
                  
                  <div className="flex-1 mb-10">
                    <div className={`h-px w-full mb-8 ${plan.recommended ? 'bg-white/10' : 'bg-gray-100'}`}></div>
                    <ul className="space-y-5">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3.5 group/item">
                          <div className={`mt-0.5 p-0.5 rounded-full shrink-0 transition-colors ${
                             plan.recommended 
                               ? 'bg-[#A3E635] text-[#152C2E] group-hover/item:bg-white' 
                               : 'bg-[#E5E2DB] text-[#152C2E] group-hover/item:bg-[#152C2E] group-hover/item:text-[#A3E635]'
                          }`}>
                              <CheckCircle2 size={14} strokeWidth={3} />
                          </div>
                          <span className={`text-sm font-medium leading-tight ${plan.recommended ? 'text-gray-200' : 'text-gray-700'}`}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button onClick={(e) => { e.preventDefault(); console.log('Iniciar teste'); }} className={`w-full py-4 rounded-full font-bold transition-all text-sm uppercase tracking-wider shadow-lg active:scale-95 relative overflow-hidden ${
                    plan.recommended 
                      ? 'bg-[#A3E635] text-[#152C2E] hover:bg-[#8FDA25]' 
                      : 'bg-[#152C2E] text-white hover:bg-[#1f3f42]'
                  }`}>
                    {plan.recommended && <div className="absolute inset-0 animate-shimmer"></div>}
                    <span className="relative z-10">Começar Teste Grátis</span>
                  </button>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-28 px-6 lg:px-8 bg-white rounded-t-[4rem] shadow-[0_-20px_60px_rgba(0,0,0,0.03)] relative z-20">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight text-[#152C2E] font-['Inter']">O que dizem sobre nós</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Profissionais de diversas áreas já estão transformando a gestão de seus consultórios. Veja os resultados.
                </p>
              </div>
              <button className="hidden md:flex items-center gap-2 font-bold text-[#152C2E] border-b-2 border-[#A3E635] hover:text-[#A3E635] hover:border-[#152C2E] transition-all pb-1 group">
                Ver todos os depoimentos <MoveRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <RevealOnScroll key={index} delay={index * 100}>
                <div className="bg-[#F3F0EA] p-8 lg:p-10 rounded-[2rem] relative group hover:bg-[#152C2E] hover:text-white transition-all duration-500 shadow-sm hover:shadow-2xl hover:-translate-y-2 cursor-default overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:bg-[#A3E635]/20 transition-colors"></div>
                  
                  <Quote className="absolute top-8 right-8 text-[#152C2E]/10 group-hover:text-[#A3E635]/20 w-12 h-12 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12" />
                  <div className="flex items-center gap-4 mb-8">
                    <div className="relative">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name} 
                        className="w-16 h-16 rounded-full object-cover border-4 border-white group-hover:border-[#A3E635] transition-colors duration-300 shadow-md" 
                      />
                      <div className="absolute -bottom-1 -right-1 bg-[#A3E635] w-6 h-6 rounded-full border-2 border-white flex items-center justify-center scale-90 group-hover:scale-110 transition-transform">
                        <Heart size={10} className="fill-[#152C2E] text-[#152C2E]" />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-lg leading-tight">{testimonial.name}</div>
                      <div className="text-sm font-medium opacity-70 group-hover:text-[#A3E635] group-hover:opacity-100 transition-colors">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="italic text-lg leading-relaxed opacity-90 relative z-10 font-medium">"{testimonial.text}"</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <button className="inline-flex items-center gap-2 font-bold text-[#152C2E] border-b-2 border-[#A3E635] pb-1">
               Ver todos os depoimentos <MoveRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#F3F0EA] relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#152C2E_1px,transparent_1px)] [background-size:16px_16px]"></div>
         
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <RevealOnScroll>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#152C2E] mb-8 leading-none tracking-tight font-['Inter']">
                Simples para começar. <br className="hidden md:block"/>
                <span className="relative inline-block mt-2 md:mt-0 group cursor-default">
                  <span className="relative z-10 group-hover:text-[#152C2E] transition-colors">Poderoso para crescer.</span>
                  <svg className="absolute w-[110%] h-4 -bottom-1 -left-[5%] text-[#A3E635] group-hover:scale-105 transition-transform origin-left" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 12 100 5" stroke="currentColor" strokeWidth="12" fill="none" opacity="0.6"/>
                  </svg>
                </span>
              </h2>
              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                Junte-se a milhares de terapeutas que já simplificaram suas rotinas.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-5 mb-10">
                <a href="#precos" onClick={(e) => scrollToSection(e, 'precos')} className="px-10 py-5 bg-[#152C2E] text-white rounded-full font-bold text-lg hover:bg-[#1f3f42] transition-all shadow-xl hover:shadow-2xl shadow-[#152C2E]/20 flex items-center justify-center hover:-translate-y-1 cursor-pointer active:scale-95 group">
                  Criar conta gratuita
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <button className="px-10 py-5 bg-transparent border-2 border-[#152C2E] text-[#152C2E] rounded-full font-bold text-lg hover:bg-[#152C2E] hover:text-white transition-all flex items-center justify-center active:scale-95">
                  Falar com consultor
                </button>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-sm font-semibold text-gray-500">
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#152C2E]"/> 14 dias grátis</span>
                <span className="hidden md:block w-1 h-1 bg-gray-400 rounded-full"></span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#152C2E]"/> Sem cartão de crédito</span>
                <span className="hidden md:block w-1 h-1 bg-gray-400 rounded-full"></span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#152C2E]"/> Cancelamento fácil</span>
              </div>
            </RevealOnScroll>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#152C2E] text-white pt-24 pb-12 rounded-t-[3rem] relative overflow-hidden">
        {/* Decorative waves */}
        <div className="absolute top-0 left-0 w-full opacity-5 pointer-events-none">
           <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-32 fill-[#A3E635] animate-pulse-slow">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
           </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="lg:pr-8">
              <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3 mb-8 group w-max">
                <div className="w-10 h-10 bg-[#A3E635] rounded-xl flex items-center justify-center group-hover:bg-[#8FDA25] transition-all shadow-lg group-hover:rotate-12">
                  <span className="text-[#152C2E] font-extrabold text-xl font-['Inter']">T</span>
                </div>
                <span className="font-bold text-2xl tracking-tight text-white font-['Inter']">TeraMind</span>
              </a>
              <p className="text-gray-400 leading-relaxed mb-8 text-base">
                A tecnologia que cuida de quem cuida. Transformando consultórios em espaços organizados e altamente produtivos.
              </p>
              <div className="flex gap-4">
                 {/* Social placeholders */}
                 {['in', 'ig', 'tw', 'fb'].map((social) => (
                    <div key={social} className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-[#A3E635] hover:text-[#152C2E] hover:border-[#A3E635] hover:-translate-y-1 transition-all cursor-pointer font-bold text-sm uppercase">
                       {social}
                    </div>
                 ))}
              </div>
            </div>
            
            <div className="lg:pl-8">
              <h4 className="font-bold text-lg mb-6 text-white tracking-wide">Produto</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#recursos" onClick={(e) => scrollToSection(e, 'recursos')} className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1 cursor-pointer">Recursos</a></li>
                <li><a href="#precos" onClick={(e) => scrollToSection(e, 'precos')} className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1 cursor-pointer">Preços</a></li>
                <li><a href="#" className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1">Segurança</a></li>
                <li><a href="#" className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1">Atualizações</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white tracking-wide">Empresa</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1">Sobre nós</a></li>
                <li><a href="#" className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1">Carreiras</a></li>
                <li><a href="#" className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1">Blog</a></li>
                <li><a href="#" className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white tracking-wide">Legal</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1">Privacidade</a></li>
                <li><a href="#" className="hover:text-[#A3E635] transition-colors inline-block hover:translate-x-1">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} TeraMind. Todos os direitos reservados.</p>
            <div className="flex gap-6">
               <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
               <a href="#" className="hover:text-white transition-colors">Termos de Serviço</a>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Chatbot Overlay */}
      <AIChatBot />
    </div>
  );
};

export default App;