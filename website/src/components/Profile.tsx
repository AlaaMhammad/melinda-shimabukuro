import { User } from '../App';
import { UserCircle2, HelpCircle, LogOut, Trash2, ChevronLeft, Shield, FileText, Star } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="p-6 pb-24 bg-gradient-to-b from-purple-50/50 to-white min-h-screen" dir="rtl">
      {/* Profile Header */}
      <div className="relative bg-white rounded-3xl p-6 mb-6 shadow-sm border border-gray-100 overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-br from-purple-600 to-pink-600"></div>
        
        {/* Profile content */}
        <div className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4">
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
              />
              <div className="absolute -bottom-1 -right-1 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full p-2 shadow-md">
                <Star className="w-4 h-4 text-white fill-white" />
              </div>
            </div>
            <h2 className="text-xl text-gray-900 mb-1">{user.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{user.email}</p>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 text-white px-4 py-2 rounded-full shadow-sm">
              <Star className="w-4 h-4 fill-white" />
              <span className="text-sm font-medium">عميل مميز</span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="space-y-3 mb-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <button 
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors" 
            onClick={onAccountInfo}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <UserCircle2 className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-900">معلومات الحساب</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
          
          <div className="border-t border-gray-100"></div>
          
          <button 
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors" 
            onClick={onHelp}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-pink-600" />
              </div>
              <span className="text-gray-900">المساعدة والدعم</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* App Info */}
      <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm border border-gray-100">
        <h3 className="text-sm text-gray-500 mb-3">معلومات التطبيق</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">الإصدار</span>
            <span className="text-gray-900 font-medium">1.0.0</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">اللغة</span>
            <span className="text-gray-900 font-medium">العربية</span>
          </div>
        </div>
      </div>

      {/* Legal Links */}
      <div className="space-y-2 mb-6">
        <button
          onClick={onPrivacy}
          className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-700">سياسة الخصوصية</span>
          </div>
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>
        
        <button
          onClick={onTerms}
          className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-700">الشروط والأحكام</span>
          </div>
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full bg-red-50 hover:bg-red-100 text-red-600 rounded-xl py-3.5 flex items-center justify-center gap-2 transition-all border border-red-200 mb-3"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">تسجيل الخروج</span>
      </button>

      {/* Delete Account Button */}
      <button
        onClick={onDeleteAccount}
        className="w-full bg-white hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-xl py-3.5 flex items-center justify-center gap-2 transition-all border border-gray-200 hover:border-red-200"
      >
        <Trash2 className="w-5 h-5" />
        <span className="font-medium">حذف الحساب</span>
      </button>

      {/* Footer */}
      <div className="text-center mt-8">
        <p className="text-xs text-gray-400">
          © 2024 MELINDA SHIMABUKURO
        </p>
      </div>
    </div>
  );
}
