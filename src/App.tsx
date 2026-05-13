/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Phone, 
  MapPin, 
  Mail, 
  Award, 
  BookOpen, 
  Users, 
  Clock, 
  Globe, 
  ShieldCheck,
  Instagram,
  Facebook,
  Send
} from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { title: 'Bosh sahifa', href: '#' },
    { title: 'Biz haqimizda', href: '#about' },
    { title: 'Ta\'lim', href: '#education' },
    { title: 'Galereya', href: '#gallery' },
    { title: 'Bog\'lanish', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className={`text-2xl font-bold tracking-tighter uppercase ${scrolled ? 'text-blue-900' : 'text-blue-900 md:text-white'}`}>
              Smart <span className="text-yellow-500">Start</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-yellow-500 ${scrolled ? 'text-blue-900' : 'text-white'}`}
                >
                  {item.title}
                </a>
              ))}
              <a href="#contact" className="bg-yellow-500 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-yellow-600 transition-all shadow-lg hover:shadow-yellow-500/30">
                Qabulga yozilish
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={`${scrolled ? 'text-blue-900' : 'text-blue-900'}`}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white/95 backdrop-blur-md absolute top-full left-0 w-full shadow-xl"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {menuItems.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-blue-900 hover:bg-blue-50 hover:text-yellow-500 transition-colors"
                >
                  {item.title}
                </a>
              ))}
              <div className="p-3">
                <a href="#contact" onClick={() => setIsOpen(false)} className="block w-full text-center bg-yellow-500 text-white px-6 py-3 rounded-xl text-md font-bold">
                  Qabulga yozilish
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/school/1920/1080" 
          alt="School Hero" 
          className="w-full h-full object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-white uppercase bg-yellow-500 rounded-full">
            2022-yildan buyon xizmatda
          </span>
          <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight uppercase">
            Smart Start <br /> <span className="text-yellow-400 italic font-medium">Xususiy Maktabi</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed font-medium italic">
            "Ilm axloq bilan olinsagina foyda beradi"
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-500 hover:text-white transition-all shadow-xl flex items-center justify-center group">
              Batafsil ma'lumot <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-900 transition-all flex items-center justify-center">
              Biz bilan bog'lanish
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white opacity-60"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
  >
    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
      <Icon size={32} />
    </div>
    <h3 className="text-xl font-bold text-blue-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{desc}</p>
  </motion.div>
);

const Stats = () => {
  const stats = [
    { label: 'O\'quvchilar', value: '450+' },
    { label: 'Tajribali o\'qituvchilar', value: '35+' },
    { label: 'O\'quv kurslari', value: '15+' },
    { label: 'Yutuqlar', value: '50+' },
  ];

  return (
    <section className="py-20 bg-blue-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-3xl md:text-5xl font-black text-yellow-500 mb-2">{stat.value}</div>
            <div className="text-sm md:text-base text-blue-200 font-medium tracking-wide uppercase">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const EducationSectors = () => {
  const sectors = [
    {
      title: "Boshlang'ich Ta'lim",
      desc: "1-4 sinflar uchun mustahkam poydevor va bolaning ijodiy qobiliyatlarini rivojlantirish.",
      image: "https://picsum.photos/seed/kids1/600/400"
    },
    {
      title: "O'rta Ta'lim",
      desc: "Aniq va tabiiy fanlarni chuqurlashtirilgan holda o'rganish, tanqidiy fikrlashni shakllantirish.",
      image: "https://picsum.photos/seed/kids2/600/400"
    },
    {
      title: "Xalqaro Til Kurslari",
      desc: "Ingliz va rus tillarini mukammal o'rganish uchun maxsus metodikalar va xorijiy mutaxassislar.",
      image: "https://picsum.photos/seed/kids3/600/400"
    }
  ];

  return (
    <section id="education" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-blue-900 mb-4">Ta'lim Yo'nalishlarimiz</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Biz farzandingizning har tomonlama rivojlanishi uchun barcha sharoitlarni yaratdik.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {sectors.map((sector, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={sector.image} alt={sector.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">{sector.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{sector.desc}</p>
                <div className="flex items-center text-blue-600 font-bold cursor-pointer group-hover:text-yellow-500 transition-colors">
                  Batafsil <ChevronRight size={20} className="ml-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-blue-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-20 text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Biz bilan bog'laning</h2>
            <p className="text-blue-200 mb-12 text-lg">
              Farzandingizning kelajagi bo'yicha savollaringiz bormi? Ma'lumotlaringizni qoldiring, biz sizga tez orada qo'ng'iroq qilamiz.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center text-yellow-500">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-sm text-blue-300 font-medium uppercase tracking-wider">Telefon</div>
                  <div className="text-xl font-bold">+998 97 565 58 86</div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center text-yellow-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm text-blue-300 font-medium uppercase tracking-wider">Manzil</div>
                  <div className="text-xl font-bold">Toshkent sh., Yunusobod tumani, 4-mavze</div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center text-yellow-500">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm text-blue-300 font-medium uppercase tracking-wider">Email</div>
                  <div className="text-xl font-bold">info@ss-smartstart.uz</div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex gap-6">
              <div className="w-12 h-12 border border-blue-700 rounded-full flex items-center justify-center hover:bg-white hover:text-blue-900 transition-all cursor-pointer">
                <Instagram size={20} />
              </div>
              <div className="w-12 h-12 border border-blue-700 rounded-full flex items-center justify-center hover:bg-white hover:text-blue-900 transition-all cursor-pointer">
                <Facebook size={20} />
              </div>
              <div className="w-12 h-12 border border-blue-700 rounded-full flex items-center justify-center hover:bg-white hover:text-blue-900 transition-all cursor-pointer">
                <Send size={20} />
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 bg-white p-12 lg:p-20">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-blue-900 mb-2">Ismingiz</label>
                  <input type="text" className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-yellow-500 transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-blue-900 mb-2">Telefon raqamingiz</label>
                  <input type="tel" className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-yellow-500 transition-all" placeholder="+998 97 565 58 86" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Sinf (ixtiyoriy)</label>
                <select className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-yellow-500 transition-all">
                  <option>1-sinf</option>
                  <option>2-sinf</option>
                  <option>3-sinf</option>
                  <option>4-sinf</option>
                  <option>Yuqori sinflar</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-blue-900 mb-2">Xabaringiz</label>
                <textarea rows={4} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-yellow-500 transition-all" placeholder="Qo'shimcha savollaringiz bo'lsa yozib qoldiring..."></textarea>
              </div>
              <button className="w-full bg-yellow-500 text-white font-bold py-5 rounded-2xl hover:bg-yellow-600 transition-all shadow-xl shadow-yellow-500/30 text-lg">
                Xabar yuborish
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
        <div className="col-span-2">
          <div className="text-3xl font-bold mb-6 uppercase">
            Smart Start <span className="text-yellow-500">Xususiy Maktabi</span>
          </div>
          <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
            Bizning vazifamiz – farzandingizga sifatli va zamonaviy ta'lim berish orqali ularni yorug' kelajakka tayyorlashdir. Innovatsion yondashuv va individuallik asosiy qadriyatlarimizdir.
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Foydali havolalar</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" className="hover:text-yellow-500 transition-colors">Bosh sahifa</a></li>
            <li><a href="#about" className="hover:text-yellow-500 transition-colors">Biz haqimizda</a></li>
            <li><a href="#education" className="hover:text-yellow-500 transition-colors">Ta'lim yo'nalishlari</a></li>
            <li><a href="#gallery" className="hover:text-yellow-500 transition-colors">Galereya</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Biz bilan bog'lanish</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start gap-3"><MapPin size={20} className="text-yellow-500 shrink-0 mt-1" /> Toshkent sh., Yunusobod tumani</li>
            <li className="flex items-center gap-3"><Phone size={20} className="text-yellow-500 shrink-0" /> +998 97 565 58 86</li>
            <li className="flex items-center gap-3"><Mail size={20} className="text-yellow-500 shrink-0" /> info@ss-smartstart.uz</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        <p className="mb-2">&copy; {new Date().getFullYear()} SS Smart Start Maktabi. Barcha huquqlar himoyalangan.</p>
        <p className="font-medium text-gray-400 italic">Loyiha rahbari: O'rolova Muxlisa</p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 scroll-smooth">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Why Us Section */}
        <section id="about" className="py-24 max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/learn/800/800" 
                  alt="Students learning" 
                  className="rounded-[3rem] shadow-2xl z-10 relative"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-yellow-400 rounded-full -z-0 opacity-20 blur-3xl"></div>
                <div className="absolute top-10 -left-10 w-40 h-40 bg-blue-600 rounded-[2rem] -z-0 opacity-10 blur-xl"></div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">Biz haqimizda</span>
              <h2 className="text-3xl md:text-5xl font-black text-blue-900 mt-4 mb-6 leading-tight">
                Nima uchun ota-onalar bizni tanlashadi?
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Biz faqat dars bermaymiz, biz shaxsni shakllantiramiz. Smart Start xususiy maktabi o'zining xalqaro standartlarga mos o'quv dasturi va tajribali mutaxassislari bilan ajralib turadi.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 text-lg">Xavfsiz muhit</h4>
                    <p className="text-gray-500">24/7 video kuzatuv va professional qo'riqlash xizmati.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 shrink-0">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 text-lg">Sifatli ta'lim</h4>
                    <p className="text-gray-500">Eng zamonaviy o'quv qurollari va interaktiv darslar.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <Globe size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 text-lg">Xalqaro metodika</h4>
                    <p className="text-gray-500">Kembrij va Finlyandiya ta'lim tizimidan eng yaxshi elementlar.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={BookOpen} 
                title="Sifatli dastur" 
                desc="Darslarimiz xalqaro standartlar asosida tuzilgan va muntazam yangilab boriladi." 
                delay={0.1}
              />
              <FeatureCard 
                icon={Users} 
                title="Kichik guruhlar" 
                desc="Har bir sinfda o'quvchilar soni cheklangan bo'lib, o'qituvchi har bir bola bilan shug'ullanadi." 
                delay={0.2}
              />
              <FeatureCard 
                icon={Clock} 
                title="Extension dastur" 
                desc="Darsdan so'ng turli to'garaklar va qo'shimcha mashg'ulotlar tashkil etiladi." 
                delay={0.3}
              />
            </div>
          </div>
        </section>

        <Stats />
        <EducationSectors />
        <ContactForm />
      </main>
      
      <Footer />
    </div>
  );
}
