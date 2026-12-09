import { ArrowRight, FileText, CheckCircle2, XCircle, AlertTriangle, Scale } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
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
        <h1 className="text-xl text-gray-900">الشروط والأحكام</h1>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          {/* Intro */}
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-5 text-white">
            <div className="flex items-center gap-3 mb-3">
              <FileText className="w-6 h-6" />
              <p className="text-sm font-medium">آخر تحديث: 8 ديسمبر 2024</p>
            </div>
            <p className="text-sm opacity-90 leading-relaxed">
              مرحباً بك في MELINDA SHIMABUKURO. باستخدامك لخدماتنا، فإنك توافق على الشروط والأحكام التالية. يرجى قراءتها بعناية.
            </p>
          </div>

          {/* قبول الشروط */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">قبول الشروط</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <p className="text-sm text-gray-600 leading-relaxed">
                باستخدامك لتطبيق MELINDA SHIMABUKURO والخدمات المقدمة من خلاله، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.
              </p>
            </div>
          </div>

          {/* استخدام الخدمة */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Scale className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">استخدام الخدمة</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>يجب أن تكون لديك 18 سنة على الأقل لاستخدام خدماتنا</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>يجب توفير معلومات دقيقة وصحيحة عند التسجيل</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>أنت مسؤول عن الحفاظ على سرية حسابك وكلمة المرور</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>يجب استخدام الخدمة للأغراض القانونية فقط</span>
                </li>
              </ul>
            </div>
          </div>

          {/* خدمات التوصيل */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">خدمات التوصيل</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>نقدم خدمات توصيل الطرود بين المدن السعودية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>مواعيد التوصيل تقديرية وقد تتأثر بظروف خارجة عن إرادتنا</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>يجب تغليف الطرود بشكل مناسب لضمان سلامتها</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>نحن غير مسؤولين عن المحتويات غير القانونية أو المحظورة</span>
                </li>
              </ul>
            </div>
          </div>

          {/* الأسعار والدفع */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">الأسعار والدفع</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>جميع الأسعار معروضة بالريال السعودي</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>الأسعار تشمل ضريبة القيمة المضافة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>الدفع حالياً متاح نقداً عند الاستلام فقط</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>نحتفظ بالحق في تعديل الأسعار في أي وقت</span>
                </li>
              </ul>
            </div>
          </div>

          {/* الإلغاء والاسترجاع */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <XCircle className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">الإلغاء والاسترجاع</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>يمكن إلغاء الطلب قبل استلام المندوب للطرد دون رسوم</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>بعد استلام الطرد، لا يمكن الإلغاء أو الاسترجاع إلا في حالات خاصة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>يتم مراجعة طلبات الاسترجاع على أساس كل حالة على حدة</span>
                </li>
              </ul>
            </div>
          </div>

          {/* المسؤولية */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-purple-600" />
              <h2 className="text-base text-gray-900">المسؤولية</h2>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>جميع الطرود مؤمنة وفقاً للقيمة المصرح بها</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>نحن غير مسؤولين عن التأخيرات بسبب الظروف القاهرة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>العميل مسؤول عن صحة ودقة المعلومات المقدمة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>لا نتحمل مسؤولية المحتويات الممنوعة أو غير القانونية</span>
                </li>
              </ul>
            </div>
          </div>

          {/* التواصل */}
          <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100">
            <h2 className="text-base text-gray-900 mb-3">تواصل معنا</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              إذا كان لديك أي أسئلة حول الشروط والأحكام، يرجى التواصل معنا:
            </p>
            <p className="text-sm text-gray-700">
              <strong>البريد الإلكتروني:</strong>{' '}
              <a href="mailto:support@melindashimabukuro.shop" className="text-purple-600 hover:text-purple-700">
                support@melindashimabukuro.shop
              </a>
            </p>
            <p className="text-sm text-gray-700 mt-2">
              <strong>الهاتف:</strong> +966 555 123 456
            </p>
          </div>

          {/* التحديثات */}
          <div className="text-center text-xs text-gray-500 pt-4 border-t border-gray-200">
            <p>نحتفظ بالحق في تحديث هذه الشروط في أي وقت. سنخطرك بأي تغييرات مهمة.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
