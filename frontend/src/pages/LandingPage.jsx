import React from 'react';
import { useTranslation } from 'react-i18next';
import { Scale, Shield, FileText, Globe } from 'lucide-react';

const Navbar = () => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'mr' : 'en';
    i18n.changeLanguage(nextLang);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Scale className="h-8 w-8 text-primary-600" />
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-800">
              LegalDesk
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">
              {t('features')}
            </a>
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-all"
            >
              <Globe className="h-4 w-4" />
              {i18n.language === 'en' ? 'मराठी' : 'English'}
            </button>
            <a 
              href="/login" 
              className="px-6 py-2.5 rounded-full bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-all shadow-lg shadow-primary-500/25"
            >
              {t('cta_login')}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { t } = useTranslation();
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-[128px]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
          {t('hero_title')}
        </h1>
        <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-12 leading-relaxed">
          {t('hero_subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
             href="/register"
             className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary-600 hover:bg-primary-700 text-white text-lg font-bold transition-all shadow-xl shadow-primary-600/30 hover:-translate-y-0.5"
          >
            {t('cta_start')}
          </a>
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border border-slate-200 text-slate-700 text-lg font-bold hover:bg-slate-50 transition-all">
            {t('contact')}
          </button>
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  const { t } = useTranslation();
  const features = [
    {
      icon: <FileText className="h-8 w-8 text-primary-600" />,
      title: t('feature_ai'),
      desc: t('feature_ai_desc')
    },
    {
      icon: <Scale className="h-8 w-8 text-primary-600" />,
      title: t('feature_case'),
      desc: t('feature_case_desc')
    },
    {
      icon: <Shield className="h-8 w-8 text-primary-600" />,
      title: t('feature_vault'),
      desc: t('feature_vault_desc')
    }
  ];

  return (
    <div id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">{t('features')}</h2>
          <div className="h-1 w-20 bg-primary-600 mx-auto rounded-full" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="p-8 bg-white rounded-3xl border border-slate-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/5 transition-all group">
              <div className="p-4 bg-primary-50 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed text-lg">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <footer className="py-12 bg-white border-t border-slate-100 text-center text-slate-500">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Scale className="h-6 w-6 text-primary-600" />
          <span className="text-xl font-bold text-slate-900">LegalDesk</span>
        </div>
        <p>© 2024 LegalDesk AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
