import { Package, Zap, Crown, Truck, TrendingUp, CheckCircle2, Shield } from 'lucide-react';
import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'standard': return 'توصيل عادي';
      case 'express': return 'توصيل سريع';
      case 'urgent': return 'توصيل مستعجل';
      case 'vip': return 'توصيل VIP';
      default: return 'خدمة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'standard': return Package;
      case 'express': return Truck;
      case 'urgent': return Zap;
      case 'vip': return Crown;
      default: return Package;
    }
  };

  return (
    <div className="p-6 pb-24 bg-gradient-to-b from-purple-50/50 to-white min-h-screen" dir="rtl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white">
            <span className="text-2xl font-bold">M</span>
          </div>
          <div>
            <h1 className="text-2xl text-gray-900 mb-0">مرحباً بك</h1>
            <p className="text-sm text-gray-500">خدمة توصيل موثوقة وسريعة</p>
          </div>
        </div>
      </div>

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg text-gray-900 mb-4">الشحنات الجارية</h2>
          <div className="space-y-3">
            {pendingOrders.map(order => {
              const ServiceIcon = getServiceIcon(order.serviceType);
              return (
                <div 
                  key={order.id} 
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                        <ServiceIcon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          {getServiceName(order.serviceType)}
                        </p>
                        <p className="text-xs text-gray-500">{order.date}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                      order.status === 'in-progress' 
                        ? 'bg-blue-50 text-blue-700' 
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {order.status === 'in-progress' ? 'قيد التوصيل' : 'قيد المعالجة'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <span className="text-gray-400">من</span>
                    <span className="font-medium">{order.fromCity}</span>
                    <span className="text-gray-300">→</span>
                    <span className="font-medium">{order.toCity}</span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{order.weight} كجم</span>
                      <span>•</span>
                      <span>{order.packageType}</span>
                    </div>
                    <p className="text-base font-semibold text-purple-600">{order.price} ريال</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Services Grid */}
      <div className="mb-8">
        <h2 className="text-lg text-gray-900 mb-4">الخدمات المتاحة</h2>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onSelectService}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:scale-[1.02] transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-3 group-hover:bg-purple-600 transition-colors">
              <Package className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">توصيل عادي</h3>
            <p className="text-xs text-gray-500">24-48 ساعة</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:scale-[1.02] transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center mb-3 group-hover:bg-pink-600 transition-colors">
              <Truck className="w-6 h-6 text-pink-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">توصيل سريع</h3>
            <p className="text-xs text-gray-500">12 ساعة</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:scale-[1.02] transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center mb-3 group-hover:bg-rose-600 transition-colors">
              <Zap className="w-6 h-6 text-rose-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">توصيل مستعجل</h3>
            <p className="text-xs text-gray-500">6 ساعات</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:scale-[1.02] transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center mb-3 group-hover:bg-violet-600 transition-colors">
              <Crown className="w-6 h-6 text-violet-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">توصيل VIP</h3>
            <p className="text-xs text-gray-500">خدمة مميزة</p>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mb-8">
        <h2 className="text-lg text-gray-900 mb-4">نظرة عامة</h2>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-2xl font-semibold text-gray-900 mb-1">{orders.length}</p>
            <p className="text-xs text-gray-500">إجمالي الشحنات</p>
          </div>
          
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-semibold text-gray-900 mb-1">
              {orders.filter(o => o.status === 'completed').length}
            </p>
            <p className="text-xs text-gray-500">مكتملة</p>
          </div>
          
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center mx-auto mb-2">
              <Package className="w-5 h-5 text-pink-600" />
            </div>
            <p className="text-2xl font-semibold text-gray-900 mb-1">
              {orders.filter(o => o.status === 'pending' || o.status === 'in-progress').length}
            </p>
            <p className="text-xs text-gray-500">جارية</p>
          </div>
        </div>
      </div>

      {/* Safety Badge */}
      <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-5 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium mb-1">توصيل آمن ومضمون</p>
            <p className="text-xs opacity-90">
              جميع شحناتك مؤمنة ومتتبعة على مدار الساعة
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
