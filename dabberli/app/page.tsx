'use client';

import React, { useState, useEffect } from 'react';
import {
  Search, User, Bell, Settings, Star, MapPin, Clock, DollarSign, ChevronRight, Menu, X, Phone, Mail, Shield, Zap, Heart, TrendingUp, Users, CheckCircle, ArrowRight, Filter, MessageCircle, Calendar, Award, Eye, EyeOff, Lock, Smartphone, AtSign, Briefcase, Home, Check, Globe, Plus, HelpCircle, Info, FileText, MessageSquare,
  ArrowLeft, Upload, Edit, Save, List, Gift, LogOut, Box, Briefcase as BriefcaseLucide, CreditCard, Key, PhoneCall,
  Mail as MailLucide, Map, MessageSquare as MessageSquareLucide, Sun, Moon,
} from 'lucide-react';

// Define data models for categories and services
type Service = {
  id: string;
  name: string;
  icon: string;
  verified: boolean;
  providers: string[];
  rating?: number;
};

type Category = {
  name: string;
  icon: string;
  color: string;
  services: Service[];
};

type AppUser = {
  name: string;
  avatar: string;
};

// Define request model for marketplace items
type Request = {
  id: number;
  title: string;
  category: string;
  description: string;
  location: string;
  budget: string;
  timeAgo: string;
  clientName: string;
  clientRating: number;
  offers: number;
  urgent: boolean;
  aiRecommended: boolean;
};

