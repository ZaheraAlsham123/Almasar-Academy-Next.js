import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import { getInPersonDescription, getOnlineDescription } from '../../utils/courseDescriptions';
import { locationsData } from '../../utils/locationsData';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>معتمد من وزارة التعليم العالي والبحث العلمي</span>
            <h1 className={styles.title}>
              استثمر في مستقبلك مع <span className={styles.highlight}>أكاديمية المسار الدولية للتدريب الاحترفي</span>
            </h1>
            <p className={styles.subtitle}>أكاديمية دولية للتدريب الاحترفي تجمع بين التدريب العملي, بالاضافة إلى جولات سياحية في اجمل المدن وبرامج الأونلاين التفاعلية المباشرة، لتزويدك بالمهارات التي تحتاجها للتميز في مسيرتك المهنية والمؤسسية.
            </p>
            <div className={styles.heroActions}>
              <Link href="/courses" className="btn-primary">
                استكشف الدورات
              </Link>
              <Link href="/training-tourism" className="btn-secondary">
                حلول الشركات و المؤسسات
              </Link>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.certificateWrapper}>
              {/* CSS Certificate Representation */}
              <div className={styles.certificateMockup}>
                <div className={styles.certBorder}>
                  <div className={styles.certHeader}>
                    <img src="/logo.png" alt="MITA Logo" className={styles.certLogo} />
                  </div>
                  <div className={styles.certBody}>
                    <div className={styles.certTitle}>شهادة إتمام دورة تدريبية</div>
                    <div className={styles.certLine}></div>
                    <div className={styles.certText}>تُمنح هذه الشهادة تقديراً لإتمام البرنامج التدريبي بنجاح</div>
                    <div className={styles.certLineShort}></div>
                  </div>
                  <div className={styles.certFooter}>
                    <div className={styles.certSeal}>
                      <div className={styles.sealInner}></div>
                    </div>
                    <div className={styles.certSignature}>
                      <div className={styles.sigLine}></div>
                      <span>المدير العام</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Left Floating Card (Blue Circle) */}
              <div className={`${styles.floatingCard} ${styles.floatingCardTopLeft}`}>
                <div className={styles.cardIcon}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconOutline}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </div>
                <div>
                  <h4>مدربين وخبراء محترفين</h4>
                </div>
              </div>

              {/* Bottom Right Floating Card (Green Circle) */}
              <div className={`${styles.floatingCard} ${styles.floatingCardBottomRight}`}>
                <div className={styles.cardIcon}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconOutline}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                  </svg>
                </div>
                <div>
                  <h4>شهادة معتمدة</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <div className={`container ${styles.featuresContainer}`}>
          <div className={styles.featuresHeader}>
            <span className={styles.featuresSubtitle}>البداية من هنا</span>
            <h2 className={styles.featuresTitle}>كل ما تحتاجه <span className={styles.highlight}>للاستثمار في مستقبلك</span></h2>
          </div>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={`${styles.featureIcon} ${styles.iconGreen}`}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                </svg>
              </div>
              <h3>شهادة دولية معتمدة</h3>
              <p>تخرج بشهادة احترافية موثوقة تعزز سيرتك الذاتية وتفتح لك فرصاً وظيفية واسعة.</p>
            </div>


            <div className={styles.featureCard}>
              <div className={`${styles.featureIcon} ${styles.iconPurple}`}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                </svg>
              </div>
              <h3>برامج تدريبية و سياحية</h3>
              <p>بيئة احترافية متكاملة تجمع بين التدريب العملي بالإضافة إلى جولات سياحية في اجمل المدن و البرامج الاونلاين التفاعلية</p>
            </div>

            <div className={styles.featureCard}>
              <div className={`${styles.featureIcon} ${styles.iconRed}`}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
              </div>
              <h3>نخبة من المدربين والخبراء</h3>
              <p>تعلم مباشرة من أفضل الخبراء والممارسين في مجالات الإدارة، التكنولوجيا، والقيادة الحديثة.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={`${styles.featureIcon} ${styles.iconOrange}`}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              </div>
              <h3>مؤتمرات و شبكة علاقات </h3>
              <p>
                حضور مؤتمرات و تجمعات الشركات ذات الصلة لبناء شبكة علاقات قوية و تبادل الخبرات</p>
            </div>


          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className={styles.section} style={{ backgroundColor: 'var(--background)', padding: 'var(--spacing-3xl) 0' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>أبرز أماكن التدريب السياحي لدينا</h2>
              <p className={styles.sectionSubtitle}>وجهات سياحية ساحرة تحتضن برامجنا التدريبية الاحترافية بأرقى المعايير.</p>
            </div>
            <Link href="/training-locations" className={styles.linkText}>عرض كل الأماكن &larr;</Link>
          </div>

          <div className={styles.locationsGrid}>
            {locationsData.slice(0, 3).map((location) => (
              <div key={location.id} className={styles.cityCard}>
                <div className={styles.cityCover}>
                  <img src={location.image} alt={location.name} className={styles.cityImage} />
                  <div className={styles.cityOverlay}>
                    <h3 className={styles.cityTitle}>{location.name}</h3>
                  </div>
                </div>
                <div className={styles.cityContent}>
                  <p className={styles.cityDesc}>{location.description}</p>
                  <div className={styles.cityFooter}>
                    <Link href={`/training-locations/${location.id}`} className="btn-secondary" style={{ padding: '6px 20px', fontSize: '14px' }}>عرض البرامج</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className={styles.coursesSection}>
        <div className={`container ${styles.sectionContainer}`}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>أحدث البرامج التدريبية</h2>
              <p className={styles.sectionSubtitle}>برامج مصممة بعناية لتواكب أحدث التوجهات التقنية والإدارية.</p>
            </div>
            <Link href="/courses" className={styles.linkText}>عرض كل الدورات &larr;</Link>
          </div>

          <div className={styles.coursesGrid}>
            {/* Dummy Course Card 1 */}
            <div className={styles.courseCard}>
              <div className={styles.courseCover}>
                <div className={styles.coverPattern}>
                  <div className={styles.coverCircle}></div>
                  <div className={styles.coverCircle2}></div>
                </div>
                <div className={styles.coverInstructor}>
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" alt="د. عبد المنعم عبد الوهاب" style={{ mixBlendMode: 'multiply', filter: 'contrast(1.1)' }} />
                </div>
                <div className={styles.coverContent}>
                  <img src="/logo_footer.png" alt="MITA Logo" className={styles.coverLogo} />
                  <h4 className={styles.coverTitle}>تحليل البيانات المتقدم باستخدام Power BI</h4>
                  <p className={styles.coverSubtitle}>مع د. عبد المنعم عبد الوهاب</p>
                  <div className={styles.coverBadgeOnline}>
                    <span className={styles.coverBadgeDot}></span>
                    أونلاين بث مباشر
                  </div>
                </div>
              </div>
              <div className={styles.courseContent}>
                <span className={styles.courseType}>أونلاين بث مباشر</span>
                <h3 className={styles.courseTitle}>تحليل البيانات المتقدم باستخدام Power BI</h3>
                <p className={styles.courseDescription} style={{ fontSize: '14px', color: 'var(--neutral-600)', fontWeight: 600, marginBottom: 'var(--spacing-lg)', marginTop: 'var(--spacing-md)' }}>
                  {getOnlineDescription('تحليل البيانات المتقدم باستخدام Power BI')}
                </p>
                <p className={styles.courseTrainer}>تقديم: د. عبد المنعم عبد الوهاب</p>
                <div className={styles.courseMeta}>
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    20 ساعة
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                    15 أكتوبر
                  </span>
                </div>
                <div className={styles.courseFooter}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className={styles.priceContainer}>
                      <span className={styles.courseOriginalPrice}>$299</span>
                      <span className={styles.coursePrice}>$199</span>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--neutral-500)', marginTop: '4px' }}>شامل جميع التكاليف</span>
                  </div>
                  <Link href="/courses/power-bi" className="btn-secondary" style={{ padding: '4px 16px', fontSize: '14px' }}>التفاصيل</Link>
                </div>
              </div>
            </div>

            {/* Dummy Course Card 2 */}
            <div className={styles.courseCard}>
              <div className={styles.courseCoverInPerson}>
                <div className={styles.coverPattern}>
                  <div className={styles.coverCircle} style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.05 }}></div>
                  <div className={styles.coverCircle2} style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.02 }}></div>
                </div>
                <div className={styles.coverInstructor}>
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" alt="د. فايزة الحوسيني" style={{ mixBlendMode: 'multiply', filter: 'contrast(1.1)' }} />
                </div>
                <div className={styles.coverContent}>
                  <img src="/logo.png" alt="MITA Logo" className={styles.coverLogo} />
                  <h4 className={styles.coverTitle}>حوكمة الموارد البشرية والذكاء الاصطناعي</h4>
                  <p className={styles.coverSubtitle}>مع د. فايزة الحوسيني</p>
                  <div className={styles.coverBadge}>
                    حضوري - مسقط
                  </div>
                </div>
              </div>
              <div className={styles.courseContent}>
                <span className={styles.courseTypeInPerson}>حضوري - مسقط</span>
                <p className={styles.courseDescription} style={{ fontSize: '14px', color: 'var(--neutral-600)', fontWeight: 600, marginBottom: 'var(--spacing-lg)', marginTop: 'var(--spacing-md)' }}>
                  {getInPersonDescription('حوكمة الموارد البشرية والذكاء الاصطناعي', 'مسقط')}
                </p>
                <p className={styles.courseTrainer}>تقديم: د. فايزة الحوسيني</p>
                <div className={styles.courseMeta}>
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    3 أيام
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                    22 أكتوبر
                  </span>
                </div>
                <div className={styles.courseFooter}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className={styles.priceContainer}>
                      <span className={styles.courseOriginalPrice}>$650</span>
                      <span className={styles.coursePrice}>$450</span>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--neutral-500)', marginTop: '4px' }}>شامل جميع التكاليف</span>
                  </div>
                  <Link href="/courses/hr-ai" className="btn-secondary" style={{ padding: '4px 16px', fontSize: '14px' }}>التفاصيل</Link>
                </div>
              </div>
            </div>

            {/* Dummy Course Card 3 */}
            <div className={styles.courseCard}>
              <div className={styles.courseCoverInPerson}>
                <div className={styles.coverPattern}>
                  <div className={styles.coverCircle} style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.05 }}></div>
                  <div className={styles.coverCircle2} style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.02 }}></div>
                </div>
                <div className={styles.coverInstructor}>
                  <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" alt="أ. يوسف السالم" style={{ mixBlendMode: 'multiply', filter: 'contrast(1.1)' }} />
                </div>
                <div className={styles.coverContent}>
                  <img src="/logo.png" alt="MITA Logo" className={styles.coverLogo} />
                  <h4 className={styles.coverTitle}>الإدارة المالية الحديثة والتحول الرقمي</h4>
                  <p className={styles.coverSubtitle}>مع أ. يوسف السالم</p>
                  <div className={styles.coverBadge}>
                    حضوري - اسطنبول
                  </div>
                </div>
              </div>
              <div className={styles.courseContent}>
                <span className={styles.courseTypeInPerson}>حضوري - اسطنبول</span>
                <h3 className={styles.courseTitle}>الإدارة المالية الحديثة والتحول الرقمي</h3>
                <p className={styles.courseDescription} style={{ fontSize: '14px', color: 'var(--neutral-600)', fontWeight: 600, marginBottom: 'var(--spacing-lg)', marginTop: 'var(--spacing-md)' }}>
                  {getInPersonDescription('الإدارة المالية الحديثة والتحول الرقمي', 'اسطنبول')}
                </p>
                <p className={styles.courseTrainer}>تقديم: أ. يوسف السالم</p>
                <div className={styles.courseMeta}>
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    5 أيام
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                    5 نوفمبر
                  </span>
                </div>
                <div className={styles.courseFooter}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className={styles.priceContainer}>
                      <span className={styles.courseOriginalPrice}>$6500</span>
                      <span className={styles.coursePrice}>$4500</span>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--neutral-500)', marginTop: '4px' }}>شامل جميع التكاليف</span>
                  </div>
                  <Link href="/courses/finance" className="btn-secondary" style={{ padding: '4px 16px', fontSize: '14px' }}>التفاصيل</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Why MITA Academy Section */}
      <section className={styles.whySection}>
        <div className={`container ${styles.whyContainer}`}>

          <div className={styles.whyContent}>
            <span className={styles.whySubtitle}>لماذا أكاديمية المسار الدولية للتدريب؟</span>
            <h2 className={styles.whyTitle}>من الخبرة إلى <span className={styles.highlightGreen}>التميّز المهني </span> في سوق العمل</h2>
            <p className={styles.whyDescription}>أكاديمية دولية للتدريب الاحترفي تجمع بين التدريب الاحترافي  و جولات سياحية في أجمل المدن بالاضافة الى برامج الأونلاين التفاعلية المباشرة، لتزويدك بالمهارات التي تحتاجها للتميز في مسيرتك المهنية والمؤسسية.</p>
            <ul className={styles.whyList}>
              <li>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={styles.iconCheckOrange}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                تعليم تفاعلي  يجمع بين التدريبات الحضورية و جولات سياحية في أجمل المدن
              </li>
              <li>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={styles.iconCheckOrange}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                مدربون وخبراء معتمدين بخبرة عملية احترافية
              </li>
              <li>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={styles.iconCheckOrange}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                برامج اونلاين تفاعلية مباشر و الوصول إلى المواد التدريبية المسجلة
              </li>
            </ul>
          </div>

          <div className={styles.whyVisual}>
            <div className={styles.whyVisualBg}></div>
            <div className={styles.dotsTop}></div>
            <div className={styles.dotsBottom}></div>

            <div className={styles.imageMain}>
              <img src="/why-us-presentation.jpg" alt="تدريب شامل في أجمل المدن السياحية" />
            </div>
            <div className={styles.imageOverlay}>
              <img src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="برامج أونلاين تفاعلية" />
            </div>
          </div>

        </div>
      </section>

      {/* Participant Reviews Section */}
      <section className={styles.reviewsSection}>
        <div className={`container ${styles.reviewsContainer}`}>

          <div className={styles.reviewsHeader}>
            <span className={styles.reviewsSubtitle}>آراء المشاركين</span>
            <h2 className={styles.reviewsTitle}>ماذا يقول <span className={styles.highlightGreen}>شركاء النجاح</span> عن تجربتهم معنا؟</h2>
          </div>

          <div className={styles.reviewsGrid}>

            {/* Review 1 */}
            <div className={styles.reviewCard}>
              <div className={styles.cardRating}>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} fill="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.starIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                ))}
              </div>
              <p className={styles.cardText}>
                "كان تعاوننا مع الأكاديمية لتطوير الكوادر القيادية تجربة استثنائية. المناهج التدريبية متميزة والمدربون ذوو كفاءة عملية عالية جداً."
              </p>
              <div className={styles.cardUser}>
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80"
                  alt="أ/ سارة الحربي"
                  className={styles.userAvatar}
                />
                <div className={styles.userInfo}>
                  <span className={styles.userName}>أ/ سارة الحربي</span>
                  <span className={styles.userTitle}>مديرة الموارد البشرية - مجموعة الفطيم</span>
                </div>
              </div>
              <span className={`${styles.courseBadge} ${styles.badgeInPerson}`}>برنامج القيادة التنفيذية (حضوري)</span>
            </div>

            {/* Review 2 */}
            <div className={styles.reviewCard}>
              <div className={styles.cardRating}>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} fill="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.starIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                ))}
              </div>
              <p className={styles.cardText}>
                "حضرت دورة إدارة التحول الرقمي أونلاين، وذهلت بمستوى التفاعل والأنشطة العملية. لم أشعر بأي فارق بينها وبين التدريب الحضوري التقليدي."
              </p>
              <div className={styles.cardUser}>
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80"
                  alt="المهندس/ أحمد الشمري"
                  className={styles.userAvatar}
                />
                <div className={styles.userInfo}>
                  <span className={styles.userName}>المهندس/ أحمد الشمري</span>
                  <span className={styles.userTitle}>محلل نظم أول - شركة الاتصالات</span>
                </div>
              </div>
              <span className={`${styles.courseBadge} ${styles.badgeOnline}`}>إدارة التحول الرقمي (أونلاين)</span>
            </div>

            {/* Review 3 */}
            <div className={styles.reviewCard}>
              <div className={styles.cardRating}>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} fill="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.starIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                ))}
              </div>
              <p className={styles.cardText}>
                "تميز البرنامج التدريبي بالتركيز على الجوانب التطبيقية ودراسة الحالات الواقعية. الشهادة المعتمدة والسمعة المتميزة للأكاديمية أضافت قيمة حقيقية لمسيرتي المهنية."
              </p>
              <div className={styles.cardUser}>
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80"
                  alt="د/ فيصل السعيد"
                  className={styles.userAvatar}
                />
                <div className={styles.userInfo}>
                  <span className={styles.userName}>د/ فيصل السعيد</span>
                  <span className={styles.userTitle}>مستشار مالي مستقل</span>
                </div>
              </div>
              <span className={`${styles.courseBadge} ${styles.badgeInPerson}`}>التحليل المالي المتقدم (حضوري - اسطنبول)</span>
            </div>

          </div>



        </div>
      </section>


      {/* Chairman Message Section */}
      <section className={styles.chairmanSection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)' }}>
            <span className={styles.chairmanSubtitle}>أكاديمية المسار معك أينما كنت</span>
          </div>
          <h2 className={styles.chairmanTitle}>كلمة الرئيس التنفيذي</h2>
          <div className={styles.chairmanGrid}>
            <div>
              <div className={styles.chairmanBlock}>
                <svg className={styles.quoteIcon} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className={styles.chairmanText}>
                  "في أكاديمية المسار الدولية للتدريب نؤمن أن النجاح لا يتحقق بالصدفة، بل هو ثمرة رؤية واضحة، وعمل متقن، وشغف حقيقي بالتميّز والإبداع. ومن هذا الإيمان، جعلنا شعارنا الدائم: 'التميّز والإبداع' ليكون نبراساً يوجّه مسيرتنا نحو بناء جيل واعٍ يمتلك المعرفة والمهارة والقدرة على صناعة التغيير. ورغم حجم الإنجازات المتحققة، فإننا نؤمن أن رحلة التميّز لا تنتهي. إن شعارنا: 'وجهتك نحو التميّز والإبداع' ليس مجرد عبارة.. بل هو منهج عمل ورسالة التزام."
                </p>
                <div className={styles.chairmanName}>الدكتور خالد كمال </div>
                <div style={{ color: 'var(--neutral-500)' }}>الرئيس التنفيذي لأكاديمية المسار الدولية للتدريب
                </div>
              </div>
            </div>
            <div>
              <div className={styles.chairmanImageWrapper}>
                <img src="/dr_khaled.jpg" alt="الدكتور خالد كمال هنية" className={styles.chairmanImage} />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={`container ${styles.faqContainer}`}>
          <div className={styles.faqVisual}>
            <div className={styles.faqVisualBg}></div>
            <img src="/pictur-2.png" alt="الأسئلة الشائعة - التدريب الاحترافي" className={styles.faqImage} />
          </div>

          <div className={styles.faqContent}>
            <span className={styles.faqSubtitle}>الأسئلة الشائعة</span>
            <h2 className={styles.faqTitle}>الأسئلة التي تدور ببالك؟ <span className={styles.highlightGreen}>إليك ردودها</span></h2>

            <div className={styles.faqList}>
              <details className={styles.faqItem} open>
                <summary className={styles.faqQuestion}>هل شهادات الأكاديمية معتمدة محلياً ودولياً؟</summary>
                <div className={styles.faqAnswer}>
                  نعم، جميع دوراتنا وبرامجنا التدريبية تنتهي بشهادات معتمدة من وزارة التعليم العالي والبحث العلمي وجهات اعتماد دولية مرموقة.
                </div>
              </details>

              <details className={styles.faqItem}>
                <summary className={styles.faqQuestion}>ما الفرق بين الدورات الحضورية والدورات الأونلاين؟</summary>
                <div className={styles.faqAnswer}>
                  الدورات الحضورية تُعقد في قاعات مجهزة وفي وجهات سياحية مختلفة لتجربة تفاعلية مباشرة. أما دورات الأونلاين فهي بث مباشر (Live) تتيح لك التفاعل مع المدرب من أي مكان بنفس الجودة وبشكل تفاعلي بالكامل.
                </div>
              </details>

              <details className={styles.faqItem}>
                <summary className={styles.faqQuestion}>هل أستطيع استرجاع رسوم الدورة إذا لم أتمكن من الحضور؟</summary>
                <div className={styles.faqAnswer}>
                  نعم، يمكنك تأجيل حضورك لدورة قادمة في حال إبلاغنا قبل موعد بدء الدورة بوقت كافٍ حسب سياسة الاسترداد والإلغاء الخاصة بنا.
                </div>
              </details>

              <details className={styles.faqItem}>
                <summary className={styles.faqQuestion}>هل توجد خصومات للمجموعات والشركات؟</summary>
                <div className={styles.faqAnswer}>
                  بكل تأكيد، نحن نوفر باقات مخصصة وخصومات مميزة للشركات والمؤسسات وللمجموعات لتطوير مهارات فريق العمل لديكم بأسعار تنافسية.
                </div>
              </details>

              <details className={styles.faqItem}>
                <summary className={styles.faqQuestion}>كيف يمكنني الوصول للمواد العلمية بعد انتهاء الدورة؟</summary>
                <div className={styles.faqAnswer}>
                  يتم تزويد جميع المتدربين بحساب شخصي على منصتنا التعليمية، مما يتيح لك الوصول إلى جميع الحقائب التدريبية والمراجع العلمية والتسجيلات (للدورات الأونلاين) .
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
