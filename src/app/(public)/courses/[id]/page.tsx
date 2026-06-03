import React from 'react';
import Link from 'next/link';
import styles from './details.module.css';
import inPersonStyles from '../../in-person-courses/in-person-courses.module.css';

// بيانات تجريبية لعرض التصميم. في بيئة العمل الحقيقية، يتم جلب هذه البيانات بناءً على courseId
const mockCourses: any = {
  'power-bi': {
    title: 'تحليل البيانات المتقدم باستخدام Power BI',
    trainer: 'د. عبد المنعم عبد الوهاب',
    instructorImg: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    type: 'أونلاين بث مباشر',
    location: 'عبر الإنترنت',
    duration: '20 ساعة',
    date: '15 أكتوبر',
    price: '$199',
    originalPrice: '$299',
    description: 'ارتقِ بمسارك المهني واكتشف القوة الكامنة في البيانات مع هذا البرنامج التدريبي الرائد. من خلال منهجية تفاعلية وتطبيق عملي مكثف، ستتمكن من إتقان أداة Microsoft Power BI وتحويل البيانات المعقدة إلى لوحات تحكم تفاعلية وقرارات استراتيجية دقيقة تساهم في تحقيق التفوق المؤسسي.'
  },
  'fallback': {
    title: 'حوكمة الموارد البشرية والذكاء الاصطناعي',
    trainer: 'د. فايزة الحوسيني',
    instructorImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    type: 'حضوري سياحي',
    location: 'اسطنبول، تركيا',
    duration: '5 أيام',
    date: '5 نوفمبر',
    price: '$850',
    originalPrice: '$1200',
    description: 'انطلق في تجربة تدريبية استثنائية تجمع بين عمق المعرفة وروعة الاستكشاف! يقدم لك هذا البرنامج المتقدم أحدث الرؤى الاستراتيجية في دمج الذكاء الاصطناعي مع إدارة الموارد البشرية لرفع كفاءتك المهنية وتمكينك من قيادة التغيير بثقة.\n\nإلى جانب القيمة العلمية الفائقة، يرافق هذا البرنامج الحضوري خدمات راقية تشمل إقامة مريحة وجولة سياحية حصرية لاستكشاف أجمل وأعرق معالم المدينة، لنجعل من رحلة تعلمك ذكرى لا تُنسى.'
  }
};

