import { useState } from 'react';
import { Order } from '../App';
import { Package, Truck, Zap, Crown, MapPin, Calendar, RefreshCw, TrendingUp } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-100';
      case 'in-progress':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'pending':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'cancelled':
        return 'bg-red-50 text-red-700 border-red-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'قيد التوصيل';
      case 'pending':
        return 'قيد المعالجة';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'standard':
        return 'توصيل عادي';
      case 'express':
        return 'توصيل سريع';
      case 'urgent':
        return 'توصيل مستعجل';
      case 'vip':
        return 'توصيل VIP';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'standard':
        return Package;
      case 'express':
        return Truck;
      case 'urgent':
        return Zap;
      case 'vip':
        return Crown;
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Filter orders based on active filter
  const filteredOrders = sortedOrders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-6 pb-24 bg-gradient-to-b from-purple-50/50 to-white min-h-screen" dir="rtl">
      <div className="mb-8">
        <h1 className="text-2xl text-gray-900 mb-2">شحناتي</h1>
        <p className="text-sm text-gray-500">تاريخ جميع شحناتك</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-5 py-2.5 rounded-xl transition-all text-sm whitespace-nowrap ${
            activeFilter === 'all' 
              ? 'bg-purple-600 text-white shadow-sm' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          الكل ({orders.length})
        </button>
        <button 
          onClick={() => setActiveFilter('in-progress')}
          className={`px-5 py-2.5 rounded-xl transition-all text-sm whitespace-nowrap ${
            activeFilter === 'in-progress' 
              ? 'bg-purple-600 text-white shadow-sm' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          جارية ({orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length})
        </button>
        <button 
          onClick={() => setActiveFilter('completed')}
          className={`px-5 py-2.5 rounded-xl transition-all text-sm whitespace-nowrap ${
            activeFilter === 'completed' 
              ? 'bg-purple-600 text-white shadow-sm' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          مكتملة ({orders.filter(o => o.status === 'completed').length})
        </button>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
          <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
            <Package className="w-10 h-10 text-purple-600" />
          </div>
          <h3 className="text-lg text-gray-900 mb-2">لا توجد شحنات</h3>
          <p className="text-sm text-gray-500">ابدأ بطلب خدمة جديدة</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => {
            const ServiceIcon = getServiceIcon(order.serviceType);
            return (
              <div 
                key={order.id} 
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <ServiceIcon className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 mb-1">
                        {getServiceName(order.serviceType)}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{order.date} - {order.time}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1.5 rounded-full font-medium border ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>
                
                {/* Route */}
                <div className="flex items-center gap-2 mb-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <div className="flex items-center gap-2 text-sm text-gray-700 flex-1">
                    <span className="font-medium">{order.fromCity}</span>
                    <span className="text-gray-300">→</span>
                    <span className="font-medium">{order.toCity}</span>
                  </div>
                </div>

                {/* Details */}
                {order.details && (
                  <p className="text-sm text-gray-600 mb-3 px-3">{order.details}</p>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <p className="text-base font-semibold text-purple-600">{order.price} ريال</p>
                    {order.weight && (
                      <span className="text-xs text-gray-500">{order.weight} كجم</span>
                    )}
                  </div>
                  {order.status === 'completed' && (
                    <button 
                      onClick={() => onReorder(order)}
                      className="flex items-center gap-2 text-sm text-purple-600 hover:text-purple-700 px-3 py-1.5 rounded-lg hover:bg-purple-50 transition-all"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>إعادة الطلب</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Summary Card */}
      {orders.length > 0 && (
        <div className="mt-6 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-base font-medium">ملخص الشحنات</h3>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="opacity-90">إجمالي الشحنات</span>
              <span className="font-semibold">{orders.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="opacity-90">الشحنات المكتملة</span>
              <span className="font-semibold">{orders.filter(o => o.status === 'completed').length}</span>
            </div>
            <div className="flex items-center justify-between text-sm pt-2 border-t border-white/20">
              <span className="opacity-90">إجمالي الإنفاق</span>
              <span className="font-semibold text-lg">
                {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)} ريال
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
