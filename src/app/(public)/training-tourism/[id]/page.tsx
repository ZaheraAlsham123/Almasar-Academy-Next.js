import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from '../../courses/[id]/details.module.css'; // Reusing exact CSS for unified visual identity
import { tourismCourses } from '../../../../utils/tourismCoursesData';

const generateTourismDetails = (title: string, trainer: string, location: string, additionalActivity?: string) => {
  return {
    description: `صُمم برنامج "${title}" ليقدم تجربة متكاملة تجمع بين الجودة الأكاديمية العالية والترفيه السياحي الراقي في مدينة ${location.split('،')[0]}. يهدف هذا البرنامج إلى تزويد المشاركين بأحدث المنهجيات والأدوات الاحترافية مع فرصة استثنائية لتبادل الخبرات وبناء علاقات مهنية قوية في بيئة ملهمة.\n\nبإشراف الخبير ${trainer}، ستكتسب رؤى عملية ومعارف تطبيقية ترتقي بمسارك المهني، وتنعكس مباشرة على كفاءة أداء مؤسستك.`,
    whatYouWillLearn: [
      {
        title: `الأسس الاستراتيجية`,
        topics: [
          `مقدمة شاملة ومفصلة حول المفاهيم الحديثة`,
          'المبادئ التأسيسية التي تعتمد عليها أفضل الممارسات العالمية'
        ]
      },
      {
        title: 'أدوات ومنهجيات التطبيق',
        topics: [
          'أحدث الاستراتيجيات المطبقة في بيئات العمل الرائدة',
          'تحليل ودراسة حالات واقعية قابلة للتطبيق الفوري'
        ]
      },
      {
        title: 'النتائج والاحترافية',
        topics: [
          'ورش عمل تطبيقية تفاعلية لحل التحديات المعقدة',
          'تحويل المعارف المكتسبة إلى نتائج ملموسة'
        ]
      }
    ],
    tourismTour: `اكتشف سحر وتاريخ ${location.split('،')[0]} المذهل! كجزء من البرنامج التدريبي، قمنا بتنظيم جولات سياحية حصرية ومصممة خصيصاً للمشاركين لزيارة أبرز المعالم السياحية والأماكن الأثرية والترفيهية. ستتمتع بتجربة ترفيهية متكاملة تشمل الإقامة الفاخرة، والأنشطة الثقافية، وتذوق أشهى الأطباق المحلية، مما يضمن لك تجربة تعليمية وسياحية لا تُنسى تجدد نشاطك وتوسع مداركك.`,
    eventDetails: additionalActivity ? `يُعد ${additionalActivity.replace('يشمل حضور', '')} تجمعاً دولياً رائداً يجمع نخبة من القادة وصناع القرار والخبراء في الصناعة. يوفر هذا الحدث منصة استثنائية للتواصل المهني، واستكشاف أحدث الابتكارات، ومناقشة التحديات المعاصرة مع كبار المتخصصين. فرصة ذهبية لتوسيع شبكة علاقاتك وبناء شراكات استراتيجية تدفع بمسيرتك المؤسسية نحو القمة.` : '',
    faq: [
      {
        q: 'هل السعر يشمل تذاكر السفر وتكاليف الإقامة؟',
        a: 'نعم، يشمل البرنامج تكاليف الإقامة في فنادق 5 نجوم والجولات السياحية، ولكن قد يختلف شمول تذاكر الطيران بناءً على الباقة المختارة.'
      },
      {
        q: 'كيف سيتم تنظيم الجولات السياحية مع التدريب؟',
        a: 'تم إعداد جدول مرن يخصص فترات الصباح للتدريب وورش العمل، بينما تخصص فترات المساء أو بعض الأيام المحددة للجولات السياحية لضمان التوازن المثالي.'
      },
      {
        q: 'هل البرنامج التدريبي معتمد؟',
        a: 'نعم، جميع برامجنا معتمدة من قِبل أكاديمية المسار الدولية ويُمنح المشارك شهادة احترافية عند إتمام التدريب.'
      }
    ]
  };
};