export default async function CourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  // الحل الفعّال لمشكلة Next.js 15: فك تشفير params لأنها أصبحت Promise
  const resolvedParams = await params;
  const courseId = resolvedParams.id;

  // البحث عن الدورة، وإذا لم تكن موجودة نستخدم البيانات الافتراضية للتصميم
  const course = mockCourses[courseId] || mockCourses['fallback'];

  return (
    <div className={styles.pageWrapper}>
      {/* Hero Section */}
      <section className={inPersonStyles.hero} style={{ backgroundColor: '#F8FAFC', paddingTop: '80px', paddingBottom: '60px' }}>
        <div className={`container ${inPersonStyles.heroContainer}`}>

          <div className={inPersonStyles.heroContent}>
            <span className={inPersonStyles.badge}>{course.type}</span>
            <h1 className={inPersonStyles.title} style={{ lineHeight: 1.4 }}>
              {course.title}
            </h1>
            <p className={inPersonStyles.subtitle} style={{ marginBottom: '24px', whiteSpace: 'pre-line' }}>
              {course.description}
            </p>

            {/* CTA Button */}
            <div style={{ marginBottom: '40px' }}>
              <Link href="/checkout" className="btn-primary" style={{ padding: '16px 48px', fontSize: '18px', fontWeight: 'bold', boxShadow: '0 10px 25px rgba(0, 156, 117, 0.4)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                احجز مقعدك الآن
              </Link>
            </div>

            {/* Meta Tags specialized for Course Details */}
            <div className={styles.metaTags} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <div className={styles.metaTag} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)', color: 'var(--secondary-900)', border: '1px solid rgba(0, 156, 117, 0.2)', borderRadius: '50px', padding: '12px 24px', fontWeight: '600', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', transition: 'all 0.3s ease' }}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="var(--primary-600)" style={{ width: '24px', height: '24px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {course.duration}
              </div>
              <div className={styles.metaTag} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)', color: 'var(--secondary-900)', border: '1px solid rgba(0, 156, 117, 0.2)', borderRadius: '50px', padding: '12px 24px', fontWeight: '600', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', transition: 'all 0.3s ease' }}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="var(--primary-600)" style={{ width: '24px', height: '24px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
                {course.date}
              </div>
              <div className={styles.metaTag} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)', color: 'var(--secondary-900)', border: '1px solid rgba(0, 156, 117, 0.2)', borderRadius: '50px', padding: '12px 24px', fontWeight: '600', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', transition: 'all 0.3s ease' }}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="var(--primary-600)" style={{ width: '24px', height: '24px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {course.location}
              </div>
            </div>
          </div>

          <div className={inPersonStyles.heroVisual}>
            <div className={inPersonStyles.heroImageWrapper}>
              <div className={inPersonStyles.decorativeShape1}></div>
              <div className={inPersonStyles.decorativeShape3}></div>
              <div className={inPersonStyles.heroImageContainer} style={{ position: 'relative' }}>
                <img
                  src={course.instructorImg}
                  alt={course.trainer}
                  className={inPersonStyles.heroImage}
                  style={{ objectFit: 'cover', objectPosition: 'top', aspectRatio: '4/3', width: '100%', display: 'block' }}
                />
                {/* Overlay Badge for Instructor */}
                <div style={{ position: 'absolute', bottom: '20px', right: '20px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', padding: '12px 20px', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
                  <p style={{ margin: 0, fontSize: '14px', color: 'var(--neutral-500)', fontWeight: 'bold' }}>تقديم الخبير</p>
                  <p style={{ margin: 0, fontSize: '18px', color: 'var(--secondary-900)', fontWeight: 800 }}>{course.trainer}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Main Content Area */}
      <div className={`container`}>
        <div className={styles.contentGrid}>

          <div className={styles.mainCol}>
            <div className={styles.sectionCard}>
              <h2 className={styles.sectionTitle}>نظرة عامة على البرنامج</h2>
              <p className={styles.description}>
                صمم هذا البرنامج التدريبي خصيصاً لتلبية احتياجات سوق العمل المتسارعة، حيث يجمع بين النظريات الأكاديمية الحديثة والتطبيق العملي. سيتمكن المشاركون من بناء أساس قوي في استراتيجيات القيادة وتحليل البيانات، مما يعزز قدرتهم على اتخاذ قرارات حاسمة في بيئات العمل المعقدة.
                <br /><br />
                يعتمد التدريب على ورش عمل تفاعلية ودراسات حالة واقعية لضمان أقصى استفادة ونقل مباشر للخبرات.
              </p>
            </div>

            <div className={styles.sectionCard}>
              <h2 className={styles.sectionTitle}>ماذا ستتعلم؟</h2>
              <div className={styles.learnGrid}>
                {[
                  'تطبيق أحدث النظريات والاستراتيجيات العالمية في مجالك.',
                  'اكتساب مهارات القيادة الفعالة وإدارة فرق العمل بكفاءة عالية.',
                  'القدرة على اتخاذ القرارات المبنية على تحليل دقيق للبيانات.',
                  'بناء شبكة علاقات مهنية قوية مع نخبة من الخبراء والمشاركين.',
                  'استخدام التكنولوجيا الحديثة لتبسيط العمليات وزيادة الإنتاجية.',
                  'تطوير التفكير النقدي والإبداعي لحل المشكلات المعقدة.'
                ].map((item, index) => (
                  <div key={index} className={styles.learnItem}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={styles.checkIcon}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className={styles.learnText}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.enrollCard}>
              <div className={styles.discountBadge}>خصم لفترة محدودة</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{course.price}</span>
                <span className={styles.originalPrice}>{course.originalPrice}</span>
              </div>

              <Link href="/checkout" className={`${styles.actionBtn} ${styles.btnPrimary}`}>
                احجز مقعدك الآن
              </Link>
              <button className={`${styles.actionBtn} ${styles.btnSecondary}`}>
                تحميل الكتيب التفصيلي
              </button>

              <ul className={styles.includesList}>
                <h4 className={styles.includesTitle}>هذا البرنامج يشمل:</h4>
                <li className={styles.includesItem}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.includesIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  شهادة دولية معتمدة
                </li>
                <li className={styles.includesItem}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.includesIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                  المادة العلمية كاملة (PDF)
                </li>
                <li className={styles.includesItem}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.includesIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                  </svg>
                  جلسات استشارية مع الخبير
                </li>
                <li className={styles.includesItem}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.includesIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  وصول مدى الحياة للمنصة
                </li>
              </ul>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
