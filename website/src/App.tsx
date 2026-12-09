import { useState, useEffect } from 'react';
import { Home, Package, Clock, User } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogPost } from './components/BlogPost';

export type ServiceType = 'standard' | 'express' | 'urgent' | 'vip';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  fromCity: string;
  toCity: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  weight?: number;
  packageType?: string;
  recipientName?: string;
  recipientPhone?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'standard',
    date: '2024-12-05',
    time: '10:00',
    fromCity: 'الرياض',
    toCity: 'جدة',
    address: 'شارع الملك فهد، الرياض',
    status: 'completed',
    price: 85,
    details: 'طرد متوسط الحجم - 5 كجم',
    weight: 5,
    packageType: 'ملابس',
    recipientName: 'أحمد محمد',
    recipientPhone: '0501234567'
  },
  {
    id: '2',
    serviceType: 'express',
    date: '2024-12-01',
    time: '08:00',
    fromCity: 'الدمام',
    toCity: 'الرياض',
    address: 'شارع العليا، الدمام',
    status: 'completed',
    price: 120,
    details: 'طرد صغير - 2 كجم',
    weight: 2,
    packageType: 'وثائق',
    recipientName: 'فاطمة علي',
    recipientPhone: '0557654321'
  },
  {
    id: '3',
    serviceType: 'urgent',
    date: '2024-12-07',
    time: '18:00',
    fromCity: 'جدة',
    toCity: 'مكة المكرمة',
    address: 'حي النعيم، جدة',
    status: 'in-progress',
    price: 95,
    details: 'طرد متوسط - 8 كجم',
    weight: 8,
    packageType: 'أدوات إلكترونية',
    recipientName: 'خالد عبدالله',
    recipientPhone: '0503456789'
  },
  {
    id: '4',
    serviceType: 'standard',
    date: '2024-11-28',
    time: '14:00',
    fromCity: 'الطائف',
    toCity: 'الرياض',
    address: 'شارع الحويه، الطائف',
    status: 'completed',
    price: 75,
    details: 'طرد كبير - 15 كجم',
    weight: 15,
    packageType: 'أغذية',
    recipientName: 'سارة حسن',
    recipientPhone: '0559876543'
  },
  {
    id: '5',
    serviceType: 'vip',
    date: '2024-12-06',
    time: '09:00',
    fromCity: 'الرياض',
    toCity: 'الدمام',
    address: 'حي الملقا، الرياض',
    status: 'in-progress',
    price: 200,
    details: 'طرد قيّم - 3 كجم',
    weight: 3,
    packageType: 'مجوهرات',
    recipientName: 'محمد الأحمد',
    recipientPhone: '0502345678'
  },
  {
    id: '6',
    serviceType: 'express',
    date: '2024-11-25',
    time: '08:00',
    fromCity: 'أبها',
    toCity: 'جدة',
    address: 'شارع الملك فيصل، أبها',
    status: 'completed',
    price: 140,
    details: 'طرد متوسط - 7 كجم',
    weight: 7,
    packageType: 'كتب',
    recipientName: 'نورة سعيد',
    recipientPhone: '0551234567'
  },
  {
    id: '7',
    serviceType: 'standard',
    date: '2024-11-22',
    time: '16:00',
    fromCity: 'المدينة المنورة',
    toCity: 'الرياض',
    address: 'شارع سلطانة، المدينة المنورة',
    status: 'completed',
    price: 90,
    details: 'طرد متوسط - 6 كجم',
    weight: 6,
    packageType: 'هدايا',
    recipientName: 'عبدالرحمن علي',
    recipientPhone: '0508765432'
  },
  {
    id: '8',
    serviceType: 'urgent',
    date: '2024-12-08',
    time: '19:00',
    fromCity: 'الخبر',
    toCity: 'الرياض',
    address: 'شارع الملك عبدالله، الخبر',
    status: 'pending',
    price: 110,
    details: 'طرد متوسط - 4 كجم',
    weight: 4,
    packageType: 'أدوية',
    recipientName: 'مريم يوسف',
    recipientPhone: '0556543210'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@melindashimabukuro.shop';

export default function App() {
  const [viewMode, setViewMode] = useState<'landing' | 'app' | 'blog' | 'blog-post'>('landing');
  const [selectedBlogPost, setSelectedBlogPost] = useState<number | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  const handleGoToLogin = () => {
    setViewMode('app');
  };

  const handleBackToLanding = () => {
    setViewMode('landing');
  };

  const handleGoToBlog = () => {
    setViewMode('blog');
  };

  const handleReadBlogPost = (postId: number) => {
    setSelectedBlogPost(postId);
    setViewMode('blog-post');
  };

  const handleBackToBlog = () => {
    setViewMode('blog');
    setSelectedBlogPost(null);
  };

  // عرض الموقع التعريفي
  if (viewMode === 'landing') {
    return <LandingPage onLogin={handleGoToLogin} onBlog={handleGoToBlog} />;
  }

  // عرض المدونة
  if (viewMode === 'blog') {
    return <Blog onBack={handleBackToLanding} onReadPost={handleReadBlogPost} />;
  }

  // عرض مقال المدونة
  if (viewMode === 'blog-post' && selectedBlogPost) {
    return <BlogPost postId={selectedBlogPost} onBack={handleBackToBlog} />;
  }

  // باقي كود التطبيق
  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onBackToLanding={handleBackToLanding}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-amber-600"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'home' 
                ? 'text-purple-600 scale-110' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Home className="text-2xl" />
            <span className="text-xs">الرئيسية</span>
          </button>
          <button
            onClick={() => setCurrentScreen('service')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'text-purple-600 scale-110' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Package className="text-2xl" />
            <span className="text-xs">شحن طرد</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'history' 
                ? 'text-purple-600 scale-110' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Clock className="text-2xl" />
            <span className="text-xs">شحناتي</span>
          </button>
          <button
            onClick={() => setCurrentScreen('profile')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'profile' 
                ? 'text-purple-600 scale-110' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <User className="text-2xl" />
            <span className="text-xs">حسابي</span>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}