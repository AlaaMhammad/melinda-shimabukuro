import { useState } from 'react';
import { ArrowRight, Bell, Globe, Shield, Info, Download, Trash2, AlertTriangle } from 'lucide-react';

interface SettingsProps {
  onBack: () => void;
  onLogout?: () => void;
}

export function Settings({ onBack, onLogout }: SettingsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [notifications, setNotifications] = useState({
    orders: true,
    offers: true,
    email: false
  });
  const [privacy, setPrivacy] = useState({
    location: true,
    history: true
  });

  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('orders');
    localStorage.removeItem('user');
    
    // تسجيل الخروج
    if (onLogout) {
      onLogout();
    }
    
    setShowDeleteConfirm(false);
  };

  const cancelDeleteAccount = () => {
    setShowDeleteConfirm(false);
  };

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
        <h1 className="text-xl text-gray-900">الإعدادات</h1>
      </div>

      <div className="space-y-4">
        {/* Notifications */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-purple-600" />
            <h2 className="text-base text-gray-900">الإشعارات</h2>
          </div>
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">إشعارات الطلبات</span>
              <input 
                type="checkbox" 
                checked={notifications.orders}
                onChange={(e) => setNotifications({...notifications, orders: e.target.checked})}
                className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" 
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">إشعارات العروض</span>
              <input 
                type="checkbox" 
                checked={notifications.offers}
                onChange={(e) => setNotifications({...notifications, offers: e.target.checked})}
                className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" 
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">إشعارات البريد الإلكتروني</span>
              <input 
                type="checkbox" 
                checked={notifications.email}
                onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" 
              />
            </label>
          </div>
        </div>

        {/* Language */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-5 h-5 text-purple-600" />
            <h2 className="text-base text-gray-900">اللغة</h2>
          </div>
          <select className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none transition-all">
            <option value="ar">العربية</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-purple-600" />
            <h2 className="text-base text-gray-900">الخصوصية</h2>
          </div>
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">مشاركة الموقع</span>
              <input 
                type="checkbox" 
                checked={privacy.location}
                onChange={(e) => setPrivacy({...privacy, location: e.target.checked})}
                className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" 
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">حفظ سجل الطلبات</span>
              <input 
                type="checkbox" 
                checked={privacy.history}
                onChange={(e) => setPrivacy({...privacy, history: e.target.checked})}
                className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" 
              />
            </label>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-5 h-5 text-purple-600" />
            <h2 className="text-base text-gray-900">معلومات التطبيق</h2>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">الإصدار</span>
              <span className="text-gray-900 font-medium">1.0.0</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">آخر تحديث</span>
              <span className="text-gray-900 font-medium">2024-11-29</span>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-base text-gray-900 mb-3">إدارة البيانات</h2>
          <div className="space-y-2">
            <button className="w-full flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl py-3 transition-all border border-gray-200 text-sm">
              <Download className="w-4 h-4" />
              <span>تصدير بياناتي</span>
            </button>
            <button className="w-full flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl py-3 transition-all border border-gray-200 text-sm">
              <Trash2 className="w-4 h-4" />
              <span>مسح ذاكرة التخزين المؤقت</span>
            </button>
          </div>
        </div>

        {/* Delete Account - Highlighted */}
        <div className="bg-red-50 rounded-2xl p-5 shadow-sm border border-red-100">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h2 className="text-base text-red-900">حذف الحساب</h2>
          </div>
          <p className="text-xs text-red-700 mb-4 leading-relaxed">
            تحذير: حذف الحساب سيؤدي إلى إزالة جميع بياناتك نهائياً بما في ذلك سجل الطلبات والمعلومات الشخصية. هذا الإجراء لا يمكن التراجع عنه.
          </p>
          <button 
            onClick={handleDeleteAccount}
            className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl py-3 transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            <span>حذف حسابي نهائياً</span>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn" dir="rtl">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-scaleIn">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-lg text-gray-900 mb-2">تأكيد حذف الحساب</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                هل أنت متأكد أنك تريد حذف حسابك؟
              </p>
            </div>

            <div className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-6">
              <p className="text-xs text-red-900 mb-2 font-medium">
                سيتم حذف البيانات التالية نهائياً:
              </p>
              <ul className="text-xs text-red-700 space-y-1 mr-4">
                <li>• جميع المعلومات الشخصية</li>
                <li>• سجل الطلبات الكامل</li>
                <li>• الإعدادات والتفضيلات</li>
                <li>• جميع البيانات المحفوظة</li>
              </ul>
              <p className="text-xs text-red-900 mt-3 font-medium">
                لا يمكن التراجع عن هذا الإجراء!
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={confirmDeleteAccount}
                className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl py-3 transition-all font-medium"
              >
                نعم، احذف حسابي نهائياً
              </button>
              <button
                onClick={cancelDeleteAccount}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-3 transition-all font-medium"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
