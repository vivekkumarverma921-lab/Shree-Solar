import React, { useState, useEffect } from "react";
import Logo from "./components/Logo";
import SolarCalculator from "./components/SolarCalculator";
import AdvisorChat from "./components/AdvisorChat";
import FloatingButtons from "./components/FloatingButtons";
import CtaSection from "./components/CtaSection";
import TallyBooking from "./components/TallyBooking";
import { 
  Sun, 
  Zap, 
  Award, 
  FileText, 
  CheckCircle2, 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  UserCheck, 
  ShieldCheck, 
  Check, 
  ChevronRight, 
  Sparkles, 
  Clock, 
  ArrowUpRight, 
  Settings, 
  X, 
  FileSpreadsheet,
  ThumbsUp,
  MessageSquareDiff
} from "lucide-react";
import { ConsultationRequest, SolarPackage, Review } from "./types";

export default function App() {
  const [language, setLanguage] = useState<'en' | 'hi'>('hi');
  const [adminOpen, setAdminOpen] = useState(false);
  
  // Dynamic business details (Rajendra ji can modify these via settings desk)
  const [contactPhone, setContactPhone] = useState("+91 9166140852");
  const [contactWhatsapp, setContactWhatsapp] = useState("+91 9166140852");
  const [contactEmail, setContactEmail] = useState("shreesolarsolutionn@outlook.com");

  // Load custom persisted merchant contact credentials from localStorage if present
  useEffect(() => {
    const savedPhone = localStorage.getItem("shree_solar_phone");
    const savedWhatsapp = localStorage.getItem("shree_solar_whatsapp");
    const savedEmail = localStorage.getItem("shree_solar_email");
    if (savedPhone) setContactPhone(savedPhone);
    if (savedWhatsapp) setContactWhatsapp(savedWhatsapp);
    if (savedEmail) setContactEmail(savedEmail);
  }, []);

  const handleUpdateContactDetails = (phone: string, whatsapp: string, email: string) => {
    setContactPhone(phone);
    setContactWhatsapp(whatsapp);
    setContactEmail(email);
    localStorage.setItem("shree_solar_phone", phone);
    localStorage.setItem("shree_solar_whatsapp", whatsapp);
    localStorage.setItem("shree_solar_email", email);
    setAdminOpen(false);
  };

  // Lead State & History Tracker (useful for client session simulation)
  const [leads, setLeads] = useState<ConsultationRequest[]>([]);
  const [leadForm, setLeadForm] = useState({
    name: "",
    phone: "",
    location: "Nohar",
    billAmount: 3000,
    roofArea: 300,
    recommendedKw: 3
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Pre-load default reviews from client spec
  const [clientReviews, setClientReviews] = useState<Review[]>([
    {
      name: "Mukesh Sharma",
      location: "Nohar (Krishi Mandi Road)",
      rating: 5,
      review: "Mera 3KW solar system Shree Solar Solution ne install kiya hai. Poora installation bahut smooth aur fast raha. Subsidy ke paper work mein Rajendra ji ne poori help ki. Shandaar team!",
      date: "May 25, 2026"
    },
    {
      name: "Sunita Devi",
      location: "Bhadra (Ward 12)",
      rating: 5,
      review: "Bijli ka bill jo ₹3500 aata tha ab sirf safety meter charges ₹150 aata hai! Subsidies account mein 25 din mein aa gyi thi. Trustworthy service.",
      date: "April 18, 2026"
    }
  ]);

  // Load leads history on mount
  useEffect(() => {
    const savedLeads = localStorage.getItem("shree_solar_leads");
    if (savedLeads) {
      try {
        setLeads(JSON.parse(savedLeads));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Update form values if calculator provides a recommendation
  const handleCalculatorRecommendation = (capacity: number, savings: number, netCost: number) => {
    setLeadForm((prev) => ({
      ...prev,
      recommendedKw: capacity,
      billAmount: prev.billAmount || 3000,
    }));
    
    // Smooth scroll down to Lead capture portal
    const targetEl = document.getElementById("book-free-site-visit");
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone) {
      alert("Kripya apna Naam aur Mobile number enter karein!");
      return;
    }

    const newRequest: ConsultationRequest = {
      id: Math.random().toString(),
      name: leadForm.name,
      phone: leadForm.phone,
      location: leadForm.location,
      billAmount: leadForm.billAmount,
      roofArea: leadForm.roofArea,
      recommendedKw: leadForm.recommendedKw,
      status: 'pending',
      createdAt: new Date().toLocaleString()
    };

    const updatedLeads = [newRequest, ...leads];
    setLeads(updatedLeads);
    localStorage.setItem("shree_solar_leads", JSON.stringify(updatedLeads));
    
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      // Reset text inputs but keep defaults
      setLeadForm(prev => ({ ...prev, name: "", phone: "" }));
    }, 6000);
  };

  // Pre-formatted Whatsapp link creator
  const getWhatsappLink = (messageText: string) => {
    const cleanNumber = contactWhatsapp.replace(/[^\d]/g, "");
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(messageText)}`;
  };

  const handleScrollToBooking = () => {
    const target = document.getElementById("book-free-site-visit");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Translations dictionary for full Rajasthan bilingual appeal
  const t = {
    hi: {
      navHome: "होम",
      navCalculator: "कैलकुलेटर",
      navPackages: "सोलर पैकेजेस",
      navAI: "AI एडवाइजर",
      navFounder: "फाउंडर मैसेज",
      navReviews: "ग्राहकों के विचार",
      heroHeadline: "Nohar और Bhadra का सबसे भरोसेमंद सोलर पार्टनर",
      heroSubheadline: "3KW और 5KW रूफटॉप सोलर इंस्टॉलेशन | ₹78,000 सरकारी सब्सिडी सहायता | बिना किसी झंझट के पेपरवर्क",
      callCTA: "कॉल करें",
      whatsappCTA: "व्हाट्सएप करें",
      trustHeader: "Shree Solar पर लोगों का अटूट भरोसा क्यों?",
      trust1Title: "100% पारदर्शी दाम",
      trust1Desc: "कोई छिपी हुई कॉस्ट नहीं। पेपरवर्क से लेकर लगाने तक हर खर्च की लिखित जानकारी।",
      trust2Title: "पीएम सूर्य घर सब्सिडी",
      trust2Desc: "₹78,000 की सब्सिडी सीधे आपके बैंक खाते में सुरक्षित ट्रांसफर करने में पूर्ण सहायता।",
      trust3Title: "लाइफटाइम सर्विस सपोर्ट",
      trust3Desc: "25 साल की पैनल वारंटी और लोकल नोहर-भादरा टीम द्वारा 24 घंटे में ऑन-साइट टेक्निकल सपोर्ट।",
      trust4Desc: "राजेंद्र निमीवाल की देखरेख में सर्टिफाइड इंजीनियर्स द्वारा परफेक्ट और सेफ फिटिंग।",
      benefitTitle: "सोलर क्यों लगाएं? (Solar Kya Hai?)",
      benefitSub: "सूरज की रोशनी से मुफ्त बिजली बनाकर बचाइए अपनी गाढ़ी कमाई!",
      benefit1: "लगभग जीरो बिजली बिल (Bijli Bill Kam)",
      benefit2: "25+ वर्षों की निश्चित परफॉरमेंस",
      benefit3: "पर्यावरण सुरक्षा (Eco Friendly)",
      benefit4: "मकान/प्रॉपर्टी की वैल्यू में बढ़ोतरी",
      founderTitle: "फाउंडर का संदेश",
      activeAreas: "सक्रिय सेवा क्षेत्र:",
      packagesTitle: "हमारे सर्वश्रेष्ठ सोलर पैकेजेस",
      packagesSub: "राजस्थान के मध्यम और बड़े परिवारों के लिए अनुकूलित ऑफर्स"
    },
    en: {
      navHome: "Home",
      navCalculator: "Calculator",
      navPackages: "Solar Packages",
      navAI: "AI Advisor",
      navFounder: "Founder Mission",
      navReviews: "Reviews",
      heroHeadline: "Nohar's Trusted Rooftop Solar Installer",
      heroSubheadline: "3KW & 5KW Premium Systems | Complete PM Surya Ghar Government Subsidy Assistance",
      callCTA: "Call Now",
      whatsappCTA: "WhatsApp Now",
      trustHeader: "Why Rajasthan Trusts Shree Solar Solution?",
      trust1Title: "Transparent Pricing",
      trust1Desc: "Zero hidden charges. Itemized transparency in setup, cabling, structure, and net meters.",
      trust2Title: "Subsidy Assistance",
      trust2Desc: "Up to ₹78,000 directly into your bank account via smooth PM Surya Ghar paper processing.",
      trust3Title: "After-Sales Support",
      trust3Desc: "25+ Years performance promise with instant local maintenance & on-site technical inspection.",
      trust4Desc: "Skilled high-safety layout installation approved by qualified electrical engineers.",
      benefitTitle: "What is Solar Energy?",
      benefitSub: "Clean, free rooftop generation to shield your household from rising electricity costs.",
      benefit1: "Reduce Bill to Minimum (Bijli Bill Kam)",
      benefit2: "25+ Years Verified Panel Output",
      benefit3: "Zero Carbon Emissions (Eco Friendly)",
      benefit4: "Property Resale Value Boost",
      founderTitle: "Founder's Message",
      activeAreas: "Our Service Areas:",
      packagesTitle: "Pre-Configured Solar Packages",
      packagesSub: "Perfect fits for small families & larger households with moderate or heavy appliance needs"
    }
  }[language];

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans selection:bg-[#F57C00] selection:text-white" id="main-application-frame">
      {/* Dynamic Top Announcement Ribbon */}
      <div className="bg-gradient-to-r from-[#0D47A1] via-[#1565C0] to-[#4CAF50] text-white text-xs font-bold py-2.5 px-4 text-center flex justify-between items-center gap-4 flex-wrap shadow-inner">
        <div className="flex items-center gap-2 mx-auto">
          <Award className="w-4 h-4 text-[#FFC107] animate-bounce" />
          <span>⚡ <strong>PM Surya Ghar Muft Bijli Yojana:</strong> Get Subsidy Up to ₹78,000 on 3kW Systems! ⚡</span>
        </div>
        <div className="flex items-center gap-4 text-[11px] mx-auto md:mx-0">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#FFC107]" />
            Nohar • Bhadra • Rawatsar • Taranagar
          </span>
          <button 
            type="button"
            onClick={() => setLanguage(lang => lang === 'hi' ? 'en' : 'hi')}
            className="bg-white/15 hover:bg-white/25 active:bg-white/30 text-white font-black px-2.5 py-0.5 rounded border border-white/20 transition-all text-xs cursor-pointer tracking-wider"
          >
            {language === 'hi' ? 'ENGLISH 🇺🇸' : 'हिंदी 🇮🇳'}
          </button>
        </div>
      </div>

      {/* Main Navigation bar */}
      <nav className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-100 z-40 transition-all shadow-sm" id="shree-solar-navbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
          <Logo showTagline={true} size="md" />

          {/* Quick links header */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-bold text-gray-600">
            <a href="#about-section" className="hover:text-[#0D47A1] transition-colors">{t.navHome}</a>
            <a href="#calculator-section" className="hover:text-[#0D47A1] transition-colors">{t.navCalculator}</a>
            <a href="#packages-section" className="hover:text-[#0D47A1] transition-colors">{t.navPackages}</a>
            <a href="#ai-section" className="hover:text-[#0D47A1] transition-colors text-orange-600 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              {t.navAI}
            </a>
            <a href="#founder-section" className="hover:text-[#0D47A1] transition-colors">{t.navFounder}</a>
            <a href="#reviews-section" className="hover:text-[#0D47A1] transition-colors">{t.navReviews}</a>
          </div>

          <div className="flex items-center gap-2">
            {/* Owner Settings Portal trigger */}
            <button
              type="button"
              onClick={() => setAdminOpen(!adminOpen)}
              title="Merchant Update Contact Coordinates"
              className="p-2 text-gray-400 hover:text-[#0D47A1] bg-gray-50 border border-gray-100 hover:border-blue-100 rounded-lg transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Dynamic Consultation Call Quick Link */}
            <a 
              href={`tel:${contactPhone}`}
              className="bg-[#0D47A1] text-white hover:bg-[#1565C0] font-black py-2 px-4 rounded-xl text-xs md:text-sm flex items-center gap-1.5 transition-all shadow hover:shadow-md cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              <span className="hidden md:inline">{t.callCTA}</span>
              <span className="font-mono text-xs text-blue-100">{contactPhone}</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Persistent Dynamic Merchant Dashboard Console Drawer (if adminOpen is true) */}
      {adminOpen && (
        <div className="bg-blue-50 border-b border-blue-150 p-6 transition-all" id="owner-settings-drawer">
          <div className="max-w-3xl mx-auto bg-white rounded-xl border border-blue-200/60 p-5 shadow-lg relative">
            <button 
              type="button"
              onClick={() => setAdminOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 mb-3">
              <Settings className="w-5 h-5 text-[#0D47A1]" />
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">
                Founder Contact Setting Desk (Rajendra Nimiwal Admin)
              </h3>
            </div>
            <p className="text-gray-500 text-xs mb-4 leading-relaxed">
              Updating these inputs modifies all phone call, WhatsApp messaging, and technical inquiry targets across the website instantly. Values are saved to local memory safely.
            </p>
            <form onSubmit={(e) => {
              e.preventDefault();
              const f = e.currentTarget;
              handleUpdateContactDetails(
                (f.elements.namedItem("adminPhone") as HTMLInputElement).value,
                (f.elements.namedItem("adminWhatsapp") as HTMLInputElement).value,
                (f.elements.namedItem("adminEmail") as HTMLInputElement).value
              );
            }} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Owner Contact Phone</label>
                <input 
                  type="text" 
                  name="adminPhone" 
                  defaultValue={contactPhone} 
                  required
                  className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">WhatsApp Mobile No.</label>
                <input 
                  type="text" 
                  name="adminWhatsapp" 
                  defaultValue={contactWhatsapp} 
                  required
                  className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Company Email Coordinate</label>
                <input 
                  type="email" 
                  name="adminEmail" 
                  defaultValue={contactEmail} 
                  required
                  className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 font-mono"
                />
              </div>
              <div className="md:col-span-3 flex justify-end gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setAdminOpen(false)} 
                  className="px-4 py-2 text-xs font-bold text-gray-500 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 text-xs font-black text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-sm"
                >
                  Save & Update All Coordinations
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#e1f5fe]/45 via-white to-slate-50 py-12 md:py-20 px-4" id="about-section">
        {/* Background ambient solar circle */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute left-10 bottom-10 w-60 h-60 bg-green-50/40 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Info card */}
          <div className="lg:col-span-7 space-y-6">
            {/* Locality trust label */}
            <div className="inline-flex items-center gap-2 bg-[#F57C00]/10 text-[#F57C00] font-black text-xs px-3.5 py-1.5 rounded-full uppercase tracking-widest">
              <Sun className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '40s' }} />
              Nohar • Bhadra • Rawatsar • Taranagar
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
              {language === 'hi' ? (
                <>
                  नोहर का सबसे भरोसेमंद <span className="text-[#0D47A1]">रूफटॉप सोलर</span> पार्टनर
                </>
              ) : (
                <>
                  Nohar's Trusted <span className="text-[#0D47A1]">Rooftop Solar</span> Partner
                </>
              )}
            </h1>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl font-medium">
              {t.heroSubheadline}
            </p>

            {/* Quick trust bullet checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 pt-1 font-sans">
              <div className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#4CAF50] shrink-0" />
                <span>₹78,000 Direct Bank Subsidy Help</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#4CAF50] shrink-0" />
                <span>25+ Years performance warranty</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#4CAF50] shrink-0" />
                <span>Zero hassle on-site physical survey</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#4CAF50] shrink-0" />
                <span>Professional turnkey engineering fit</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a 
                href={`tel:${contactPhone}`} 
                className="bg-[#0D47A1] hover:bg-[#1565C0] text-white font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer text-center group"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>{t.callCTA} ({contactPhone})</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a 
                href={getWhatsappLink("Ram Ram ji, mujhe mere ghar ke liye solar panel installation aur sarkari subsidy ke baare mein jankari chahiye.")} 
                target="_blank" 
                rel="noreferrer"
                className="bg-[#4CAF50] hover:bg-emerald-600 text-white font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer text-center"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{language === 'hi' ? 'व्हाट्सएप पर बात करें' : 'WhatsApp Now'}</span>
              </a>
            </div>

            {/* active areas tag cloud */}
            <div className="pt-4 border-t border-gray-100 flex items-center gap-2 flex-wrap">
              <span className="text-xs font-extrabold uppercase text-gray-400 tracking-wider">
                {t.activeAreas}
              </span>
              {["Nohar (नोहर)", "Bhadra (भादरा)", "Rawatsar (रावतसर)", "Taranagar (तारानगर)"].map((areaName) => (
                <span key={areaName} className="text-xs font-bold bg-white text-gray-700 border border-gray-200 px-3 py-1 rounded-full shadow-sm">
                  📍 {areaName}
                </span>
              ))}
            </div>
          </div>

          {/* Hero Right Media Graphic Container */}
          <div className="lg:col-span-5 relative">
            <div className="bg-gradient-to-tr from-orange-500 to-amber-400 p-1.5 rounded-3xl shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-300 rounded-full blur-2xl opacity-60"></div>
              {/* Custom High Polished UI Graphic Illustrating Solar Benefits */}
              <div className="bg-white rounded-[20px] p-6 text-gray-800 space-y-6">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Sun className="w-5 h-5 text-[#F57C00] animate-spin-slow" />
                    <span className="font-extrabold text-[#0D47A1] text-sm">Shree Solar Dashboard</span>
                  </div>
                  <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Approved Installers</span>
                </div>

                {/* Simulated ROI Graph metrics */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                      <span>Bijli Bill Kam</span>
                      <span className="text-[#4CAF50] font-black">-90% Monthly Outgoings</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-[#4CAF50] h-full rounded-full w-[90%]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                      <span>Government Subsidy Assistance</span>
                      <span className="text-[#0D47A1] font-black">₹78,000 Maximum Capping</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-[#0D47A1] h-full rounded-full w-[80%]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                      <span>Panel Lifetime Guarantee</span>
                      <span className="text-orange-500 font-extrabold">25 Years Safe Operation</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-[#F57C00] h-full rounded-full w-[100%]"></div>
                    </div>
                  </div>
                </div>

                {/* Dynamic Quote Callout */}
                <div className="bg-slate-50 p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0 animate-ping"></div>
                  <p className="text-xs text-gray-600 leading-relaxed font-semibold">
                    &ldquo;Humare pass <strong>TATA</strong>, <strong>Waaree</strong> aur high efficiency <strong>Mono PERC Dual glass panels</strong> available hain jo Rajasthan ki tez dhoop mein sabse behtreen performance dete hain.&rdquo; <br/>
                    <span className="block mt-1 text-[#0D47A1] font-extrabold text-[10px] uppercase font-mono tracking-wider">— Technical Supervisor</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Factors Grid */}
      <section className="bg-white py-16 px-4 border-y border-gray-100" id="trustbox-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight leading-snug">
              {t.trustHeader}
            </h2>
            <p className="text-gray-500 text-sm md:text-base mt-2 font-medium">
              {language === 'hi'
                ? "बिना किसी धोखे या छुपे चार्ज के, श्री सोलर सॉल्यूशन लेकर आया है शत-प्रतिशत निष्पक्षता।"
                : "No hidden charges, zero paperwork friction. We maintain absolute transparency for our customers."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Trust factor 1 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100/80 hover:shadow-md transition-shadow relative">
              <span className="absolute top-4 right-4 text-3xl opacity-10">💰</span>
              <h3 className="text-lg font-extrabold text-[#0D47A1] mb-2">{t.trust1Title}</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed font-medium">
                {t.trust1Desc}
              </p>
            </div>

            {/* Trust factor 2 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100/80 hover:shadow-md transition-shadow relative">
              <span className="absolute top-4 right-4 text-3xl opacity-10">🏛️</span>
              <h3 className="text-lg font-extrabold text-[#4CAF50] mb-2">{t.trust2Title}</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed font-medium">
                {t.trust2Desc}
              </p>
            </div>

            {/* Trust factor 3 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100/80 hover:shadow-md transition-shadow relative">
              <span className="absolute top-4 right-4 text-3xl opacity-10">🛠️</span>
              <h3 className="text-lg font-extrabold text-[#F57C00] mb-2">{t.trust3Title}</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed font-medium">
                {t.trust3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Solar Advisor & Calculator Workspace split */}
      <section className="py-16 px-4 bg-slate-50/50" id="calculator-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[#0D47A1] text-xs font-black uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full">
              Solar Estimation Tools
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-gray-950 mt-3 tracking-tight">
              {language === 'hi' ? 'खर्च, सब्सिडी और बचत का आकलन करें' : 'Calculate Your Solar Benefits'}
            </h2>
            <p className="text-gray-500 text-sm md:text-base mt-2 font-medium">
              {language === 'hi' 
                ? "नीचे दिए गए कैलकुलेटर में अपना मासिक बिल डालें और देखें कि आपके छत के लिए कौन सा सिस्टम परफेक्ट रहेगा।"
                : "A customized estimation engine configured specifically tailored for Rajasthan utilities."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Solar Calculator taking 7 columns on desktops */}
            <div className="lg:col-span-7">
              <SolarCalculator onSelectRecommendation={handleCalculatorRecommendation} />
            </div>

            {/* AI Advisor Chat taking 5 columns */}
            <div className="lg:col-span-5" id="ai-section">
              <AdvisorChat />
            </div>
          </div>
        </div>
      </section>

      {/* Package configuration Cards */}
      <section className="bg-white py-16 px-4 border-y border-gray-100" id="packages-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#F57C00] text-xs font-black uppercase tracking-widest bg-orange-50 px-3.5 py-1 rounded-full">
              Optimized Packages
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mt-2 tracking-tight">
              {t.packagesTitle}
            </h2>
            <p className="text-gray-500 text-sm md:text-base mt-1.5 font-medium">
              {t.packagesSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* 3KW Solar System Card */}
            <div className="bg-white rounded-2xl border-2 border-gray-150 hover:border-[#0D47A1] p-6 md:p-8 transition-all flex flex-col justify-between shadow-md relative group">
              <div className="absolute top-4 right-4 bg-orange-100 text-orange-700 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                Most Popular
              </div>
              
              <div>
                <span className="text-xs text-gray-400 font-extrabold uppercase tracking-widest block mb-1">Recommended Configuration</span>
                <h3 className="text-2xl font-black text-gray-900 mb-2">3KW Rooftop Solar</h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-6 font-medium">
                  Ideal for typical household needs, supporting a 2 BHK standard home with moderate cooling requirements.
                </p>

                {/* Features Checklist */}
                <div className="space-y-3.5 mb-8">
                  <div className="flex items-center gap-2.5 text-xs text-gray-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3]" />
                    <span>300+ Units/Month Generation</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3]" />
                    <span>Govt Subsidy Support</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3]" />
                    <span>Professional Installation</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3]" />
                    <span>Net Metering Assistance</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-orange-600 font-extrabold bg-orange-50/50 p-2.5 rounded-lg">
                    <Check className="w-4 h-4 text-orange-500 shrink-0 stroke-[3]" />
                    <span>5 Year Service Support</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-150 pt-5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Subsidy Eligible</span>
                  <span className="text-sm font-black text-[#0D47A1] font-mono">PM Surya Ghar Yojana</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLeadForm(prev => ({ ...prev, recommendedKw: 3, roofArea: 300 }));
                    const target = document.getElementById("book-free-site-visit");
                    target?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-[#0D47A1] hover:bg-[#1565C0] text-white font-extrabold text-xs px-5 py-3 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer border-none"
                >
                  Book Free Site Visit
                </button>
              </div>
            </div>

            {/* 5KW Solar System Card */}
            <div className="bg-white rounded-2xl border-2 border-gray-150 hover:border-[#4CAF50] p-6 md:p-8 transition-all flex flex-col justify-between shadow-md relative group">
              <div className="absolute top-4 right-4 bg-green-100 text-[#4CAF50] text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                Heavy Load Ready
              </div>

              <div>
                <span className="text-xs text-gray-400 font-extrabold uppercase tracking-widest block mb-1">Recommended Configuration</span>
                <h3 className="text-2xl font-black text-gray-900 mb-2">5KW Rooftop Solar</h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-6 font-medium">
                  Perfect for larger families, luxury homes, and micro commercial shops requiring continuous heavy load usage.
                </p>

                {/* Features Checklist */}
                <div className="space-y-3.5 mb-8">
                  <div className="flex items-center gap-2.5 text-xs text-gray-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3]" />
                    <span>600+ Units/Month Generation</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3]" />
                    <span>Govt Subsidy Support</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3]" />
                    <span>Premium Installation</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700 font-bold">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[3]" />
                    <span>Net Metering Assistance</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-green-700 font-extrabold bg-green-50 p-2.5 rounded-lg">
                    <Check className="w-4 h-4 text-green-500 shrink-0 stroke-[3]" />
                    <span>After Installation Support</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-150 pt-5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Subsidy Eligible</span>
                  <span className="text-sm font-black text-[#4CAF50] font-mono">PM Surya Ghar Yojana</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLeadForm(prev => ({ ...prev, recommendedKw: 5, roofArea: 500 }));
                    const target = document.getElementById("book-free-site-visit");
                    target?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-[#0F9D58] hover:bg-[#0c864a] text-white font-extrabold text-xs px-5 py-3 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer border-none"
                >
                  Book Free Site Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solar Benefits and Educational Video Mock Segment */}
      <section className="bg-slate-50 py-16 px-4" id="educational-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left explanation */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#0D47A1] text-xs font-black uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full">
                Solar Benefits (Solar Kya Hai?)
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-gray-950 tracking-tight">
                {t.benefitTitle}
              </h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed font-semibold">
                {t.benefitSub}
              </p>

              <div className="space-y-4">
                {[
                  { title: t.benefit1, icon: "📉", desc: "Installs directly reduce domestic utility grid dependence by up to 90%. Keep massive profits inside your pocket!" },
                  { title: t.benefit2, icon: "⌛", desc: "Solar panels are engineered to last more than 2.5 decades with minimal output decay. Real investment security." },
                  { title: t.benefit3, icon: "🌱", desc: "No noise, zero dynamic carbon emissions. Power your split ACs cleanly using 100% renewable solar rays." },
                  { title: t.benefit4, icon: "🏠", desc: "Turnkey rooftop setups boost local municipal villa resale desirability and add certified green equity." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-150-100 shadow-sm">
                    <span className="text-2xl shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <h4 className="text-sm md:text-base font-extrabold text-gray-900">{item.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5 leading-normal">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Informational Interactive Guide Desk */}
            <div className="lg:col-span-6">
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-xl space-y-6">
                <h3 className="text-lg md:text-xl font-black text-[#0D47A1] tracking-tight">
                  PM Surya Ghar Scheme Checklist
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                  Sarkari register-portal par apply karne ke liye kya zarurat hai? Complete requirements for subsidy application in Rajasthan:
                </p>

                <div className="space-y-3.5" id="scheme-checklist-gui">
                  {[
                    "Active residential domestic electricity bill in your name",
                    "Aadhar Card linked to your active registered cellular number",
                    "Valid bank savings account details for subsidy credit transfer",
                    "Available clear layout shadow-free concrete/steel roofing space (Minimum 100 Sq Ft)",
                    "Sanctioned connection load document corresponding to panel capacity"
                  ].map((checkItem, checkIdx) => (
                    <div key={checkIdx} className="flex gap-3 items-center">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-xs md:text-sm text-gray-700 font-bold leading-relaxed">{checkItem}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-amber-50 rounded-xl border border-amber-100 p-4 flex gap-3 text-xs leading-relaxed text-amber-800">
                  <span className="text-lg shrink-0">⚠️</span>
                  <div>
                    <strong>Note for Subsidies:</strong> Bank credits are directly triggered only post municipal engineer inspection, safety earthing checks, and successful bidirectional smart Net-Meter physical integration. Shree Solar provides complete end-to-end paperwork processing!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Message Section */}
      <section className="bg-white py-16 px-4 border-b border-gray-100" id="founder-section">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="relative inline-block">
            <div className="w-20 h-20 bg-[#F57C00] rounded-full mx-auto flex items-center justify-center text-white text-3xl font-black shadow-lg">
              RN
            </div>
            <div className="absolute -bottom-1 -right-1 bg-green-500 text-white p-1 rounded-full text-xs shadow" title="Verified Installer Admin">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-gray-950 tracking-tight">
            Rajendra Nimiwal
          </h2>
          <span className="text-[#0D47A1] text-xs font-black uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full block w-max mx-auto">
            Founder - Shri Solar Solution
          </span>

          <blockquote className="text-gray-700 italic text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-sans px-4 border-l-4 border-[#F57C00] ml-9 inline-block">
            &ldquo;Our mission is to provide trusted, premium, and 100% transparent rooftop solar solutions to every household across Nohar, Bhadra, Rawatsar, and Taranagar. We guide you from basic unit load estimations up to final yojana bank credits so you face zero friction.&rdquo;
          </blockquote>

          <div className="flex justify-center gap-3 pt-2">
            <a 
              href={`tel:${contactPhone}`} 
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-black px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              Direct Call Founder
            </a>
            <a 
              href={getWhatsappLink("Ram Ram ji Rajendra Ji, main Shree Solar platform se nishulk site survey book karna chahta hoon.")} 
              target="_blank" 
              rel="noreferrer"
              className="bg-[#4CAF50]/10 hover:bg-[#4CAF50]/20 text-[#4CAF50] font-black px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              WhatsApp Message
            </a>
          </div>
        </div>
      </section>

      {/* High-Polished Call to Action Section */}
      <CtaSection 
        onPrimaryClick={handleScrollToBooking} 
        phoneLink={`tel:${contactPhone}`} 
      />

      {/* Client reviews details */}
      <section className="bg-slate-50 py-16 px-4 border-b border-gray-150" id="reviews-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[#4CAF50] text-xs font-black uppercase tracking-widest bg-green-50 px-3.5 py-1 rounded-full">
              Verified Customers
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 mt-2 tracking-tight">
              Shree Solar Customers Say (हमारे ग्राहक)
            </h2>
            <p className="text-gray-500 text-sm md:text-base mt-2 font-medium">
              Real solar setup stories from Nohar & Bhadra areas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto" id="user-reviews-deck">
            {clientReviews.map((rev, idx) => (
              <div key={idx} className="bg-white p-6 md:p-8 rounded-2xl border border-gray-150 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <h4 className="text-sm md:text-base font-black text-gray-900">{rev.name}</h4>
                      <span className="text-[11px] text-gray-500 font-bold block">📍 Location: {rev.location}</span>
                    </div>
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, starIdx) => (
                        <span key={starIdx} className="text-lg">★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium italic">
                    &ldquo;{rev.review}&rdquo;
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-3 mt-4 text-[10px] text-gray-400 flex justify-between">
                  <span>📅 Published: {rev.date || "June 2026"}</span>
                  <span className="text-emerald-600 font-extrabold font-mono flex items-center gap-1">✔ Verified Installation</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tally Free Site Visit Embed Section */}
      <TallyBooking contactPhone={contactPhone} contactEmail={contactEmail} />

      {/* Full Size High Contrast Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 shadow-inner" id="footer-frame">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <Logo showTagline={false} size="md" className="bg-white/5 p-2 rounded-xl border border-white/10" />
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm mt-3 font-semibold">
              Shri Solar Solution provides engineered rooftop solar installations of outstanding efficiency under the government's PM Surya Ghar yojana. Transparency, safety check certification, and trusted lifelong maintenance.
            </p>
            <div className="text-xs text-gray-500 pt-2 border-t border-gray-800/60 max-w-sm flex items-start gap-1.5 font-medium leading-relaxed">
              <span className="text-orange-400 font-black shrink-0">📍</span>
              <span><strong>Corporate Office:</strong> Shree Solar Solution, Nohar, Dist. Hanumangarh, Rajasthan</span>
            </div>
          </div>

          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-widest mb-3">Service Locations</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-bold">
              <li>📍 Nohar (नोहर)</li>
              <li>📍 Bhadra (भादरा)</li>
              <li>📍 Rawatsar (रावतसर)</li>
              <li>📍 Taranagar (तारानगर)</li>
              <li>📍 Surrounding Hanumangarh areas</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-widest mb-3">Support Hotlines</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-mono font-semibold">
              <li className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-orange-400" />
                <span>Call: {contactPhone}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-green-400 fill-current" />
                <span>WhatsApp: {contactWhatsapp}</span>
              </li>
              <li className="flex items-center gap-1.5 text-xs text-gray-400 font-sans">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>Email: {contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer legalities */}
        <div className="max-w-7xl mx-auto border-t border-gray-800 mt-8 pt-6 text-center text-xs text-gray-500 font-sans flex flex-col md:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} श्री Solar Solution Nohar. All Rights Reserved. Designed for maximum transparency.</span>
          <span className="text-slate-600 font-mono tracking-wider">PM SURYA GHAR DEPLOYMENT SCHEME ASSISTANCE • CERTIFIED Turnkey Installers</span>
        </div>
      </footer>

      {/* Floating Buttons Interaction Deck */}
      <FloatingButtons 
        onBookSiteVisit={handleScrollToBooking} 
        whatsappLink={getWhatsappLink("Ram Ram ji, main Shree Solar platform se site visit survey ke baare mein baat karna chahta hoon.")} 
        phoneLink={`tel:${contactPhone}`} 
      />
    </div>
  );
}