export default async function TourismCourseDetails({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const courseId = parseInt(resolvedParams.id, 10);
  const course = tourismCourses.find(c => c.id === courseId);

  if (!course) {
    notFound();
  }

  const details = generateTourismDetails(course.title, course.trainer, course.location, course.additionalActivity);
  const hasDiscount = !!course.originalPrice;

  return (
    <div className={styles.pageWrapper}>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              <span className={styles.badge}>تدريب وسياحة</span>
              <span className={styles.badge} style={{ backgroundColor: 'var(--accent-50)', color: 'var(--accent-700)' }}>
                {course.field}
              </span>
            </div>

            <h1 className={styles.title}>{course.title}</h1>
            <p className={styles.subtitle}>{course.description}</p>

            {/* Trainer Profile in Hero */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <img src={course.instructorImg} alt={course.trainer} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />
              <div>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--neutral-500)', fontWeight: 500 }}>تقديم الخبير</p>
                <p style={{ margin: 0, fontSize: '16px', color: 'var(--secondary-900)', fontWeight: 700 }}>{course.trainer}</p>
              </div>
            </div>

            <div className={styles.metaTags}>
              <div className={styles.metaTag}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.metaIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {course.duration}
              </div>
              <div className={styles.metaTag}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.metaIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
                {course.date}
              </div>
              <div className={styles.metaTag}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.metaIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {course.location}
              </div>
            </div>

            {course.additionalActivity && (
              <div style={{ marginTop: '24px', padding: '16px', backgroundColor: 'var(--accent-100)', border: '1px solid var(--accent-200)', borderRadius: 'var(--radius-lg)', display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
                <div >
                  <svg fill="none" viewBox="0 0 26 26" strokeWidth={2} stroke="var(--accent-500)" style={{ width: '26px', height: '26px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--secondary-900)', fontWeight: 700 }}>الفعالية الكبرى المرافقة</h4>
                  <p style={{ margin: 0, fontSize: '15px', color: 'var(--secondary-900)', fontWeight: 600 }}>{course.additionalActivity}</p>
                </div>
              </div>
            )}

            <div className={styles.heroActions} style={{ marginTop: '32px' }}>
              <Link href={`/checkout?title=${encodeURIComponent(course.title)}&price=${course.price}`} className={styles.heroBtn}>
                احجز مقعدك الآن
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <img src={course.cityImage} alt={course.location} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-lg)' }} />
          </div>

        </div>
      </section>

      {/* Main Content Area */}
      <div className={`container ${styles.contentGrid}`}>

        <div className={styles.mainCol}>

          {/* Overview Section */}
          <div className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>نظرة عامة على البرنامج</h2>
            <p className={styles.description}>{details.description}</p>
          </div>



          {/* What You Will Learn Section */}
          <div className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>ماذا ستتعلم؟</h2>
            <div className={styles.accordionList}>
              {details.whatYouWillLearn.map((module, index) => (
                <details key={index} className={styles.accordionItem}>
                  <summary className={styles.accordionHeader}>
                    المرحلة {index + 1}: {module.title}
                  </summary>
                  <div className={styles.accordionContent}>
                    <ul style={{ listStyleType: 'disc', paddingRight: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--neutral-600)' }}>
                      {module.topics.map((topic, tIndex) => (
                        <li key={tIndex}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>
          {/* FAQ Section */}
          <div className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>الأسئلة الشائعة</h2>
            <div className={styles.accordionList}>
              {details.faq.map((faqItem, index) => (
                <details key={index} className={styles.accordionItem}>
                  <summary className={styles.accordionHeader}>
                    {faqItem.q}
                  </summary>
                  <div className={styles.accordionContent}>
                    {faqItem.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Tourism Tour Section */}
          <div className={styles.sectionCard} style={{ backgroundColor: 'var(--primary-50)', borderColor: 'var(--primary-100)' }}>
            <h2 className={styles.sectionTitle} style={{ color: 'var(--secondary-900)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '28px', height: '28px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              اكتشف جمال {course.location.split('،')[0]}
            </h2>
            <p className={styles.description} style={{ color: 'var(--secondary-900)' }}>{details.tourismTour}</p>
          </div>

          {/* Additional Event Section */}
          {course.additionalActivity && details.eventDetails && (
            <div className={styles.sectionCard} style={{ backgroundColor: '#fffbeb', borderColor: '#fef3c7' }}>
              <h2 className={styles.sectionTitle} style={{ color: 'var(--secondary-900)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '28px', height: '28px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
                الحدث الاستثنائي: {course.additionalActivity.replace('يشمل حضور', '')}
              </h2>
              <p className={styles.description} style={{ color: 'var(--secondary-900)' }}>{details.eventDetails}</p>
            </div>
          )}

        </div>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.enrollCard}>
            {hasDiscount ? (
              <div className={styles.badgeHighlight}>خصم لفترة محدودة</div>
            ) : (
              <div className={styles.badgeLimited}>المقاعد محدودة</div>
            )}

            <div className={styles.priceRow}>
              <span className={styles.price}>${course.price}</span>
              {hasDiscount && <span className={styles.originalPrice}>{course.originalPrice}</span>}
            </div>

            <Link href={`/checkout?title=${encodeURIComponent(course.title)}&price=${course.price}`} className={`${styles.actionBtn} ${styles.btnPrimary}`}>
              احجز مقعدك الآن
            </Link>

            <div className={styles.includesList}>
              <h4 className={styles.includesTitle}>الباقة تشمل:</h4>

              <div className={styles.includesItem}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.includesIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                تذاكر السفر وإقامة 5 نجوم (حسب الباقة)
              </div>

              <div className={styles.includesItem}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.includesIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
                جولات سياحية منظمة
              </div>

              <div className={styles.includesItem}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.includesIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
                شهادة إتمام دولية معتمدة
              </div>
              <div className={styles.includesItem}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.includesIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
                حقيبة تدريبية متميزة
              </div>
              <div className={styles.includesItem}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.includesIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                تسجيلات وصور حصرية للرحلة
              </div>

              {course.additionalActivity && (
                <div className={styles.includesItem}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.includesIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                  بطاقة VIP لـ ({course.additionalActivity.replace('يشمل حضور', '')})
                </div>
              )}
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}
