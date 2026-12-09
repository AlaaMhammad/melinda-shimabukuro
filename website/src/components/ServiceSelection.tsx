import { ServiceType } from '../App';
import { Package, Truck, Zap, Crown, CheckCircle2, ArrowLeft } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'standard' as ServiceType,
      name: 'توصيل عادي',
      description: 'توصيل خلال 24-48 ساعة',
      icon: Package,
      price: 'من 50 ريال',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      features: ['توصيل آمن', 'تتبع الشحنة', 'تأمين شامل', 'خدمة عملاء']
    },
    {
      id: 'express' as ServiceType,
      name: 'توصيل سريع',
      icon: Truck,
      description: 'توصيل خلال 12 ساعة',
      price: 'من 100 ريال',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
      iconColor: 'text-pink-600',
      features: ['توصيل سريع', 'أولوية التوصيل', 'تتبع لحظي', 'ضمان الوقت']
    },
    {
      id: 'urgent' as ServiceType,
      name: 'توصيل مستعجل',
      icon: Zap,
      description: 'توصيل خلال 6 ساعات',
      price: 'من 80 ريال',
      color: 'from-rose-500 to-pink-600',
      bgColor: 'bg-rose-50',
      iconColor: 'text-rose-600',
      features: ['توصيل فوري', 'أولوية قصوى', 'تتبع مباشر', 'توصيل مضمون']
    },
    {
      id: 'vip' as ServiceType,
      name: 'توصيل VIP',
      icon: Crown,
      description: 'خدمة توصيل مميزة للطرود القيمة',
      price: 'من 150 ريال',
      color: 'from-violet-500 to-purple-600',
      bgColor: 'bg-violet-50',
      iconColor: 'text-violet-600',
      features: ['عناية خاصة', 'تغليف احترافي', 'تأمين إضافي', 'مندوب مخصص']
    }
  ];

  return (
    <div className="p-6 pb-24 bg-gradient-to-b from-purple-50/50 to-white min-h-screen" dir="rtl">
      <div className="mb-8">
        <h1 className="text-2xl text-gray-900 mb-2">اختر نوع الخدمة</h1>
        <p className="text-sm text-gray-500">اختر الخدمة المناسبة لاحتياجاتك</p>
      </div>

      <div className="space-y-4">
        {services.map(service => {
          const ServiceIcon = service.icon;
          return (
            <div
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all cursor-pointer active:scale-[0.98]"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${service.color} p-6 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 opacity-10">
                  <ServiceIcon className="w-32 h-32" />
                </div>
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                        <ServiceIcon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl text-white mb-1">{service.name}</h2>
                        <p className="text-sm text-white/90">{service.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-lg text-white font-medium">{service.price}</p>
                    <div className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-sm transition-colors">
                      <span>احجز الآن</span>
                      <ArrowLeft className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Features */}
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-3">المميزات:</p>
                <div className="grid grid-cols-2 gap-3">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Card */}
      <div className="mt-6 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-6 text-white shadow-lg">
        <h3 className="text-lg mb-2">الأمان أولاً</h3>
        <p className="text-sm opacity-90">
          جميع شحناتك مؤمنة بالكامل ومتتبعة على مدار الساعة مع ضمان التوصيل في الوقت المحدد
        </p>
      </div>
    </div>
  );
}
