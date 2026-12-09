import { ArrowRight, Shield, Lock, Eye, Database, Bell, FileText } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="p-6 pb-24 bg-gradient-to-b from-purple-50/50 to-white min-h-screen" dir="rtl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-lg">
            <span className="text-2xl font-bold">M</span>
          </div>
          <div>
            <h1 className="text-xl text-gray-900 font-medium">سياسة الخصوصية</h1>
            <p className="text-xs text-gray-500 mt-0.5">MELINDA SHIMABUKURO</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          {/* Intro */}
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-5 text-white">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-6 h-6" />
              <p className="text-sm font-medium">آخر تحديث: 8 ديسمبر 2024</p>
            </div>
            <p className="text-sm opacity-90 leading-relaxed">
              نحن في MELINDA SHIMABUKURO نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه اسياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          {/* البيانات التي نجمعها */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">البيانات التي نجمعها</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5 space-y-4">
              <div>
                <p className="text-sm text-gray-900 font-medium mb-2">أ. البيانات الشخصية:</p>
                <ul className="space-y-1 text-sm text-gray-600 mr-4">
                  <li>• الاسم الكامل</li>
                  <li>• البريد الإلكتروني</li>
                  <li>• رقم الجوال</li>
                  <li>• عنوان الاستلام والتسليم</li>
                  <li>• الصورة الشخصية (اختياري)</li>
                </ul>
              </div>
              
              <div>
                <p className="text-sm text-gray-900 font-medium mb-2">ب. بيانات الاستخدام:</p>
                <ul className="space-y-1 text-sm text-gray-600 mr-4">
                  <li>• تاريخ ووقت استخدام التطبيق</li>
                  <li>• الصفحات والخدمات التي تتصفحها</li>
                  <li>• نوع الجهاز ونظام التشغيل</li>
                  <li>• عنوان IP</li>
                </ul>
              </div>
            </div>
          </div>

          {/* كيفية استخدام البيانات */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Eye className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">كيفية استخدام البيانات</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>تقديم وتحسين خدماتنا</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>معالجة طلباتك وتوصيل الطرود</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>التواصل معك بخصوص خدماتنا</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>إرسال إشعارات مهمة عن حالة طلباتك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>تحسين أمان التطبيق ومنع الاحتيال</span>
                </li>
              </ul>
            </div>
          </div>

          {/* حماية البيانات */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Lock className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">حماية البيانات</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                نستخدم أحدث معايير الأمان لحماية بياناتك:
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>تشفير البيانات أثناء النقل والتخزين</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>خوادم آمنة ومحمية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>مراجعة أمنية دورية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>وصول محدود للموظفين المصرح لهم فقط</span>
                </li>
              </ul>
            </div>
          </div>

          {/* حقوقك */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">حقوقك</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>الوصول إلى بياناتك الشخصية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>تصحيح أو تحديث معلوماتك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>حذف حسابك وبياناتك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>الاعتراض على معالجة بياناتك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>تصدير بياناتك</span>
                </li>
              </ul>
            </div>
          </div>

          {/* ملفات تعريف الارتباط */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Bell className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">ملفات تعريف الارتباط (Cookies)</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <p className="text-sm text-gray-600 leading-relaxed">
                نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتذكر تفضيلاتك. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك.
              </p>
            </div>
          </div>

          {/* التواصل */}
          <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100">
            <h2 className="text-base text-gray-900 mb-3">تواصل معنا</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا:
            </p>
            <p className="text-sm text-gray-700">
              <strong>البريد الإلكتروني:</strong>{' '}
              <a href="mailto:privacy@melindashimabukuro.shop" className="text-purple-600 hover:text-purple-700">
                privacy@melindashimabukuro.shop
              </a>
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>الهاتف:</strong> +966 555 123 456
            </p>
          </div>

          {/* التحديثات */}
          <div className="text-center text-xs text-gray-500 pt-4 border-t border-gray-200">
            <p>قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات مهمة.</p>
          </div>
        </div>
      </div>
    </div>
  );
}