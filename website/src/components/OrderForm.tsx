import { useState } from 'react';
import { ServiceType, Order } from '../App';
import { Package, Truck, Zap, Crown, Calendar, Clock, MapPin, User, Phone, FileText, Shield, ArrowRight } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedWeight, setSelectedWeight] = useState<number>(5);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    fromCity: '',
    toCity: '',
    address: '',
    details: '',
    weight: 5,
    packageType: '',
    recipientName: '',
    recipientPhone: '',
    price: serviceType === 'standard' ? 50 : serviceType === 'express' ? 100 : serviceType === 'urgent' ? 80 : 150
  });

  const serviceName = 
    serviceType === 'standard' ? 'توصيل عادي' : 
    serviceType === 'express' ? 'توصيل سريع' : 
    serviceType === 'urgent' ? 'توصيل مستعجل' :
    'توصيل VIP';

  const ServiceIcon = 
    serviceType === 'standard' ? Package : 
    serviceType === 'express' ? Truck : 
    serviceType === 'urgent' ? Zap :
    Crown;

  const handleWeightChange = (weight: number) => {
    setSelectedWeight(weight);
    setFormData({ ...formData, weight: weight });
    
    // حساب السعر حسب الوزن
    let basePrice = serviceType === 'standard' ? 50 : serviceType === 'express' ? 100 : serviceType === 'urgent' ? 80 : 150;
    
    // زيادة السعر حسب الوزن
    if (weight > 5) {
      basePrice += (weight - 5) * 5; // زيادة 5 ريال لكل كجم إضافي
    }
    
    setFormData({ ...formData, weight: weight, price: Math.round(basePrice) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData
    });
  };

  const cities = [
    'الرياض',
    'جدة',
    'الدمام',
    'مكة المكرمة',
    'المدينة المنورة',
    'الطائف',
    'تبوك',
    'الخبر',
    'أبها',
    'القطيف',
    'الأحساء',
    'الجبيل',
    'ينبع',
    'الخرج',
    'بريدة'
  ];

  const packageTypes = [
    'ملابس',
    'وثائق',
    'أدوات إلكترونية',
    'أغذية',
    'كتب',
    'هدايا',
    'أدوية',
    'مجوهرات',
    'أخرى'
  ];

  return (
    <div className="p-5 pb-24 bg-gradient-to-br from-purple-50 via-pink-50/30 to-white min-h-screen" dir="rtl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-200">
              <ServiceIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-gray-900 font-medium">{serviceName}</h1>
              <p className="text-xs text-gray-500 mt-0.5">املأ البيانات لإتمام الطلب</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Date & Time */}
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-gray-100/50 border border-gray-100/50 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-900">موعد الاستلام</h3>
          </div>
          
          <div>
            <label className="text-xs text-gray-600 mb-2 block">التاريخ</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full bg-gray-50/50 rounded-xl px-4 py-3.5 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all text-sm"
            />
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-2 block">الوقت</label>
            <select
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full bg-gray-50/50 rounded-xl px-4 py-3.5 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all text-sm"
            >
              <option value="">اختر الوقت المناسب</option>
              <option value="08:00">8:00 صباحاً</option>
              <option value="10:00">10:00 صباحاً</option>
              <option value="12:00">12:00 ظهراً</option>
              <option value="14:00">2:00 مساءً</option>
              <option value="16:00">4:00 مساءً</option>
              <option value="18:00">6:00 مساءً</option>
              <option value="20:00">8:00 مساءً</option>
            </select>
          </div>
        </div>

        {/* Cities & Address */}
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-gray-100/50 border border-gray-100/50 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-900">معلومات التوصيل</h3>
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-2 block">من المدينة</label>
            <select
              required
              value={formData.fromCity}
              onChange={(e) => setFormData({ ...formData, fromCity: e.target.value })}
              className="w-full bg-gray-50/50 rounded-xl px-4 py-3.5 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all text-sm"
            >
              <option value="">اختر مدينة الإرسال</option>
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-center py-1">
            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center">
              <ArrowRight className="w-4 h-4 text-purple-600" />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-2 block">إلى المدينة</label>
            <select
              required
              value={formData.toCity}
              onChange={(e) => setFormData({ ...formData, toCity: e.target.value })}
              className="w-full bg-gray-50/50 rounded-xl px-4 py-3.5 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all text-sm"
            >
              <option value="">اختر مدينة الاستلام</option>
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-2 block">عنوان الاستلام التفصيلي</label>
            <input
              type="text"
              required
              placeholder="مثال: شارع الملك فهد، حي العليا، بجوار البنك..."
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full bg-gray-50/50 rounded-xl px-4 py-3.5 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all text-sm placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Package Details */}
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-gray-100/50 border border-gray-100/50 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Package className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-900">تفاصيل الطرد</h3>
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-3 block">الوزن التقريبي</label>
            <div className="grid grid-cols-4 gap-2.5">
              {[1, 2, 5, 10, 15, 20, 25, 30].map((weight) => (
                <button
                  key={weight}
                  type="button"
                  onClick={() => handleWeightChange(weight)}
                  className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                    selectedWeight === weight
                      ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-sm'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/30'
                  }`}
                >
                  <div className="text-center">
                    <div className={`font-semibold text-sm ${
                      selectedWeight === weight ? 'text-purple-700' : 'text-gray-700'
                    }`}>{weight}</div>
                    <div className="text-xs text-gray-500 mt-0.5">كجم</div>
                  </div>
                </button>
              ))}
            </div>
            {selectedWeight > 5 && (
              <div className="mt-3 p-2.5 bg-purple-50 rounded-lg border border-purple-100">
                <p className="text-xs text-purple-700 text-center">
                  💰 زيادة 5 ريال لكل كجم إضافي
                </p>
              </div>
            )}
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-2 block">نوع الطرد</label>
            <select
              required
              value={formData.packageType}
              onChange={(e) => setFormData({ ...formData, packageType: e.target.value })}
              className="w-full bg-gray-50/50 rounded-xl px-4 py-3.5 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all text-sm"
            >
              <option value="">اختر نوع المحتوى</option>
              {packageTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Recipient Info */}
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-gray-100/50 border border-gray-100/50 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <User className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-900">بيانات المستلم</h3>
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-2 block">الاسم الكامل</label>
            <input
              type="text"
              required
              placeholder="أدخل اسم المستلم"
              value={formData.recipientName}
              onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
              className="w-full bg-gray-50/50 rounded-xl px-4 py-3.5 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all text-sm placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="text-xs text-gray-600 mb-2 block">رقم الجوال</label>
            <input
              type="tel"
              required
              placeholder="05xxxxxxxx"
              value={formData.recipientPhone}
              onChange={(e) => setFormData({ ...formData, recipientPhone: e.target.value })}
              className="w-full bg-gray-50/50 rounded-xl px-4 py-3.5 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all text-sm placeholder:text-gray-400 text-left"
              dir="ltr"
            />
          </div>
        </div>

        {/* Additional Details */}
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-gray-100/50 border border-gray-100/50">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <FileText className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-900">ملاحظات إضافية</h3>
            <span className="text-xs text-gray-400 mr-auto">(اختياري)</span>
          </div>
          <textarea
            rows={3}
            placeholder="أي معلومات إضافية عن الطرد أو ملاحظات خاصة..."
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            className="w-full bg-gray-50/50 rounded-xl px-4 py-3 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100 resize-none transition-all text-sm placeholder:text-gray-400"
          />
        </div>

        {/* Price Summary */}
        <div className="bg-gradient-to-br from-purple-600 via-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-xl shadow-purple-200">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-sm font-medium">ملخص التكلفة</h3>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm bg-white/10 rounded-lg px-3 py-2">
              <span className="opacity-90">السعر الأساسي</span>
              <span className="font-medium">{formData.price} ريال</span>
            </div>
            <div className="flex items-center justify-between text-sm bg-white/10 rounded-lg px-3 py-2">
              <span className="opacity-90">ضريبة القيمة المضافة (15%)</span>
              <span className="font-medium">{(formData.price * 0.15).toFixed(2)} ريال</span>
            </div>
            <div className="border-t border-white/20 pt-3 mt-3">
              <div className="flex items-center justify-between bg-white/20 rounded-xl px-4 py-3">
                <span className="font-semibold">المجموع النهائي</span>
                <span className="text-2xl font-bold">{(formData.price * 1.15).toFixed(2)} <span className="text-sm">ريال</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-gray-100/50 border border-gray-100/50">
          <label className="text-sm font-medium text-gray-900 mb-3 block">طريقة الدفع</label>
          <div className="relative">
            <input type="radio" name="payment" id="cash" defaultChecked className="peer sr-only" />
            <label 
              htmlFor="cash"
              className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200 cursor-pointer hover:border-purple-300 transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-2xl shadow-sm">
                💵
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">نقداً عند الاستلام</div>
                <div className="text-xs text-gray-600 mt-0.5">ادفع عند استلام الطرد</div>
              </div>
            </label>
          </div>
        </div>

        {/* Safety Note */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-200/50 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-200">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-900 mb-1.5 font-medium">ضمان الجودة والأمان</p>
              <p className="text-xs text-gray-600 leading-relaxed">
                ✓ سيتم إرسال رقم التتبع عبر الرسائل النصية<br/>
                ✓ جميع الشحنات مؤمنة بالكامل<br/>
                ✓ خدمة عملاء متوفرة على مدار الساعة
              </p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-white hover:bg-gray-50 text-gray-700 rounded-xl py-4 transition-all border-2 border-gray-200 hover:border-gray-300 font-medium text-sm shadow-sm"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl py-4 shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 transition-all font-medium text-sm"
          >
            تأكيد الطلب 🚀
          </button>
        </div>
      </form>
    </div>
  );
}