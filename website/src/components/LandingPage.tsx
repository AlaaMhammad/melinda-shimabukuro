import { Package, Truck, Zap, Crown, Star, Download, Users, Shield, Clock, MessageSquare, ChevronRight, Play, CheckCircle, ArrowRight, Globe, Smartphone, Instagram, Twitter, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onLogin: () => void;
  onBlog: () => void;
}

export function LandingPage({ onLogin, onBlog }: LandingPageProps) {
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setShowContactForm(false);
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 2000);
  };

  const testimonials = [
    {
      name: 'محمد العتيبي',
      role: 'رجل أعمال',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'خدمة ممتازة وسريعة! أرسلت أكثر من 50 طرد خلال الشهر الماضي وكانت التجربة رائعة. التطبيق سهل الاستخدام والأسعار منافسة جداً.'
    },
    {
      name: 'فاطمة الحربي',
      role: 'صاحبة متجر إلكتروني',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      text: 'أعتمد على MELINDA بشكل كامل لتوصيل منتجاتي. الالتزام بالمواعيد والاحترافية في التعامل يجعلها الخيار الأول لي.'
    },
    {
      name: 'خالد السعيد',
      role: 'مدير لوجستيات',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'التطبيق من تطوير Hoska Dev وهذا يظهر في جودة التصميم والأداء. نظام التتبع ممتاز وخدمة العملاء متجاوبة.'
    },
    {
      name: 'نورة المطيري',
      role: 'ربة منزل',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      text: 'استخدمت الخدمة لإرسال هدايا لأقاربي في مدن مختلفة. وصلت الطرود بسرعة وبحالة ممتازة. شكراً لكم!'
    }
  ];

  const stats = [
    { icon: Package, value: '50,000+', label: 'طرد تم توصيله' },
    { icon: Users, value: '10,000+', label: 'عميل راضٍ' },
    { icon: Globe, value: '15', label: 'مدينة سعودية' },
    { icon: Star, value: '4.9', label: 'تقييم العملاء' }
  ];

  const services = [
    {
      icon: Package,
      name: 'توصيل عادي',
      description: 'خيار اقتصادي للشحنات غير العاجلة',
      price: '50 ريال',
      features: ['توصيل خلال 3-5 أيام', 'تتبع الشحنة', 'تأمين كامل']
    },
    {
      icon: Truck,
      name: 'توصيل سريع',
      description: 'توصيل سريع لطرودك المهمة',
      price: '100 ريال',
      features: ['توصيل خلال 1-2 يوم', 'أولوية في المعالجة', 'دعم فني مباشر']
    },
    {
      icon: Zap,
      name: 'توصيل مستعجل',
      description: 'توصيل في نفس اليوم داخل المدن الكبرى',
      price: '80 ريال',
      features: ['توصيل في نفس اليوم', 'خدمة عملاء 24/7', 'ضمان الوصول']
    },
    {
      icon: Crown,
      name: 'توصيل VIP',
      description: 'خدمة متميزة مع اهتمام خاص',
      price: '150 ريال',
      features: ['خدمة شخصية', 'تغليف فاخر', 'توصيل مباشر']
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <span className="text-lg font-bold text-white">M</span>
              </div>
              <span className="font-semibold text-gray-900">MELINDA SHIMABUKURO</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">الخدمات</a>
              <a href="#testimonials" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">آراء العملاء</a>
              <a href="#download" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">تحميل التطبيق</a>
              <button onClick={onBlog} className="text-gray-600 hover:text-purple-600 transition-colors text-sm">المدونة</button>
              <a href="#contact" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">تواصل معنا</a>
              <button
                onClick={onLogin}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all text-sm"
              >
                دخول التطبيق
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-pink-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm mb-6">
                ⚡ توصيل سريع وآمن بين المدن السعودية
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                توصيل طرودك<br />
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  بكل سهولة وأمان
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                منصة متكاملة لتوصيل الطرود بين المدن السعودية. احجز شحنتك الآن واستمتع بخدمة سريعة وموثوقة مع نظام تتبع متطور.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onLogin}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all flex items-center gap-2 text-lg"
                >
                  <span>ابدأ الآن مجاناً</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="#download"
                  className="bg-white text-gray-900 px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all flex items-center gap-2 text-lg"
                >
                  <Download className="w-5 h-5" />
                  <span>حمّل التطبيق</span>
                </a>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>تأمين شامل</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>تتبع لحظي</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>دعم 24/7</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">طلب جديد</h3>
                    <p className="text-sm text-gray-500">جاهز للشحن</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-gray-600">من</span>
                    <span className="font-medium text-gray-900">الرياض</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-gray-600">إلى</span>
                    <span className="font-medium text-gray-900">جدة</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm text-gray-600">الوزن</span>
                    <span className="font-medium text-gray-900">5 كجم</span>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white p-4 rounded-xl">
                    <div className="flex justify-between items-center">
                      <span className="text-sm opacity-90">السعر الكلي</span>
                      <span className="text-2xl font-bold">57.5 ريال</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl mb-4">
                  <stat.icon className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا المتميزة</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اختر الخدمة المناسبة لاحتياجاتك من بين خياراتنا المتنوعة
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:border-purple-200 transition-all group">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <div className="text-2xl font-bold text-purple-600 mb-4">
                  {service.price}
                  <span className="text-sm text-gray-500 font-normal"> / شحنة</span>
                </div>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              ثقة عملائنا هي أغلى ما نملك
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-purple-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">حمّل التطبيق الآن</h2>
              <p className="text-xl text-purple-100 mb-8 leading-relaxed">
                استمتع بتجربة أفضل مع تطبيق MELINDA على هاتفك المحمول. واجهة سهلة، تتبع لحظي، وإشعارات فورية.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <span className="text-lg">متوفر على iOS و Android</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5" />
                  </div>
                  <span className="text-lg">آمن ومشفّر بالكامل</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className="text-lg">خدمة متاحة 24/7</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-gray-900 px-8 py-4 rounded-xl hover:shadow-xl transition-all flex items-center gap-3">
                  <Download className="w-6 h-6" />
                  <div className="text-right">
                    <div className="text-xs text-gray-500">متوفر على</div>
                    <div className="font-semibold">App Store</div>
                  </div>
                </button>
                <button className="bg-white text-gray-900 px-8 py-4 rounded-xl hover:shadow-xl transition-all flex items-center gap-3">
                  <Download className="w-6 h-6" />
                  <div className="text-right">
                    <div className="text-xs text-gray-500">احصل عليه من</div>
                    <div className="font-semibold">Google Play</div>
                  </div>
                </button>
              </div>
              <p className="text-sm text-purple-100 mt-6">
                تطبيق مطوّر بواسطة{' '}
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="underline hover:text-white font-semibold"
                >
                  Hoska Dev
                </a>
                {' '}- شركة رائدة في تطوير التطبيقات
              </p>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="bg-white rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">M</span>
                      </div>
                      <span className="font-semibold text-gray-900 text-sm">MELINDA</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                      <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-xl">
                      <div className="text-xs text-gray-600 mb-1">الطلب #12847</div>
                      <div className="font-semibold text-gray-900">في الطريق إليك</div>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-gray-100 p-3 rounded-lg text-center">
                        <div className="text-xs text-gray-600">من</div>
                        <div className="font-medium text-gray-900 text-sm">الرياض</div>
                      </div>
                      <div className="flex-1 bg-gray-100 p-3 rounded-lg text-center">
                        <div className="text-xs text-gray-600">إلى</div>
                        <div className="font-medium text-gray-900 text-sm">جدة</div>
                      </div>
                    </div>
                    <div className="bg-green-50 border border-green-200 p-3 rounded-lg flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-green-900">تم التسليم بنجاح</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نحن هنا للإجابة على جميع استفساراتك
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">اتصل بنا</h3>
                    <p className="text-gray-600" dir="ltr">+966 50 123 4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">البريد الإلكتروني</h3>
                    <p className="text-gray-600">support@melindashimabukuro.shop</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">العنوان</h3>
                    <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                  </div>
                </div>
                <div className="pt-6">
                  <h3 className="font-semibold text-gray-900 mb-4">تابعنا على</h3>
                  <div className="flex gap-3">
                    <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center hover:bg-purple-200 transition-colors">
                      <Globe className="w-5 h-5 text-purple-600" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center hover:bg-purple-200 transition-colors">
                      <Instagram className="w-5 h-5 text-purple-600" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center hover:bg-purple-200 transition-colors">
                      <Twitter className="w-5 h-5 text-purple-600" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center hover:bg-purple-200 transition-colors">
                      <Linkedin className="w-5 h-5 text-purple-600" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div>
              {!formSubmitted ? (
                <form onSubmit={handleSubmitContact} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">الاسم</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                        placeholder="example@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">رقم الجوال</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
                        placeholder="05xxxxxxxx"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">الرسالة</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all resize-none"
                        placeholder="كيف يمكننا مساعدتك؟"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl py-4 hover:shadow-xl transition-all flex items-center justify-center gap-2"
                    >
                      <span>إرسال الرسالة</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">تم إرسال رسالتك بنجاح!</h3>
                  <p className="text-gray-600">سنتواصل معك في أقرب وقت ممكن</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <span className="text-lg font-bold">M</span>
                </div>
                <span className="font-semibold">MELINDA</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                منصة توصيل الطرود الرائدة في المملكة العربية السعودية
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">الخدمات</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#services" className="hover:text-white transition-colors">توصيل عادي</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">توصيل سريع</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">توصيل مستعجل</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">توصيل VIP</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">روابط مهمة</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={onBlog} className="hover:text-white transition-colors">المدونة</button></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">آراء العملاء</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">تواصل معنا</a></li>
                <li><a href="#download" className="hover:text-white transition-colors">تحميل التطبيق</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">الشركة المطورة</h3>
              <p className="text-sm text-gray-400 mb-3">
                مطوّر بواسطة{' '}
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 font-semibold"
                >
                  Hoska Dev
                </a>
              </p>
              <p className="text-xs text-gray-500 leading-relaxed">
                شركة متخصصة في تطوير تطبيقات الويب والموبايل بأحدث التقنيات
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 MELINDA SHIMABUKURO. جميع الحقوق محفوظة. Powered by <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300">Hoska Dev</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
