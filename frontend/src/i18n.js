import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "welcome": "Welcome to LegalDesk",
      "tagline": "AI-Powered Legal Document Analyzer and Case Management",
      "cta_start": "Get Started",
      "cta_login": "Login",
      "hero_title": "Modern Legal Practice Management",
      "hero_subtitle": "Streamline your law firm with automated document analysis, real-time case tracking, and secure vault storage.",
      "features": "Features",
      "feature_ai": "AI Document Analyzer",
      "feature_ai_desc": "Extract summaries, risks, and entities from legal documents automatically.",
      "feature_case": "Case Tracking",
      "feature_case_desc": "Real-time updates from eCourt API directly into your dashboard.",
      "feature_vault": "Secure Vault",
      "feature_vault_desc": "Encrypted storage for your contracts and case files.",
      "contact": "Contact Us",
      "language": "Language"
    }
  },
  mr: {
    translation: {
      "welcome": "लीगलडेस्क मध्ये आपले स्वागत आहे",
      "tagline": "AI-चालित कायदेशीर दस्तऐवज विश्लेषक आणि केस व्यवस्थापन",
      "cta_start": "सुरू करा",
      "cta_login": "लॉगिन करा",
      "hero_title": "आधुनिक कायदेशीर सराव व्यवस्थापन",
      "hero_subtitle": "स्वयंचलित दस्तऐवज विश्लेषण, रिअल-टाइम केस ट्रॅकिंग आणि सुरक्षित स्टोरेजसह तुमची लॉ फर्म सुव्यवस्थित करा.",
      "features": "वैशिष्ट्ये",
      "feature_ai": "AI दस्तऐवज विश्लेषक",
      "feature_ai_desc": "कायदेशीर दस्तऐवजांमधून सारांश, जोखीम आणि घटक स्वयंचलितपणे काढा.",
      "feature_case": "केस ट्रॅकिंग",
      "feature_case_desc": "eCourt API कडून थेट तुमच्या डॅशबोर्डवर रिअल-टाइम अपडेट्स.",
      "feature_vault": "सुरक्षित व्हॉल्ट",
      "feature_vault_desc": "तुमच्या करारासाठी आणि केस फायलींसाठी कूटबद्ध संचयन.",
      "contact": "आमच्याशी संपर्क साधा",
      "language": "भाषा"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
