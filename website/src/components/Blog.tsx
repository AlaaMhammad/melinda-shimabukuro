import { ArrowRight, Calendar, Clock, User, Tag, ExternalLink } from 'lucide-react';

interface BlogProps {
  onBack: () => void;
  onReadPost: (postId: number) => void;
}

export function Blog({ onBack, onReadPost }: BlogProps) {
  const posts = [
    {
      id: 1,
      title: 'كيف طورت Hoska Dev تطبيق MELINDA: رحلة في عالم تطوير تطبيقات التوصيل',
      excerpt: 'نستعرض في هذا المقال الرحلة الكاملة لتطوير تطبيق MELINDA من الفكرة إلى التنفيذ، والتقنيات المستخدمة، والتحديات التي واجهتها شركة Hoska Dev في بناء منصة توصيل طرود احترافية...',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=400&fit=crop',
      author: 'فريق Hoska Dev',
      date: '2025-01-08',
      readTime: '8 دقائق',
      category: 'تطوير التطبيقات',
      tags: ['React', 'TypeScript', 'Mobile Development', 'Hoska Dev']
    },
    {
      id: 2,
      title: 'أفضل ممارسات UX/UI في تطبيقات التوصيل: دروس من تجربة MELINDA',
      excerpt: 'تصميم واجهة المستخدم وتجربة الاستخدام هما حجر الأساس لنجاح أي تطبيق. نتشارك معكم الدروس المستفادة والممارسات التي اتبعتها Hoska Dev في تصميم تطبيق MELINDA لضمان تجربة استخدام سلسة...',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
      author: 'فريق التصميم - Hoska Dev',
      date: '2025-01-05',
      readTime: '10 دقائق',
      category: 'تصميم وتجربة المستخدم',
      tags: ['UX/UI', 'Design', 'User Experience', 'Hoska Dev']
    },
    {
      id: 3,
      title: 'React و TypeScript: بناء تطبيقات ويب حديثة وقابلة للتطوير',
      excerpt: 'استكشف كيف استخدمت Hoska Dev مزيج React و TypeScript في بناء تطبيق MELINDA، مع نظرة عميقة على الأنماط البرمجية، إدارة الحالة، والممارسات الأفضل التي تضمن كود نظيف وقابل للصيانة...',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
      author: 'المهندس محمد - Hoska Dev',
      date: '2025-01-03',
      readTime: '12 دقيقة',
      category: 'البرمجة والتطوير',
      tags: ['React', 'TypeScript', 'Web Development', 'Hoska Dev']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white" dir="rtl">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <span className="text-lg font-bold text-white">M</span>
              </div>
              <div>
                <h1 className="font-semibold text-gray-900">مدونة MELINDA</h1>
                <p className="text-xs text-gray-500">مقالات تقنية وبرمجية</p>
              </div>
            </div>
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <span className="text-sm">العودة للرئيسية</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">مدونة التقنية والبرمجة</h1>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto">
            مقالات متخصصة في تطوير التطبيقات، تجربة المستخدم، وأحدث تقنيات البرمجة
          </p>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm">
            <span className="opacity-90">مدعوم من</span>
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-semibold underline hover:text-purple-200 flex items-center gap-1"
            >
              Hoska Dev
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Blog Posts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article 
              key={post.id} 
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all group cursor-pointer"
              onClick={() => onReadPost(post.id)}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-purple-600 text-white px-3 py-1 rounded-lg text-xs font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{post.author}</span>
                  </div>
                  <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center gap-1">
                    <span>اقرأ المزيد</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <span key={index} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">هل لديك مشروع برمجي؟</h2>
          <p className="text-lg text-gray-600 mb-8">
            تواصل مع فريق Hoska Dev لتحويل أفكارك إلى تطبيقات احترافية
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all flex items-center gap-2"
            >
              <span>زر موقع Hoska Dev</span>
              <ExternalLink className="w-5 h-5" />
            </a>
            <button
              onClick={onBack}
              className="bg-white text-gray-900 px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all"
            >
              العودة للصفحة الرئيسية
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-400">
            © 2025 MELINDA SHIMABUKURO. Powered by{' '}
            <a 
              href="https://hoskadev.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
