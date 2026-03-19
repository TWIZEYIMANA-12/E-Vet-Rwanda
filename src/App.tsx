/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Dna, 
  AlertCircle, 
  CheckCircle, 
  MapPin, 
  Phone, 
  Menu, 
  X, 
  Globe, 
  ChevronRight, 
  ShieldCheck, 
  Clock, 
  Users,
  Upload,
  Star
} from 'lucide-react';
import { translations, Language } from './translations';

type View = 'home' | 'request' | 'register' | 'services' | 'about' | 'resources' | 'media' | 'payment';

export default function App() {
  const [lang, setLang] = useState<Language>('EN');
  const [view, setView] = useState<View>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => {
    const langs: Language[] = ['EN', 'RW', 'FR'];
    const nextIndex = (langs.indexOf(lang) + 1) % langs.length;
    setLang(langs[nextIndex]);
  };

  const Nav = () => (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isSticky ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setView('home')}
        >
          <div className="bg-emerald-600 p-2 rounded-lg">
            <Stethoscope className="text-white w-6 h-6" />
          </div>
          <span className={`font-bold text-xl tracking-tight ${isSticky ? 'text-emerald-900' : 'text-emerald-900'}`}>
            E-Vet <span className="text-emerald-600">Council</span>
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <button onClick={() => setView('home')} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">{t.nav.home}</button>
          <button onClick={() => setView('about')} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">About</button>
          <button onClick={() => setView('services')} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">{t.nav.services}</button>
          <button onClick={() => setView('resources')} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Resources</button>
          <button onClick={() => setView('media')} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Media</button>
          <button onClick={() => setView('register')} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Register</button>
          <button onClick={() => setView('payment')} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Payment</button>
          <button 
            onClick={() => setView('request')} 
            className="bg-emerald-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200"
          >
            {t.nav.request}
          </button>
          <button 
            onClick={toggleLang}
            className="flex items-center gap-1 text-gray-600 hover:text-emerald-600 border border-gray-200 px-3 py-1 rounded-md transition-all"
          >
            <Globe className="w-4 h-4" />
            <span className="text-sm font-bold">{lang}</span>
          </button>
        </div>

        <div className="lg:hidden flex items-center gap-4">
          <button onClick={toggleLang} className="text-emerald-600 font-bold">{lang}</button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-emerald-900">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-4 flex flex-col gap-2 lg:hidden border-t border-gray-100 max-h-[80vh] overflow-y-auto"
          >
            <button onClick={() => { setView('home'); setIsMenuOpen(false); }} className="text-left py-2 font-medium text-gray-700 border-b border-gray-50">Home</button>
            <button onClick={() => { setView('about'); setIsMenuOpen(false); }} className="text-left py-2 font-medium text-gray-700 border-b border-gray-50">About</button>
            <button onClick={() => { setView('services'); setIsMenuOpen(false); }} className="text-left py-2 font-medium text-gray-700 border-b border-gray-50">Services</button>
            <button onClick={() => { setView('resources'); setIsMenuOpen(false); }} className="text-left py-2 font-medium text-gray-700 border-b border-gray-50">Resources</button>
            <button onClick={() => { setView('media'); setIsMenuOpen(false); }} className="text-left py-2 font-medium text-gray-700 border-b border-gray-50">Media</button>
            <button onClick={() => { setView('register'); setIsMenuOpen(false); }} className="text-left py-2 font-medium text-gray-700 border-b border-gray-50">Register</button>
            <button onClick={() => { setView('payment'); setIsMenuOpen(false); }} className="text-left py-2 font-medium text-gray-700 border-b border-gray-50">Payment</button>
            <button 
              onClick={() => { setView('request'); setIsMenuOpen(false); }} 
              className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold text-center shadow-lg mt-2"
            >
              {t.nav.request}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );

  const Hero = () => (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-sm font-bold mb-6">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Professionals Nationwide</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-emerald-950 leading-tight mb-6">
              {t.hero.title}
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setView('request')}
                className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl hover:shadow-emerald-200 flex items-center justify-center gap-2 group"
              >
                {t.hero.ctaPrimary}
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => setView('register')}
                className="bg-white text-emerald-700 border-2 border-emerald-100 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-all flex items-center justify-center"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/vet${i}/100/100`} 
                    alt="Vet" 
                    className="w-12 h-12 rounded-full border-4 border-white shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-sm text-gray-500 font-medium">500+ Verified Vets across Rwanda</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://picsum.photos/seed/rwanda-vet/800/1000" 
                alt="Veterinary Service in Rwanda" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <Clock className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Average Response</p>
                    <p className="text-xl font-extrabold text-gray-900">45 Minutes</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-emerald-200 rounded-full blur-3xl opacity-50 -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-200 rounded-full blur-3xl opacity-50 -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );

  const QuickServices = () => (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            onClick={() => setView('request')}
            className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 hover:border-emerald-300 transition-all cursor-pointer group"
          >
            <div className="bg-emerald-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Stethoscope className="text-white w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-emerald-900 mb-2">{t.quickServices.requestVet}</h3>
            <p className="text-emerald-700/70 mb-4">General checkups, disease treatment, and consultations.</p>
            <div className="flex items-center text-emerald-600 font-bold">
              <span>Request Now</span>
              <ChevronRight className="w-5 h-5 ml-1" />
            </div>
          </div>

          <div 
            onClick={() => setView('request')}
            className="bg-blue-50 p-8 rounded-3xl border border-blue-100 hover:border-blue-300 transition-all cursor-pointer group"
          >
            <div className="bg-blue-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Dna className="text-white w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-2">{t.quickServices.requestAI}</h3>
            <p className="text-blue-700/70 mb-4">Professional artificial insemination for livestock improvement.</p>
            <div className="flex items-center text-blue-600 font-bold">
              <span>Book Service</span>
              <ChevronRight className="w-5 h-5 ml-1" />
            </div>
          </div>

          <div 
            onClick={() => setView('request')}
            className="bg-red-50 p-8 rounded-3xl border border-red-100 hover:border-red-300 transition-all cursor-pointer group"
          >
            <div className="bg-red-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform animate-pulse">
              <AlertCircle className="text-white w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-red-900 mb-2">{t.quickServices.emergency}</h3>
            <p className="text-red-700/70 mb-4">Immediate help for critical cases. Priority response guaranteed.</p>
            <div className="flex items-center text-red-600 font-bold">
              <span>Get Help Now</span>
              <ChevronRight className="w-5 h-5 ml-1" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const HowItWorks = () => (
    <section className="py-24 bg-emerald-900 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">{t.howItWorks.title}</h2>
          <p className="text-emerald-200 text-lg max-w-2xl mx-auto">Simple steps to get professional care for your animals.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-1/4 left-0 right-0 h-0.5 bg-emerald-800 -z-10"></div>
          
          {[
            { icon: <MapPin />, ...t.howItWorks.step1 },
            { icon: <Users />, ...t.howItWorks.step2 },
            { icon: <CheckCircle />, ...t.howItWorks.step3 },
          ].map((step, i) => (
            <div key={i} className="text-center flex flex-col items-center">
              <div className="bg-emerald-800 w-20 h-20 rounded-full flex items-center justify-center mb-8 border-4 border-emerald-700 shadow-2xl">
                {React.cloneElement(step.icon as React.ReactElement, { className: "w-10 h-10 text-emerald-400" })}
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-emerald-200 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Background pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full blur-3xl opacity-20 -mr-48 -mt-48"></div>
    </section>
  );

  const RequestForm = () => {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
      }, 1500);
    };

    if (submitted) {
      return (
        <div className="max-w-2xl mx-auto bg-white p-12 rounded-3xl shadow-2xl text-center">
          <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="text-emerald-600 w-12 h-12" />
          </div>
          <h2 className="text-3xl font-extrabold text-emerald-950 mb-4">{t.requestForm.success}</h2>
          <p className="text-gray-600 text-lg mb-8">{t.requestForm.responseTime}</p>
          <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 mb-8">
            <p className="text-emerald-800 font-medium">A vet will contact you shortly via SMS and Phone Call.</p>
          </div>
          <button 
            onClick={() => setView('home')}
            className="text-emerald-600 font-bold hover:underline"
          >
            Back to Home
          </button>
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100">
        <h2 className="text-3xl font-extrabold text-emerald-950 mb-8 text-center">{t.requestForm.title}</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">{t.requestForm.userType}</label>
            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="p-4 border-2 border-emerald-600 bg-emerald-50 rounded-xl text-emerald-700 font-bold">{t.requestForm.farmer}</button>
              <button type="button" className="p-4 border-2 border-gray-100 rounded-xl text-gray-500 font-bold hover:border-emerald-200">{t.requestForm.petOwner}</button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">{t.requestForm.animalType}</label>
            <select className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium">
              <option>Cow / Inka</option>
              <option>Goat / Ihene</option>
              <option>Pig / Ingurube</option>
              <option>Poultry / Inkoko</option>
              <option>Dog / Imbwa</option>
              <option>Cat / Injangwe</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">{t.requestForm.location}</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="District, Sector, Cell" 
                className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
              />
              <button 
                type="button"
                className="absolute right-2 top-2 bg-white text-emerald-600 p-2 rounded-lg shadow-sm border border-gray-100 flex items-center gap-1 text-xs font-bold"
              >
                <MapPin className="w-3 h-3" />
                {t.requestForm.detectLocation}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">{t.requestForm.problem}</label>
            <textarea 
              rows={4}
              className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
              placeholder="Symptoms, duration, etc."
            ></textarea>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-extrabold text-xl shadow-xl hover:bg-emerald-700 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading ? 'Processing...' : t.requestForm.submit}
            {!loading && <ChevronRight />}
          </button>
          
          <p className="text-center text-sm text-gray-500">
            Low connectivity? <a href="tel:*123#" className="text-emerald-600 font-bold">Dial *123#</a> for USSD service.
          </p>
        </form>
      </div>
    );
  };

  const ProviderRegistration = () => {
    return (
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-extrabold text-emerald-950 mb-6">{t.providerReg.title}</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">{t.providerReg.subtitle}</p>
          
          <ul className="space-y-4">
            {[
              "Access more clients nationwide",
              "Verified badge for trust",
              "Digital records for your patients",
              "Fast payment processing"
            ].map((benefit, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                <CheckCircle className="text-emerald-600 w-5 h-5" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
          <form className="space-y-4">
            <input type="text" placeholder={t.providerReg.name} className="w-full p-4 bg-gray-50 border-none rounded-xl" />
            <input type="text" placeholder={t.providerReg.license} className="w-full p-4 bg-gray-50 border-none rounded-xl" />
            <select className="w-full p-4 bg-gray-50 border-none rounded-xl">
              <option>{t.providerReg.specialization}</option>
              <option>Veterinarian</option>
              <option>AI Technician</option>
              <option>Clinic Owner</option>
            </select>
            <input type="text" placeholder={t.providerReg.location} className="w-full p-4 bg-gray-50 border-none rounded-xl" />
            
            <div className="border-2 border-dashed border-gray-200 p-8 rounded-xl text-center">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500 font-medium">{t.providerReg.upload}</p>
            </div>

            <button className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-emerald-700 transition-all">
              {t.providerReg.submit}
            </button>
          </form>
        </div>
      </div>
    );
  };

  const AboutView = () => (
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-4xl font-extrabold text-emerald-950 mb-12 text-center">{t.about.title}</h2>
      
      <div className="grid md:grid-cols-2 gap-12 mb-20">
        <div className="bg-emerald-50 p-10 rounded-3xl border border-emerald-100">
          <h3 className="text-2xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
            <Star className="text-emerald-600" />
            {t.about.mission}
          </h3>
          <p className="text-lg text-emerald-800 leading-relaxed">{t.about.missionText}</p>
        </div>
        <div className="bg-blue-50 p-10 rounded-3xl border border-blue-100">
          <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
            <Globe className="text-blue-600" />
            {t.about.vision}
          </h3>
          <p className="text-lg text-blue-800 leading-relaxed">{t.about.visionText}</p>
        </div>
      </div>

      <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 mb-20">
        <h3 className="text-2xl font-bold text-emerald-950 mb-8 text-center">{t.about.values}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {t.about.valuesList.map((value, i) => (
            <div key={i} className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <CheckCircle className="text-emerald-600 w-8 h-8 mx-auto mb-3" />
              <p className="font-bold text-emerald-900">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ResourcesView = () => (
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-4xl font-extrabold text-emerald-950 mb-12 text-center">{t.resources.title}</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: t.resources.laws, icon: <ShieldCheck />, count: "12 Documents" },
          { title: t.resources.policies, icon: <CheckCircle />, count: "8 Documents" },
          { title: t.resources.reports, icon: <Clock />, count: "Annual 2025" },
          { title: t.resources.publications, icon: <Upload />, count: "Latest Research" },
          { title: t.resources.exams, icon: <Stethoscope />, count: t.resources.examDesc },
        ].map((res, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-all cursor-pointer group">
            <div className="bg-emerald-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              {res.icon}
            </div>
            <h3 className="text-xl font-bold text-emerald-900 mb-2">{res.title}</h3>
            <p className="text-gray-500 text-sm mb-6">{res.count}</p>
            <div className="flex items-center text-emerald-600 font-bold text-sm">
              <span>View Documents</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const MediaView = () => (
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-4xl font-extrabold text-emerald-950 mb-12 text-center">{t.media.title}</h2>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-emerald-900 border-b-2 border-emerald-100 pb-2">Latest News</h3>
          {[
            { date: "Mar 15, 2026", title: "National Vaccination Campaign Launch", desc: "E-Vet Council announces the start of the 2026 livestock vaccination program." },
            { date: "Mar 10, 2026", title: "New Veterinary Regulations Published", desc: "Updated guidelines for veterinary clinics and pharmacies are now available." },
          ].map((news, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-emerald-200 transition-all">
              <p className="text-xs font-bold text-emerald-600 mb-2">{news.date}</p>
              <h4 className="text-lg font-bold text-gray-900 mb-2">{news.title}</h4>
              <p className="text-gray-600 text-sm">{news.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-blue-900 border-b-2 border-blue-100 pb-2">{t.media.tenders}</h3>
          <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
            <p className="text-blue-800 mb-6">{t.media.tenderDesc}</p>
            <div className="space-y-4">
              {[
                { id: "T-2026-001", title: "Supply of Veterinary Equipment", deadline: "Apr 05, 2026" },
                { id: "T-2026-002", title: "Consultancy for Digital Records", deadline: "Apr 12, 2026" },
              ].map((tender, i) => (
                <div key={i} className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
                  <div>
                    <p className="text-xs font-bold text-blue-600">{tender.id}</p>
                    <p className="font-bold text-gray-900">{tender.title}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold text-gray-400">Deadline</p>
                    <p className="text-xs font-bold text-red-600">{tender.deadline}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const PaymentView = () => {
    const [amount, setAmount] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handlePayment = (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSuccess(true);
      }, 2000);
    };

    if (success) {
      return (
        <div className="max-w-md mx-auto bg-white p-12 rounded-3xl shadow-2xl text-center">
          <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="text-emerald-600 w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-emerald-950 mb-4">Payment Initiated</h2>
          <p className="text-gray-600 mb-8">Please check your phone to confirm the Mobile Money transaction.</p>
          <button onClick={() => setSuccess(false)} className="text-emerald-600 font-bold">Make Another Payment</button>
        </div>
      );
    }

    return (
      <div className="max-w-md mx-auto bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
        <h2 className="text-3xl font-extrabold text-emerald-950 mb-4 text-center">{t.payment.title}</h2>
        <p className="text-center text-gray-600 mb-8">{t.payment.desc}</p>
        
        <form onSubmit={handlePayment} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Payment Type</label>
            <select className="w-full p-4 bg-gray-50 border-none rounded-xl font-medium">
              <option>Annual Membership Fee</option>
              <option>New Registration Fee</option>
              <option>License Renewal</option>
              <option>Examination Fee</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number (MoMo)</label>
            <input 
              type="tel" 
              placeholder="078XXXXXXX" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-4 bg-gray-50 border-none rounded-xl font-medium" 
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Amount (RWF)</label>
            <input 
              type="number" 
              placeholder="e.g. 5000" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-4 bg-gray-50 border-none rounded-xl font-medium" 
              required
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-emerald-700 transition-all disabled:opacity-50"
          >
            {loading ? 'Processing...' : t.payment.payNow}
          </button>
        </form>
      </div>
    );
  };

  const TrustSection = () => (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          <div className="text-center">
            <p className="text-4xl font-black text-emerald-600 mb-2">10k+</p>
            <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Animals Served</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-black text-emerald-600 mb-2">500+</p>
            <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Verified Vets</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-black text-emerald-600 mb-2">30</p>
            <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Districts Covered</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-black text-emerald-600 mb-2">98%</p>
            <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Success Rate</p>
          </div>
        </div>

        <h2 className="text-3xl font-extrabold text-center text-emerald-950 mb-12">{t.trust.testimonials}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Jean de Dieu", role: "Dairy Farmer, Musanze", text: "E-Vet saved my cow during a difficult birth. The vet arrived in 40 minutes!" },
            { name: "Alice Umutoni", role: "Pet Owner, Kigali", text: "So easy to book vaccinations for my dogs. The platform is very user-friendly." },
            { name: "Dr. Emmanuel", role: "Veterinarian, Huye", text: "Since joining E-Vet, I have doubled my client base and can manage my schedule better." }
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <div className="flex items-center gap-1 text-amber-500 mb-4">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-gray-700 italic mb-6">"{item.text}"</p>
              <div>
                <p className="font-bold text-emerald-900">{item.name}</p>
                <p className="text-sm text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const Footer = () => (
    <footer className="bg-emerald-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <Stethoscope className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-2xl tracking-tight">
                E-Vet <span className="text-emerald-400">Rwanda</span>
              </span>
            </div>
            <p className="text-emerald-200 max-w-md mb-8">
              Empowering Rwandan farmers and pet owners with instant access to professional veterinary care.
            </p>
            <div className="flex gap-4">
              <div className="bg-emerald-900 p-3 rounded-xl border border-emerald-800 hover:bg-emerald-800 transition-colors cursor-pointer">
                <Phone className="w-5 h-5" />
              </div>
              <div className="bg-emerald-900 p-3 rounded-xl border border-emerald-800 hover:bg-emerald-800 transition-colors cursor-pointer">
                <Globe className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-emerald-200">
              <li><button onClick={() => setView('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => setView('services')} className="hover:text-white transition-colors">Services</button></li>
              <li><button onClick={() => setView('register')} className="hover:text-white transition-colors">Register</button></li>
              <li><button onClick={() => setView('request')} className="hover:text-white transition-colors">Request Vet</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-emerald-200">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="tel:*123#" className="hover:text-white transition-colors">USSD: *123#</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-emerald-900 flex flex-col md:flex-row justify-between items-center gap-6 text-emerald-400 text-sm">
          <p>© 2026 E-Vet Rwanda. {t.footer.rights}</p>
          <div className="flex items-center gap-6">
            <span>English</span>
            <span>Kinyarwanda</span>
            <span>Français</span>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Nav />
      
      <main>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero />
              <QuickServices />
              <HowItWorks />
              <TrustSection />
            </motion.div>
          )}

          {view === 'request' && (
            <motion.div 
              key="request"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-32 pb-20 px-4 bg-emerald-50 min-h-screen"
            >
              <RequestForm />
            </motion.div>
          )}

          {view === 'register' && (
            <motion.div 
              key="register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-32 pb-20 px-4 bg-white min-h-screen"
            >
              <ProviderRegistration />
            </motion.div>
          )}

          {view === 'services' && (
            <motion.div 
              key="services"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-32 pb-20 px-4"
            >
              <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-extrabold text-emerald-950 mb-12 text-center">Our Services</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    { title: "Veterinary Consultation", desc: "On-site or remote diagnosis and treatment plans for all animals.", icon: <Stethoscope /> },
                    { title: "Artificial Insemination", desc: "High-quality genetics to improve your livestock productivity.", icon: <Dna /> },
                    { title: "Animal Health Advice", desc: "Expert guidance on nutrition, housing, and disease prevention.", icon: <ShieldCheck /> },
                    { title: "Emergency Response", desc: "24/7 ugent care for critical injuries or sudden illnesses.", icon: <AlertCircle /> },
                    { title: "Vaccination Programs", desc: "Scheduled immunizations to protect your herd or pets.", icon: <CheckCircle /> },
                    { title: "Medication Access", desc: "Direct connection to verified pharmacies for prescribed drugs.", icon: <MapPin /> }
                  ].map((s, i) => (
                    <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-all">
                      <div className="bg-emerald-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-emerald-600">
                        {s.icon}
                      </div>
                      <h3 className="text-xl font-bold text-emerald-900 mb-3">{s.title}</h3>
                      <p className="text-gray-600 mb-6">{s.desc}</p>
                      <button 
                        onClick={() => setView('request')}
                        className="text-emerald-600 font-bold flex items-center gap-1 hover:gap-2 transition-all"
                      >
                        Request Service <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'about' && (
            <motion.div 
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-32 pb-20 px-4 bg-white min-h-screen"
            >
              <AboutView />
            </motion.div>
          )}

          {view === 'resources' && (
            <motion.div 
              key="resources"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-32 pb-20 px-4 bg-emerald-50 min-h-screen"
            >
              <ResourcesView />
            </motion.div>
          )}

          {view === 'media' && (
            <motion.div 
              key="media"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-32 pb-20 px-4 bg-white min-h-screen"
            >
              <MediaView />
            </motion.div>
          )}

          {view === 'payment' && (
            <motion.div 
              key="payment"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="pt-32 pb-20 px-4 bg-emerald-50 min-h-screen"
            >
              <PaymentView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button 
          onClick={() => setView('request')}
          className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg shadow-2xl flex items-center justify-center gap-2"
        >
          <Stethoscope className="w-5 h-5" />
          {t.nav.request}
        </button>
      </div>
    </div>
  );
}