const App = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [user, setUser] = useState<AppUser | null>(null);
  const [notifications, setNotifications] = useState(3);
  const [selectedCategory, setSelectedCategory] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGovernorate, setSelectedGovernorate] = useState('all');
  const [isIntroLoading, setIsIntroLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // بيانات التطبيق الثابتة، يمكن استبدالها ببيانات من قاعدة بيانات
  const categoriesData: Record<string, Category> = {
    'home': {
      name: 'الخدمات المنزلية',
      icon: '🏠',
      color: 'from-blue-500 to-cyan-500',
      services: [
        { id: 'cleaning', name: 'تنظيف منازل', icon: '🧽', verified: false, providers: ['خالد', 'فاطمة'], rating: 4.5 },
        { id: 'electrical', name: 'كهربائي', icon: '⚡', verified: true, providers: ['أحمد', 'محمد'], rating: 4.9 },
        { id: 'plumbing', name: 'سبّاك', icon: '🔧', verified: false, providers: ['سليم'], rating: 4.0 },
      ],
    },
    'transport': {
      name: 'النقل والمساعدة',
      icon: '🚚',
      color: 'from-green-500 to-emerald-500',
      services: [
        { id: 'furniture', name: 'نقل أثاث', icon: '📦', verified: false, providers: ['علي'], rating: 4.2 },
      ],
    },
    // ... المزيد من الفئات
  };
  // const categories = Object.entries(categoriesData).map(([key, category]) => ({
  //   id: key,
  //   name: category.name,
  //   icon: category.icon,
  //   color: category.color,
  //   services: category.services,
  //   serviceCount: category.services.length,
  // }));
  const governorates = [
    'دمشق', 'حلب', 'حمص', 'حماة', 'اللاذقية', 'طرطوس', 'إدلب', 'الرقة', 'دير الزور', 'الحسكة', 'السويداء', 'درعا', 'القنيطرة', 'ريف دمشق',
  ];
  const requests: Request[] = [
    { id: 1, title: 'إصلاح تكييف منزلي', category: 'electrical', description: 'أحتاج فني تكييف لإصلاح مكيف سامسونغ في غرفة الضيوف', location: 'دمشق - المزة', budget: '50,000 - 100,000', timeAgo: 'قبل ساعتين', clientName: 'أحمد محمد', clientRating: 4.8, offers: 7, urgent: true, aiRecommended: true, },
    { id: 2, title: 'تدريس رياضيات لطلاب الثانوية', category: 'education', description: 'معلم رياضيات خبير لتدريس طلاب البكالوريا', location: 'حلب - الأزهر', budget: '30,000 - 50,000', timeAgo: 'قبل 4 ساعات', clientName: 'فاطمة أحمد', clientRating: 5.0, offers: 12, urgent: false, aiRecommended: false, },
    { id: 3, title: 'تصميم شعار لشركة ناشئة', category: 'digital', description: 'نحتاج مصمم محترف لشعار شركة تكنولوجيا', location: 'دمشق - أبو رمانة', budget: '100,000 - 200,000', timeAgo: 'قبل يوم', clientName: 'كريم السيد', clientRating: 4.9, offers: 23, urgent: false, aiRecommended: true, },
  ];
  const testimonials = [
    { name: 'سارة محمد', text: 'دبّرلي غيّر حياتي! وجدت أفضل معلم إنجليزي لابني في دقائق', rating: 5, service: 'تعليم', image: '👩‍🏫', },
    { name: 'محمد الأحمد', text: 'كفني كهربائي ممتاز وسعر مناسب، التطبيق رائع ومريح', rating: 5, service: 'كهرباء', image: '👨‍🔧', },
    { name: 'لينا حسن', text: 'شغل احترافي وسرعة في التنفيذ، أنصح الجميع بالتطبيق', rating: 5, service: 'تنظيف', image: '👩‍💼', },
  ];
  const users = [
    { id: 1, name: 'أحمد محمود', email: 'ahmed@example.com', phone: '09xxxxxxxx', isProvider: true, rating: 4.8, services: ['كهربائي', 'سبّاك'], bio: 'خبرة 10 سنوات في صيانة الكهرباء والسباكة. أقدم خدمات سريعة وموثوقة بجودة عالية.', avatar: 'https://placehold.co/100x100/A0B2C3/fff?text=AM', city: 'دمشق', joined: '2023-01-15' },
    { id: 2, name: 'فاطمة حسين', email: 'fatima@example.com', phone: '09xxxxxxxx', isProvider: false, rating: 5.0, services: ['تدريس'], bio: 'أبحث عن معلم رياضيات لابني.', avatar: 'https://placehold.co/100x100/F2C8D9/fff?text=FH', city: 'حلب', joined: '2023-03-22' },
  ];
  const faqData = [
    { question: 'كيف أطلب خدمة؟', answer: 'انقر على "اطلب خدمة الآن"، املأ التفاصيل، ثم انتظر عروض مقدمي الخدمات.' },
    { question: 'كيف أقدم خدمة؟', answer: 'قم بإنشاء حساب كمقدم خدمة، املأ ملفك الشخصي، ثم استعرض الطلبات وقم بتقديم عروضك.' },
    { question: 'هل الدفع آمن؟', answer: 'نعم، التطبيق يوفر نظام دفع آمن ويتم الدفع بعد اكتمال الخدمة ورضا العميل.' },
  ];

  // دالة لتغيير الصفحة بشكل سلس
  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  // شاشة الانترو الاحترافية
  const IntroScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    useEffect(() => {
      const timer = setTimeout(() => {
        onComplete();
      }, 3500);
      return () => clearTimeout(timer);
    }, [onComplete]);

    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          <div className="relative w-full h-full">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full blur-3xl bg-blue-500/30 animate-pulse-slow"></div>
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full blur-3xl bg-purple-500/30 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-3/4 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full blur-3xl bg-cyan-500/30 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          </div>
        </div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="flex items-center justify-center mb-4 animate-scale-in">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-4 rounded-full shadow-lg">
              <Zap className="h-16 w-16 text-white animate-pulse-glow-intro" />
            </div>
          </div>
          <h1 className="text-7xl md:text-8xl font-black bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent animate-text-reveal" style={{ animationDelay: '0.5s' }}>
            دبّرلي
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-400 mt-4 animate-text-reveal" style={{ animationDelay: '1s' }}>
            كل خدمة بقلبك
          </h2>
        </div>
        <style>{`
          @keyframes intro-fade-in { from { opacity: 0; } to { opacity: 1; } }
          @keyframes scale-in { 0% { transform: scale(0.8); opacity: 0; } 50% { opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
          @keyframes text-reveal { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
          @keyframes pulse-glow-intro {
            0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.7)); }
            50% { transform: scale(1.1); filter: drop-shadow(0 0 15px rgba(79, 172, 254, 1)); }
          }
          .animate-scale-in { animation: scale-in 1.5s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards; }
          .animate-text-reveal { animation: text-reveal 1s ease-out forwards; opacity: 0; }
        `}</style>
      </div>
    );
  };
  
  type Particle = { id: number; x: number; y: number; size: number; duration: number };
  const BackgroundParticles: React.FC = () => {
    const [particles, setParticles] = useState<Particle[]>([]);
    useEffect(() => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 2,
          duration: Math.random() * 20 + 10,
        });
      }
      setParticles(newParticles);
    }, []);

    return (
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute bg-blue-200/30 dark:bg-white/30 rounded-full animate-float"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.id * 0.5}s`,
            }}
          />
        ))}
        <style>{`
          @keyframes float {
            0% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-20px) scale(1.05); opacity: 0.8; }
            100% { transform: translateY(0) scale(1); }
          }
          .animate-float {
            animation: float infinite ease-in-out;
          }
        `}</style>
      </div>
    );
  };

  const Navbar = () => (
    <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg border-b border-blue-100 dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3 space-x-reverse cursor-pointer group" onClick={() => handlePageChange('home')}>
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-full group-hover:scale-110 transition-transform duration-300">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent dark:from-white dark:to-gray-300">
              دبّرلي
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-6 space-x-reverse">
            {user ? (
              <>
                <button onClick={() => handlePageChange('marketplace')} className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
                  السوق
                </button>
                <button onClick={() => handlePageChange('userProfile')} className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
                  ملفي
                </button>
                <button onClick={() => handlePageChange('notifications')} className="relative p-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
                  <Bell className="h-5 w-5" />
                  {notifications > 0 && (<span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">{notifications}</span>)}
                </button>
                <button onClick={() => handlePageChange('settings')} className="p-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
                  <Settings className="h-5 w-5" />
                </button>
                <button onClick={() => setUser(null)} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors duration-200">
                  تسجيل خروج
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-3 space-x-reverse">
                <button onClick={() => handlePageChange('login')} className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
                  تسجيل دخول
                </button>
                <button onClick={() => handlePageChange('signup')} className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2 rounded-full hover:scale-105 transition-transform duration-200 shadow-lg">
                  إنشاء حساب
                </button>
              </div>
            )}
            <button onClick={toggleDarkMode} className="p-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-gray-700 dark:text-gray-300">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-blue-100 dark:border-gray-800">
          <div className="px-4 py-6 space-y-4">
            {user ? (
              <>
                <button onClick={() => handlePageChange('marketplace')} className="block w-full text-right py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600">السوق</button>
                <button onClick={() => handlePageChange('userProfile')} className="block w-full text-right py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600">ملفي</button>
                <button onClick={() => handlePageChange('notifications')} className="block w-full text-right py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600">الإشعارات</button>
                <button onClick={() => handlePageChange('settings')} className="block w-full text-right py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600">الإعدادات</button>
                <button onClick={() => setUser(null)} className="block w-full bg-red-500 text-white py-2 px-4 rounded-full hover:bg-red-600 transition-colors">تسجيل خروج</button>
              </>
            ) : (
              <>
                <button onClick={() => handlePageChange('login')} className="block w-full text-right py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600">تسجيل دخول</button>
                <button onClick={() => handlePageChange('signup')} className="block w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-2 px-4 rounded-full hover:scale-105 transition-transform">إنشاء حساب</button>
              </>
            )}
            <button onClick={toggleDarkMode} className="block w-full text-right py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600">
              {isDarkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );

  const Footer = () => (
    <footer className="bg-gray-800 dark:bg-gray-950 text-gray-300 dark:text-gray-500 py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="mb-6">
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            دبّرلي
          </span>
          <p className="mt-2 text-sm text-gray-400">كل خدمة بقلبك</p>
        </div>
        <div className="flex flex-wrap justify-center space-x-6 space-x-reverse mb-6">
          <button onClick={() => handlePageChange('about')} className="hover:text-blue-400 transition-colors">
            من نحن
          </button>
          <button onClick={() => handlePageChange('faq')} className="hover:text-blue-400 transition-colors">
            الأسئلة الشائعة
          </button>
          <button onClick={() => handlePageChange('contact')} className="hover:text-blue-400 transition-colors">
            تواصل معنا
          </button>
        </div>
        <div className="border-t border-gray-700 pt-6 mt-6">
          <p className="text-sm">&copy; 2024 دبّرلي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
  
  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden text-right">
      <BackgroundParticles />
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-16 pb-24">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 dark:text-white mb-6 animate-fade-in">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
              دبّرلي
            </span>
            <br />
            <span className="text-3xl md:text-4xl text-gray-600 dark:text-gray-400">كل خدمة بقلبك</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            المنصة الذكية التي تربط بين طالبي الخدمات ومقدميها
            <br />
            <span className="text-blue-600 dark:text-blue-400 font-semibold">بثقة، بساطة، وذكاء اصطناعي</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button onClick={() => (user ? handlePageChange('create-request') : handlePageChange('signup'))} className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-12 py-4 rounded-full text-xl font-semibold shadow-2xl hover:scale-110 transition-all duration-300 transform hover:shadow-cyan-500/25 animate-pulse-slow">
              🚀 اطلب خدمة الآن
            </button>
            <button onClick={() => handlePageChange('marketplace')} className="bg-white dark:bg-gray-800 text-blue-600 dark:text-white px-12 py-4 rounded-full text-xl font-semibold shadow-xl border-2 border-blue-200 dark:border-gray-700 hover:scale-110 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all duration-300">
              🔍 استعرض الطلبات
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-105 transition-all duration-300 border border-white/20 dark:border-gray-700/20">
              <div className="text-4xl mb-4">👥</div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">15,000+</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">مستخدم نشط</div>
            </div>
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-105 transition-all duration-300 border border-white/20 dark:border-gray-700/20">
              <div className="text-4xl mb-4">📋</div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">8,500+</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">طلب منجز</div>
            </div>
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-105 transition-all duration-300 border border-white/20 dark:border-gray-700/20">
              <div className="text-4xl mb-4">⭐</div>
              <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">4.9/5</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">تقييم المستخدمين</div>
            </div>
          </div>
        </div>
        <div className="relative z-10 bg-white/40 dark:bg-gray-800/40 backdrop-blur-md py-20 rounded-3xl shadow-2xl">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                كل الخدمات اللي بدك إياها
              </span>
            </h2>
            <p className="text-xl text-center text-gray-600 dark:text-gray-400 mb-16">أكثر من 50 خدمة متخصصة في انتظارك</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Object.entries(categoriesData).map(([key, category], index) => (
                <div
                  key={key}
                  onClick={() => {
                    setSelectedCategory(key);
                    handlePageChange('services-list');
                  }}
                  className={`bg-gradient-to-br ${category.color} p-6 rounded-3xl shadow-xl cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl group relative overflow-hidden`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <div className="text-center text-white relative z-10">
                    <div className="text-4xl mb-3 group-hover:animate-bounce">{category.icon}</div>
                    <div className="text-lg font-bold mb-2">{category.name}</div>
                    <div className="text-sm opacity-90 mb-3">{category.services.length} خدمة متاحة</div>
                    <div className="flex justify-center space-x-1 space-x-reverse mb-3">
                      {category.services.slice(0, 4).map((service: Service, i: number) => (
                        <span key={i} className="text-xs opacity-75 bg-white/20 rounded-full px-2 py-1">
                          {service.icon}
                        </span>
                      ))}
                      {category.services.length > 4 && (<span className="text-xs opacity-75 bg-white/20 rounded-full px-2 py-1">+{category.services.length - 4}</span>)}
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-1 text-xs font-medium">
                      اكتشف المزيد ←
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-16 text-center">
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-3xl p-8 max-w-2xl mx-auto shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">🔍 بحث سريع عن خدمة</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="text"
                    placeholder="ابحث عن أي خدمة..."
                    className="flex-1 px-6 py-4 rounded-2xl border-0 bg-white/70 dark:bg-gray-700/70 backdrop-blur-sm focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-500/50 text-lg text-right"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button onClick={() => handlePageChange('marketplace')} className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:scale-105 transition-all duration-200">
                    ابحث الآن
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 py-20">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-16">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                كيف يعمل دبّرلي؟
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center group">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl">
                  <span className="text-3xl text-white">📝</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">اطلب الخدمة</h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">اكتب طلبك بالتفصيل واختر الفئة المناسبة</p>
              </div>
              <div className="text-center group">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl">
                  <span className="text-3xl text-white">🤝</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">استلم العروض</h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">مقدمو الخدمات سيرسلون عروضهم مع الأسعار</p>
              </div>
              <div className="text-center group">
                <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-2xl">
                  <span className="text-3xl text-white">⭐</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">اختر الأفضل</h3>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">اختر العرض المناسب وقيّم التجربة بعد الانتهاء</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 bg-gradient-to-r from-blue-600 to-purple-600 py-20 rounded-3xl">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-white mb-16">ماذا يقول عملاؤنا؟</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4">{testimonial.image}</div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{testimonial.name}</h3>
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">&quot;{testimonial.text}&quot;</p>
                    <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium">
                      {testimonial.service}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const MarketplacePage = () => {
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [sortOrder, setSortOrder] = useState('newest');
    const filteredRequests = requests.filter(req => selectedFilter === 'all' || req.category === selectedFilter);
    const sortedRequests = filteredRequests.sort((a, b) => {
      if (sortOrder === 'newest') return Number(new Date(b.timeAgo)) - Number(new Date(a.timeAgo));
      if (sortOrder === 'offers') return b.offers - a.offers;
      return 0;
    });

    const RequestCard: React.FC<{ req: Request }> = ({ req }) => (
      <div onClick={() => setCurrentPage('request-details')} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-4 cursor-pointer hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{req.title}</h3>
          {req.urgent && (
            <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded-full animate-pulse">
              عاجل <Zap className="inline-block h-3 w-3 mr-1" />
            </span>
          )}
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">{req.description}</p>
        <div className="flex flex-wrap items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
          <div className="flex items-center ml-4">
            <MapPin className="h-4 w-4 mr-1 text-blue-500" />
            <span>{req.location}</span>
          </div>
          <div className="flex items-center ml-4">
            <DollarSign className="h-4 w-4 mr-1 text-green-500" />
            <span>{req.budget}</span>
          </div>
          <div className="flex items-center ml-4">
            <Clock className="h-4 w-4 mr-1 text-purple-500" />
            <span>{req.timeAgo}</span>
          </div>
        </div>
        <div className="flex justify-between items-center border-t pt-4 border-gray-100 dark:border-gray-700">
          <div className="flex items-center">
            <User className="h-5 w-5 ml-2 text-gray-500" />
            <span className="text-gray-700 dark:text-gray-300 font-medium">{req.clientName}</span>
          </div>
          <div className="flex items-center">
            <span className="text-yellow-500 flex items-center">
              <Star className="h-4 w-4 fill-current mr-1" /> {req.clientRating}
            </span>
            <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full ml-3">
              {req.offers} عروض
            </span>
          </div>
        </div>
      </div>
    );

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">طلبات الخدمات المفتوحة</h1>
            <button onClick={() => handlePageChange('create-request')} className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-200 flex items-center">
              <Plus className="h-5 w-5 ml-2" />
              أضف طلب جديد
            </button>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-xl mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex-1 w-full md:w-auto">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">الفئة</label>
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="w-full rounded-full border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">كل الفئات</option>
                  {Object.keys(categoriesData).map(key => (
                    <option key={key} value={key}>{categoriesData[key].name}</option>
                  ))}
                </select>
              </div>
              <div className="flex-1 w-full md:w-auto md:mx-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">المحافظة</label>
                <select
                  value={selectedGovernorate}
                  onChange={(e) => setSelectedGovernorate(e.target.value)}
                  className="w-full rounded-full border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">كل المحافظات</option>
                  {governorates.map(gov => (
                    <option key={gov} value={gov}>{gov}</option>
                  ))}
                </select>
              </div>
              <div className="w-full md:w-auto">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">الترتيب حسب</label>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full rounded-full border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="newest">الأحدث أولاً</option>
                  <option value="offers">أكثر عروض</option>
                </select>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sortedRequests.length > 0 ? (
              sortedRequests.map((req) => (
                <RequestCard key={req.id} req={req} />
              ))
            ) : (
              <div className="col-span-full text-center py-10 bg-white dark:bg-gray-800 rounded-3xl shadow-xl">
                <p className="text-xl font-medium text-gray-600 dark:text-gray-400">لا توجد طلبات متاحة حاليًا.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const ServicesListPage = () => {
    const selectedCategoryData = categoriesData[selectedCategory as keyof typeof categoriesData];
    if (!selectedCategoryData) return <HomePage />;

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
        <div className="max-w-7xl mx-auto px-4">
          <button onClick={() => handlePageChange('home')} className="flex items-center text-blue-600 dark:text-blue-400 mb-6 font-medium hover:underline">
            <ArrowRight className="h-4 w-4 ml-2" />
            العودة للصفحة الرئيسية
          </button>
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-3xl p-8 shadow-xl mb-8">
            <h1 className="text-4xl font-bold mb-2 flex items-center">
              <span className="text-6xl ml-4">{selectedCategoryData.icon}</span>
              {selectedCategoryData.name}
            </h1>
            <p className="text-lg opacity-90">استعرض مقدمي الخدمات المتخصصين في {selectedCategoryData.name}.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedCategoryData.services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center mb-4">
                  <div className="text-4xl ml-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text:white flex-1">{service.name}</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {service.providers ? `يوجد ${service.providers.length} مقدم خدمة متاح.` : 'لا يوجد مقدمو خدمة متاحون حاليًا.'}
                </p>
                <div className="flex items-center justify-between border-t pt-4 border-gray-100 dark:border-gray-700">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 fill-current ml-1" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{service.rating || 'جديد'}</span>
                  </div>
                  <button onClick={() => handlePageChange('marketplace')} className="bg-blue-100 text-blue-800 text-sm font-semibold px-4 py-2 rounded-full hover:bg-blue-200 transition-colors">
                    اطلب هذه الخدمة
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const RequestDetailsPage = () => {
    // استخدم ID من URL أو من الحالة للوصول إلى طلب معين
    const request = requests[0]; // For demonstration, we'll use the first request
    if (!request) return <MarketplacePage />;

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
        <div className="max-w-4xl mx-auto px-4">
          <button onClick={() => handlePageChange('marketplace')} className="flex items-center text-blue-600 dark:text-blue-400 mb-6 font-medium hover:underline">
            <ArrowRight className="h-4 w-4 ml-2" />
            العودة للسوق
          </button>
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{request.title}</h1>
              {request.urgent && (
                <span className="bg-red-100 text-red-800 text-sm font-semibold px-3 py-1 rounded-full animate-pulse">
                  عاجل <Zap className="inline-block h-4 w-4 mr-1" />
                </span>
              )}
            </div>
            <div className="flex items-center text-gray-500 dark:text-gray-400 mb-4 text-sm">
              <div className="flex items-center ml-4">
                <User className="h-4 w-4 mr-1" />
                <span>{request.clientName}</span>
              </div>
              <div className="flex items-center ml-4">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{request.location}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{request.timeAgo}</span>
              </div>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg mb-6">{request.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl">
                <span className="block text-sm text-gray-500 dark:text-gray-400">الميزانية المتوقعة</span>
                <span className="text-lg font-bold text-green-600 dark:text-green-400 flex items-center">
                  <DollarSign className="h-5 w-5 ml-2" />
                  {request.budget}
                </span>
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl">
                <span className="block text-sm text-gray-500 dark:text-gray-400">عدد العروض</span>
                <span className="text-lg font-bold text-blue-600 dark:text-blue-400 flex items-center">
                  <List className="h-5 w-5 ml-2" />
                  {request.offers} عرض
                </span>
              </div>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/40 p-6 rounded-2xl border-l-4 border-blue-500 text-gray-800 dark:text-gray-200 mb-6">
              <h3 className="flex items-center text-xl font-bold mb-2">
                <Info className="h-6 w-6 ml-3 text-blue-500" />
                معلومات إضافية
              </h3>
              <p>هذا الطلب يتضمن توصية من نظام الذكاء الاصطناعي. يمكنك التواصل مباشرة مع مقدمي الخدمات المميزين.</p>
            </div>
            <div className="flex justify-center">
              {user ? (
                <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-200">
                  تقديم عرض الآن
                </button>
              ) : (
                <button onClick={() => handlePageChange('login')} className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-200">
                  سجّل الدخول لتقديم عرض
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CreateRequestPage = () => {
    // Dummy state for the form
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [budget, setBudget] = useState('');
    const [location, setLocation] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      // هنا تتم معالجة بيانات الطلب وإرسالها إلى الخادم
      // بعد الإرسال، يمكن إعادة توجيه المستخدم إلى صفحة السوق أو صفحة تأكيد
      handlePageChange('marketplace');
    };

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
        <div className="max-w-4xl mx-auto px-4">
          <button onClick={() => handlePageChange('marketplace')} className="flex items-center text-blue-600 dark:text-blue-400 mb-6 font-medium hover:underline">
            <ArrowRight className="h-4 w-4 ml-2" />
            العودة للسوق
          </button>
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text:white mb-6">أضف طلب خدمة جديد</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              املأ التفاصيل بدقة لضمان حصولك على أفضل العروض من مقدمي الخدمات.
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">عنوان الطلب</label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: إصلاح سخان المياه"
                  className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">وصف الخدمة</label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  placeholder="صف الخدمة بالتفصيل: ما هي المشكلة؟ ما هي المتطلبات؟"
                  className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">الفئة</label>
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">اختر الفئة...</option>
                    {Object.keys(categoriesData).map(key => (
                      <option key={key} value={key}>{categoriesData[key].name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">الميزانية (بالليرة السورية)</label>
                  <input
                    type="text"
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="مثال: 50,000 - 100,000"
                    className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">المحافظة</label>
                <select
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">اختر المحافظة...</option>
                  {governorates.map(gov => (
                    <option key={gov} value={gov}>{gov}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-200 mt-4"
              >
                أضف الطلب
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };
  
  const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      // هنا تتم عملية تسجيل الدخول الفعلية
      setUser({ name: 'مستخدم تجريبي', avatar: 'https://placehold.co/100x100/A0B2C3/fff?text=TU' });
      handlePageChange('home');
    };

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800 text-right">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-center text-gray-900 dark:text:white mb-6">تسجيل الدخول</h1>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
            أهلاً بك مرة أخرى! سجّل الدخول للوصول إلى حسابك.
          </p>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
                <AtSign className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">كلمة المرور</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-200">
              تسجيل الدخول
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              ليس لديك حساب؟
              <button onClick={() => handlePageChange('signup')} className="text-blue-500 font-medium hover:underline ml-1">
                سجّل الآن
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  };
  
  const SignupPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isProvider, setIsProvider] = useState(false);

    const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      // هنا تتم عملية تسجيل الحساب الفعلية
      setUser({ name, avatar: 'https://placehold.co/100x100/A0B2C3/fff?text=NN' });
      handlePageChange('home');
    };

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 text-right">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-center text-gray-900 dark:text:white mb-6">إنشاء حساب جديد</h1>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
            انضم إلى مجتمعنا وابدأ بطلب أو تقديم الخدمات.
          </p>
          <form onSubmit={handleSignup} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">الاسم</label>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="أحمد محمد"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
                <User className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
                <AtSign className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">كلمة المرور</label>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <input
                type="checkbox"
                id="isProvider"
                checked={isProvider}
                onChange={(e) => setIsProvider(e.target.checked)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="isProvider" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                أرغب في تقديم الخدمات
              </label>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-200">
              إنشاء حساب
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              لديك حساب بالفعل؟
              <button onClick={() => handlePageChange('login')} className="text-purple-500 font-medium hover:underline ml-1">
                تسجيل الدخول
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  };
  
  const UserProfilePage = () => {
    // User profile data (for demonstration)
    const activeUser = users[0]; // Let's assume the first user is the logged-in one
    const isOwner = true; // For now, we assume the user is viewing their own profile

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
            <div className="flex items:center mb-6">
              <img
                src={activeUser.avatar}
                alt="صورة المستخدم"
                className="h-24 w-24 rounded-full object-cover ml-6 border-4 border-blue-500 shadow-lg"
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 dark:text:white flex items-center">
                  {activeUser.name}
                  {activeUser.isProvider && (
                    <span className="bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full mr-2">مقدم خدمة</span>
                  )}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 flex items-center mt-2">
                  <MapPin className="h-4 w-4 ml-1 text-gray-400" />
                  {activeUser.city}
                </p>
                <div className="flex items-center text-yellow-500 mt-2">
                  {[...Array(Math.floor(activeUser.rating))].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                  <span className="text-gray-700 dark:text-gray-300 text-sm font-medium ml-2">{activeUser.rating}</span>
                </div>
              </div>
              <div>
                {isOwner && (
                  <button onClick={() => handlePageChange('settings')} className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 p-3 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <Edit className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
            <div className="border-t border-gray-100 dark:border-gray-700 pt-6 mt-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text:white mb-4">نبذة عني</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                {activeUser.bio}
              </p>
              {activeUser.isProvider && (
                <>
                  <h2 className="text-xl font-bold text-gray-900 dark:text:white mb-4">الخدمات التي أقدمها</h2>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {activeUser.services.map((service, index) => (
                      <span key={index} className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full font-medium">
                        {service}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text:white mb-4">أعمال سابقة</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-gray-100 dark:bg-gray-700 h-32 rounded-xl flex items-center justify-center text-gray-400 dark:text-gray-500">
                      <Plus className="h-8 w-8" />
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-700 h-32 rounded-xl"></div>
                    <div className="bg-gray-100 dark:bg-gray-700 h-32 rounded-xl"></div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  const NotificationsPage = () => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text:white mb-8">الإشعارات</h1>
        <div className="space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700 flex items-center space-x-4 space-x-reverse">
            <Bell className="h-8 w-8 text-blue-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-gray-900 dark:text:white">تم قبول عرضك على طلب إصلاح التكييف.</p>
              <span className="text-sm text-gray-500 dark:text-gray-400">قبل 5 دقائق</span>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700 flex items-center space-x-4 space-x-reverse">
            <MessageSquare className="h-8 w-8 text-green-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-gray-900 dark:text:white">لديك رسالة جديدة من فاطمة حسين.</p>
              <span className="text-sm text-gray-500 dark:text-gray-400">قبل ساعة</span>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700 flex items-center space-x-4 space-x-reverse">
            <Star className="h-8 w-8 text-yellow-500 fill-current flex-shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-gray-900 dark:text:white">قام أحمد محمد بتقييم خدمتك. لديك تقييم جديد.</p>
              <span className="text-sm text-gray-500 dark:text-gray-400">قبل يوم</span>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );

  const SettingsPage = () => {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text:white mb-8">الإعدادات</h1>
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text:white mb-6">إعدادات الحساب</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-4 rounded-xl cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <User className="h-6 w-6 text-blue-500" />
                  <span className="font-medium text-gray-800 dark:text-gray-200">تعديل الملف الشخصي</span>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
              <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-4 rounded-xl cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <Key className="h-6 w-6 text-purple-500" />
                  <span className="font-medium text-gray-800 dark:text-gray-200">تغيير كلمة المرور</span>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
              <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-4 rounded-xl cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <Bell className="h-6 w-6 text-green-500" />
                  <span className="font-medium text-gray-800 dark:text-gray-200">إعدادات الإشعارات</span>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text:white mb-6">إعدادات التطبيق</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-4 rounded-xl">
                <div className="flex items-center space-x-4 space-x-reverse">
                  {isDarkMode ? <Sun className="h-6 w-6 text-yellow-500" /> : <Moon className="h-6 w-6 text-indigo-500" />}
                  <span className="font-medium text-gray-800 dark:text-gray-200">الوضع الليلي</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={isDarkMode} onChange={toggleDarkMode} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const AboutPage = () => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
      <div className="max-w-4xl mx:auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text:white mb-8">عن دبّرلي</h1>
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            دبّرلي هي منصة مبتكرة تربط الأفراد والشركات في سوريا مع مقدمي الخدمات المهرة في مختلف المجالات. هدفنا هو تسهيل عملية العثور على الخدمات المناسبة وتقديمها بطريقة آمنة، فعالة، وموثوقة.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            نؤمن بقوة المجتمع المحلي وقدرة الأفراد على مساعدة بعضهم البعض. سواء كنت تبحث عن سبّاك، مدرس خصوصي، مصمم غرافيك، أو أي خدمة أخرى، دبّرلي هو المكان المناسب لك. نستخدم أحدث تقنيات الذكاء الاصطناعي لنوفر لك أفضل التوصيات ونضمن لك تجربة مرضية.
          </p>
          <div className="flex flex-col md:flex-row items-center gap-6 mt-8">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl p-6 flex-1 text-center">
              <Briefcase className="h-10 w-10 mx-auto mb-4" />
              <p className="font-semibold text-lg">بناء جسور الثقة بين المستخدمين</p>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-6 flex-1 text-center">
              <Globe className="h-10 w-10 mx-auto mb-4" />
              <p className="font-semibold text-lg">دعم الاقتصاد المحلي والمهارات</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
      <div className="max-w-4xl mx:auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text:white mb-8">تواصل معنا</h1>
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            يسعدنا تلقي استفساراتكم واقتراحاتكم. يمكنك التواصل معنا عبر الوسائل التالية:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-2xl flex items-center space-x-4 space-x-reverse">
              <PhoneCall className="h-8 w-8 text-blue-500" />
              <div>
                <p className="font-semibold text-gray-900 dark:text:white">الدعم عبر الهاتف</p>
                <a href="tel:+963912345678" className="text-blue-600 dark:text-blue-400 hover:underline">+963 91 234 5678</a>
              </div>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-2xl flex items-center space-x-4 space-x-reverse">
              <MailLucide className="h-8 w-8 text-purple-500" />
              <div>
                <p className="font-semibold text-gray-900 dark:text:white">الدعم عبر البريد الإلكتروني</p>
                <a href="mailto:support@dabberli.sy" className="text-purple-600 dark:text-purple-400 hover:underline">support@dabberli.sy</a>
              </div>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-2xl flex items-center space-x-4 space-x-reverse">
              <Map className="h-8 w-8 text-green-500" />
              <div>
                <p className="font-semibold text-gray-900 dark:text:white">مقرنا</p>
                <p className="text-gray-700 dark:text-gray-300">دمشق - سوريا</p>
              </div>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-2xl flex items-center space-x-4 space-x-reverse">
              <MessageSquareLucide className="h-8 w-8 text-red-500" />
              <div>
                <p className="font-semibold text-gray-900 dark:text:white">تواصل عبر الواتساب</p>
                <a href="https://wa.me/963912345678" target="_blank" rel="noopener noreferrer" className="text-red-600 dark:text-red-400 hover:underline">دردشة فورية</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  
  const FaqPage = () => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-right py-12">
      <div className="max-w-4xl mx:auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text:white mb-8">الأسئلة الشائعة</h1>
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 space-y-6">
          {faqData.map((item, index) => (
            <div key={index} className="border-b border-gray-100 dark:border-gray-700 pb-6 last:border-b-0">
              <h2 className="text-xl font-bold text-gray-900 dark:text:white flex items-center mb-2">
                <HelpCircle className="h-6 w-6 text-blue-500 ml-2 flex-shrink-0" />
                {item.question}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mr-8">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
  
  // دالة لتحديد الصفحة المراد عرضها
  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage />;
      case 'marketplace': return <MarketplacePage />;
      case 'services-list': return <ServicesListPage />;
      case 'request-details': return <RequestDetailsPage />;
      case 'create-request': return <CreateRequestPage />;
      case 'userProfile': return <UserProfilePage />;
      case 'login': return <LoginPage />;
      case 'signup': return <SignupPage />;
      case 'notifications': return <NotificationsPage />;
      case 'settings': return <SettingsPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      case 'faq': return <FaqPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className={`font-['Inter'] ${isDarkMode ? 'dark' : ''}`}>
      <style>{`
        body {
          direction: rtl;
          text-align: right;
        }
        input, textarea, select {
          text-align: right;
        }
      `}</style>
      {isIntroLoading ? (
        <IntroScreen onComplete={() => setIsIntroLoading(false)} />
      ) : (
        <>
          <Navbar />
          <main className="min-h-screen">
            {renderPage()}
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
