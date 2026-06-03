import React from 'react';
import Link from 'next/link';
import styles from './blog.module.css';
import { allInPersonCourses } from '../../../utils/coursesData';
import Pagination from '../../../components/common/Pagination';

// --- Dummy Data ---
const blogPosts = [
  {
    id: 1,
    title: 'مستقبل العمل: المهارات المطلوبة في عام 2030',
    excerpt: 'استكشف أهم المهارات التي ستبحث عنها الشركات في المستقبل القريب وكيف يمكنك الاستعداد لها من اليوم.',
    category: 'سوق العمل',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
    publishDate: '15 مايو 2026',
    author: allInPersonCourses[0].trainer,
    authorImg: allInPersonCourses[0].instructorImg
  },
  {
    id: 2,
    title: 'القيادة الفعالة في أوقات الأزمات',
    excerpt: 'كيف يمكن للقادة توجيه فرقهم بفاعلية والحفاظ على الإنتاجية العالية في أوقات التغيير السريع والأزمات.',
    category: 'القيادة',
    coverImage: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=800&auto=format&fit=crop',
    publishDate: '10 مايو 2026',
    author: allInPersonCourses[1].trainer,
    authorImg: allInPersonCourses[1].instructorImg
  },
  {
    id: 3,
    title: 'الذكاء الاصطناعي والموارد البشرية',
    excerpt: 'تأثير التكنولوجيا الحديثة والذكاء الاصطناعي على استراتيجيات التوظيف وتطوير المواهب في المؤسسات.',
    category: 'التقنية',
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
    publishDate: '02 مايو 2026',
    author: allInPersonCourses[2].trainer,
    authorImg: allInPersonCourses[2].instructorImg
  },
  {
    id: 4,
    title: 'أهمية التعليم المستمر في العصر الرقمي',
    excerpt: 'لماذا يعتبر التعليم المستمر وتطوير المهارات ضرورة حتمية للنجاح الوظيفي في عالم تتسارع فيه التطورات التكنولوجية.',
    category: 'تعليم',
    coverImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    publishDate: '28 أبريل 2026',
    author: allInPersonCourses[3].trainer,
    authorImg: allInPersonCourses[3].instructorImg
  },
  {
    id: 5,
    title: 'كيف تبني علامة تجارية شخصية قوية؟',
    excerpt: 'نصائح واستراتيجيات عملية لبناء وإدارة هويتك المهنية على الإنترنت لجذب أفضل الفرص الوظيفية.',
    category: 'التسويق الشخصي',
    coverImage: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop',
    publishDate: '20 أبريل 2026',
    author: allInPersonCourses[4].trainer,
    authorImg: allInPersonCourses[4].instructorImg
  },
  {
    id: 6,
    title: 'أساسيات إدارة المشاريع الحديثة',
    excerpt: 'مقدمة شاملة لأهم منهجيات إدارة المشاريع الحديثة مثل الأجايل (Agile) وكيفية تطبيقها في بيئة العمل.',
    category: 'إدارة المشاريع',
    coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop',
    publishDate: '12 أبريل 2026',
    author: allInPersonCourses[5].trainer,
    authorImg: allInPersonCourses[5].instructorImg
  },
  // --- Page 2 Posts ---
  {
    id: 7,
    title: 'فن التفاوض وإقناع الآخرين في بيئة العمل',
    excerpt: 'تعلم كيف تُدير النقاشات بفعالية، وتصل إلى اتفاقيات مُرضية للطرفين باستخدام أساليب التفاوض الاحترافية.',
    category: 'مهارات ناعمة',
    coverImage: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop',
    publishDate: '05 أبريل 2026',
    author: allInPersonCourses[0].trainer,
    authorImg: allInPersonCourses[0].instructorImg
  },
  {
    id: 8,
    title: 'الصحة النفسية في مكان العمل: دليل المدير',
    excerpt: 'كيف يستطيع القادة بناء بيئة عمل صحية داعمة تُعزز رفاهية الموظفين وترفع مستوى الإنتاجية الكلية للفريق.',
    category: 'الموارد البشرية',
    coverImage: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=800&auto=format&fit=crop',
    publishDate: '28 مارس 2026',
    author: allInPersonCourses[1].trainer,
    authorImg: allInPersonCourses[1].instructorImg
  },
  {
    id: 9,
    title: 'استراتيجيات التسويق الرقمي للمؤسسات الصغيرة',
    excerpt: 'دليل عملي يشرح أبرز أدوات التسويق الرقمي وكيف يمكن للشركات الصغيرة استثمارها لتوسيع قاعدة عملائها.',
    category: 'التسويق',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    publishDate: '20 مارس 2026',
    author: allInPersonCourses[2].trainer,
    authorImg: allInPersonCourses[2].instructorImg
  },
  {
    id: 10,
    title: 'بيانات ضخمة: كيف تتخذ قرارات أفضل بالأرقام',
    excerpt: 'استكشف كيف تُحوّل المؤسسات البيانات الضخمة إلى رؤى قابلة للتنفيذ تُحسّن الأداء وتدعم القرارات الاستراتيجية.',
    category: 'تحليل البيانات',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    publishDate: '10 مارس 2026',
    author: allInPersonCourses[3].trainer,
    authorImg: allInPersonCourses[3].instructorImg
  },
  {
    id: 11,
    title: 'التحول الرقمي: من أين تبدأ؟',
    excerpt: 'خارطة طريق واضحة للمؤسسات التي تريد اعتناق التحول الرقمي، مع أبرز التحديات والحلول العملية للتغلب عليها.',
    category: 'التقنية',
    coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop',
    publishDate: '02 مارس 2026',
    author: allInPersonCourses[4].trainer,
    authorImg: allInPersonCourses[4].instructorImg
  },
  {
    id: 12,
    title: 'ريادة الأعمال: الأخطاء التي يجب تجنبها',
    excerpt: 'تعرف على أكثر الأخطاء شيوعاً التي يقع فيها رواد الأعمال في مراحلهم الأولى، وكيف تتجنبها لضمان نجاح مشروعك.',
    category: 'ريادة الأعمال',
    coverImage: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=800&auto=format&fit=crop',
    publishDate: '22 فبراير 2026',
    author: allInPersonCourses[5].trainer,
    authorImg: allInPersonCourses[5].instructorImg
  }
];

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams;
  const pageStr = resolvedSearchParams?.page;
  const page = parseInt(typeof pageStr === 'string' ? pageStr : '1', 10) || 1;
  const postsPerPage = 6;
  const totalPages = Math.ceil(blogPosts.length / postsPerPage);
  const currentPosts = blogPosts.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>استكشف وتعلم</span>
            <h1 className={styles.title}>
              أحدث <span className={styles.highlight}>المقالات</span> والرؤى
            </h1>
            <p className={styles.subtitle}>
              اكتشف أحدث المقالات التعليمية والتخصصية، وتعرف على توجهات سوق العمل والمهارات المطلوبة لتعزيز مسارك المهني.
            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <div className={styles.decorativeShape1}></div>
              <div className={styles.decorativeShape3}></div>
              <div className={styles.heroImageContainer}>
                <img
                  src="/Image_3.jpg"
                  alt="مساحة عمل رقمية"
                  className={styles.heroImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className={`container ${styles.mainContent}`}>
        {/* Sidebar Filters */}
        <aside className={styles.sidebar}>
          <div className={styles.filterGroup}>
            <h3>التصنيفات</h3>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> سوق العمل
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> القيادة
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> التقنية
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> تعليم
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> التسويق الشخصي
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> إدارة المشاريع
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> مهارات ناعمة
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> الموارد البشرية
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> ريادة الأعمال
            </label>
          </div>

          <button className="btn-primary" style={{ width: '100%' }}>تطبيق</button>
        </aside>

        {/* Blog Grid */}
        <div>
          <div className={styles.coursesGrid}>
            {currentPosts.map((post) => (
              <div key={post.id} className={styles.courseCard}>
                {/* Card Cover */}
                <div className={styles.cardCover}>
                  <img src={post.coverImage} alt={post.title} className={styles.coverImage} />
                  <div className={styles.locationBadge}>
                    {post.category}
                  </div>
                </div>

                {/* Card Info */}
                <div className={styles.cardContent}>
                  <h3 className={styles.courseTitle}>{post.title}</h3>
                  <p className={styles.courseDescription}>{post.excerpt}</p>

                  <div className={styles.trainerInfo}>
                    <div className={styles.trainerProfile}>
                      <img src={post.authorImg} alt={post.author} className={styles.trainerImage} />
                      <span className={styles.trainerName}>بقلم: {post.author}</span>
                    </div>
                    <span className={styles.publishDate}>{post.publishDate}</span>
                  </div>

                  {/* Footer CTA */}
                  <div className={styles.cardFooter}>
                    <Link href={`/blog/${post.id}`} className={`btn-primary ${styles.detailsBtn}`} style={{ width: '100%', textAlign: 'center' }}>
                      اقرأ المزيد
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <Pagination currentPage={page} totalPages={totalPages} />
        </div>
      </div>
    </div>
  );
}
