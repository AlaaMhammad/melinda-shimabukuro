import { ArrowRight, Phone, MessageCircle, Mail, Globe, Clock, ChevronDown } from 'lucide-react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-6 pb-24 bg-gradient-to-b from-purple-50/50 to-white min-h-screen" dir="rtl">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
        <h1 className="text-xl text-gray-900">المساعدة والدعم</h1>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-6 text-white shadow-lg">
          <h2 className="text-lg mb-2">هل تحتاج مساعدة؟</h2>
          <p className="text-sm opacity-90 mb-4">نحن هنا لمساعدتك على مدار الساعة</p>
          <div className="grid grid-cols-2 gap-3">
            <a 
              href="tel:+966555123456" 
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-2xl py-4 flex flex-col items-center gap-2 transition-all"
            >
              <Phone className="w-6 h-6 text-white" />
              <span className="text-sm">اتصل بنا</span>
            </a>
            <a 
              href="https://wa.me/966555123456" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-2xl py-4 flex flex-col items-center gap-2 transition-all"
            >
              <MessageCircle className="w-6 h-6 text-white" />
              <span className="text-sm">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-base text-gray-900 mb-4">الأسئلة الشائعة</h2>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-900 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all flex items-center justify-between">
                <span>كيف أطلب خدمة توصيل؟</span>
                <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-gray-600 p-4">
                يمكنك طلب خدمة توصيل من خلال الضغط على زر "شحن طرد" في الشريط السفلي، ثم اختيار نوع الخدمة وملء بيانات الطرد والمستلم.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-900 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all flex items-center justify-between">
                <span>هل الشحنات مؤمنة؟</span>
                <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-gray-600 p-4">
                نعم، جميع شحناتنا مؤمنة بالكامل ومتتبعة على مدار الساعة لضمان وصولها بأمان.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-900 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all flex items-center justify-between">
                <span>هل يمكنني إلغاء الطلب؟</span>
                <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-gray-600 p-4">
                نعم، يمكنك إلغاء الطلب قبل استلام المندوب للطرد دون أي رسوم إضافية.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-900 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all flex items-center justify-between">
                <span>ما هي طرق الدفع المتاحة؟</span>
                <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-gray-600 p-4">
                حالياً نوفر الدفع النقدي عند الاستلام. قريباً سنضيف طرق دفع إلكترونية.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-900 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all flex items-center justify-between">
                <span>كيف أتتبع شحنتي؟</span>
                <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-sm text-gray-600 p-4">
                سيتم إرسال رقم التتبع لك عبر الرسائل النصية فور استلام المندوب للطرد، ويمكنك متابعة الشحنة من خلال قسم "شحناتي".
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-base text-gray-900 mb-4">معلومات التواصل</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-0.5">البريد الإلكتروني</p>
                <p className="text-sm text-gray-900">support@melindashimabukuro.shop</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-0.5">رقم الجوال</p>
                <p className="text-sm text-gray-900">+966 555 123 456</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-violet-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-0.5">الموقع الإلكتروني</p>
                <a 
                  href="https://melindashimabukuro.shop" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-purple-600 hover:text-purple-700"
                >
                  melindashimabukuro.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-purple-600" />
            <h2 className="text-base text-gray-900">ساعات العمل</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">السبت - الخميس</span>
              <span className="text-gray-900 font-medium">8:00 ص - 10:00 م</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">الجمعة</span>
              <span className="text-gray-900 font-medium">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
