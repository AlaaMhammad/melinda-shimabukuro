import { User } from '../App';
import { useState } from 'react';
import { ArrowRight, Camera, Mail, User as UserIcon, Save } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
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
        <h1 className="text-xl text-gray-900">معلومات الحساب</h1>
      </div>

      <div className="space-y-4">
        {/* Profile Image */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-500 mb-4">الصورة الشخصية</label>
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                src={formData.photoURL} 
                alt={formData.name}
                className="w-20 h-20 rounded-full"
              />
              <div className="absolute -bottom-1 -right-1 bg-purple-600 rounded-full p-2 shadow-md">
                <Camera className="w-4 h-4 text-white" />
              </div>
            </div>
            <button 
              className="text-sm text-purple-600 hover:text-purple-700 px-4 py-2 rounded-lg hover:bg-purple-50 transition-all" 
              onClick={() => setShowImagePicker(true)}
            >
              تغيير الصورة
            </button>
          </div>
        </div>

        {/* Name */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <UserIcon className="w-4 h-4" />
            الاسم
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none transition-all"
          />
        </div>

        {/* Email */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <label className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Mail className="w-4 h-4" />
            البريد الإلكتروني
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-200 focus:border-purple-400 focus:bg-white focus:outline-none transition-all"
          />
        </div>

        {/* Save Button */}
        <button 
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl py-3.5 transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2" 
          onClick={handleSave}
        >
          <Save className="w-5 h-5" />
          <span>حفظ التغييرات</span>
        </button>
      </div>

      {/* Image Picker Modal */}
      {showImagePicker && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowImagePicker(false)}>
          <div className="bg-white rounded-3xl p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg text-gray-900 mb-4">اختر صورة شخصية جديدة</h3>
            <div className="grid grid-cols-4 gap-3 mb-4">
              {avatarOptions.map((url, index) => (
                <button
                  key={index}
                  onClick={() => handleImageSelect(url)}
                  className="relative rounded-full overflow-hidden hover:ring-4 hover:ring-purple-200 transition-all"
                >
                  <img
                    src={url}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
            <button
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-3 transition-all"
              onClick={() => setShowImagePicker(false)}
            >
              إلغاء
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
