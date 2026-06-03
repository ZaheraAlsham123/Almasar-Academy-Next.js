import Link from 'next/link';
import styles from './online-courses.module.css';
import { getOnlineDescription } from '../../../utils/courseDescriptions';

const allOnlineCourses = [
  { id: 1, title: 'تحليل البيانات المتقدم باستخدام Power BI', trainer: 'د. عبد المنعم عبد الوهاب', instructorImg: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '20 ساعة', date: '15 أكتوبر', price: '$199', originalPrice: '$299' },
  { id: 2, title: 'القيادة الاستراتيجية في العصر الرقمي', trainer: 'أ. يوسف السالم', instructorImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '15 ساعة', date: '22 أكتوبر', price: '$150', originalPrice: '$250' },
  { id: 3, title: 'الذكاء الاصطناعي للمدراء التنفيذيين', trainer: 'م. طارق العبدالله', instructorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '25 ساعة', date: '1 نوفمبر', price: '$220', originalPrice: '$350' },
  { id: 4, title: 'إدارة المشاريع الرشيقة (Agile)', trainer: 'د. سامر المنصور', instructorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '30 ساعة', date: '5 نوفمبر', price: '$299', originalPrice: '$450' },
  { id: 5, title: 'التسويق الرقمي المتقدم', trainer: 'أ. خالد الجابر', instructorImg: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '18 ساعة', date: '10 نوفمبر', price: '$180', originalPrice: '$280' },
  { id: 6, title: 'الأمن السيبراني السحابي', trainer: 'د. ناصر الدوسري', instructorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '40 ساعة', date: '15 نوفمبر', price: '$350', originalPrice: '$500' },
  { id: 7, title: 'تصميم تجربة المستخدم (UX/UI)', trainer: 'أ. ماجد العتيبي', instructorImg: 'https://images.unsplash.com/photo-1718209881014-83732ea8376d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '20 ساعة', date: '22 نوفمبر', price: '$210', originalPrice: '$320' },
  { id: 8, title: 'تحليل النظم المالية الحديثة', trainer: 'م. لؤي الشمري', instructorImg: 'https://images.unsplash.com/photo-1624797432677-6f803a98acb3?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '25 ساعة', date: '1 ديسمبر', price: '$240', originalPrice: '$360' },
  { id: 9, title: 'بناء استراتيجيات التجارة الإلكترونية', trainer: 'د. عمر القحطاني', instructorImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '15 ساعة', date: '5 ديسمبر', price: '$160', originalPrice: '$250' },
  { id: 10, title: 'التحول الرقمي في الموارد البشرية', trainer: 'أ. رائد المطيري', instructorImg: 'https://images.unsplash.com/photo-1613181013804-1dcba09e6a9d?q=80&w=789&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '12 ساعة', date: '12 ديسمبر', price: '$140', originalPrice: '$200' },
  { id: 11, title: 'علم البيانات وتعلم الآلة', trainer: 'م. فهد السعيد', instructorImg: 'https://images.unsplash.com/flagged/photo-1573603867003-89f5fd7a7576?q=80&w=746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '45 ساعة', date: '18 ديسمبر', price: '$399', originalPrice: '$550' },
  { id: 12, title: 'التفكير التصميمي للابتكار', trainer: 'د. هشام النعيمي', instructorImg: 'https://images.unsplash.com/photo-1581382575275-97901c2635b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '10 ساعة', date: '25 ديسمبر', price: '$120', originalPrice: '$180' },
  { id: 13, title: 'إدارة العمليات وسلاسل الإمداد', trainer: 'أ. سلطان الرويلي', instructorImg: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '22 ساعة', date: '5 يناير', price: '$220', originalPrice: '$330' },
  { id: 14, title: 'الحوسبة السحابية (AWS & Azure)', trainer: 'د. ماجد الهاجري', instructorImg: 'https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '35 ساعة', date: '12 يناير', price: '$280', originalPrice: '$420' },
  { id: 15, title: 'تطوير تطبيقات الويب الحديثة', trainer: 'م. سامي العازمي', instructorImg: 'https://images.unsplash.com/photo-1559718062-361155fad299?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGJ1c2luZXNzJTIwbWFufGVufDB8fDB8fHww', duration: '50 ساعة', date: '20 يناير', price: '$450', originalPrice: '$650' },
  { id: 16, title: 'استراتيجيات التسعير المتقدمة', trainer: 'أ. نايف الحربي', instructorImg: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '14 ساعة', date: '1 فبراير', price: '$170', originalPrice: '$260' },
  { id: 17, title: 'إدارة التغيير المؤسسي', trainer: 'د. حسن الكندري', instructorImg: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '16 ساعة', date: '10 فبراير', price: '$190', originalPrice: '$290' },
  { id: 18, title: 'المالية لغير الماليين', trainer: 'أ. عادل الشهراني', instructorImg: 'https://images.unsplash.com/photo-1675869940341-d495d49010b5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '20 ساعة', date: '15 فبراير', price: '$200', originalPrice: '$300' }
];

export default async function OnlineCourses({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams;
  const pageStr = resolvedSearchParams?.page;
  const page = parseInt(typeof pageStr === 'string' ? pageStr : '1', 10);
  const currentCourses = allOnlineCourses.slice((page - 1) * 6, page * 6);

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>تدريب تفاعلي مباشر من أي مكان</span>
            <h1 className={styles.title}>
              دورات تدريبية <span className={styles.highlight}>أونلاين تفاعلية</span>  مباشرة
            </h1>
            <p className={styles.subtitle}>
              تفاعل مباشرة مع نخبة الخبراء وطور مهاراتك من خلال برامج تدريبية احترافية عبر الإنترنت، بتغطية شاملة لأحدث المجالات بأسلوب تفاعلي وتطبيقي.
            </p>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <div className={styles.decorativeShape1}></div>
              <div className={styles.decorativeShape3}></div>
              <div className={styles.heroImageContainer}>
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="التدريب الأونلاين"
                  className={styles.heroImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className={styles.searchSection}>
        <div className="container">
          <div className={styles.searchContainer}>
            <div className={styles.searchWrapper}>
              <svg className={styles.searchIcon} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              <input 
                type="text" 
                className={styles.searchInput} 
                placeholder="ابحث عن دورتك التدريبية (مثال: الإدارة، التسويق...)" 
              />
              <button className={styles.searchButton}>بحث</button>
            </div>
          </div>
        </div>
      </section>

      <div id="courses" className={`container ${styles.mainContent}`}>
        <aside className={styles.sidebar}>
          <div className={styles.filterGroup}>
            <h3>المجال</h3>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> الإدارة والقيادة
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> التكنولوجيا
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> التسويق
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> الموارد البشرية
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> الإدارة المالية
            </label>
          </div>

          <div className={styles.filterGroup}>
            <h3>تاريخ البدء</h3>
            <input
              type="date"
              className={styles.datePicker}
            />
          </div>

          <div className={styles.filterGroup}>
            <h3>أقصى سعر: $5000</h3>
            <div className={styles.priceSliderContainer}>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                defaultValue={5000}
                className={styles.priceSlider}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--neutral-500)' }}>
                <span>$500</span>
                <span>$5000</span>
              </div>
            </div>
          </div>

          <div className={styles.filterGroup}>
            <h3>مدة البرنامج</h3>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> أقل من 5 أيام
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> 5 - 7 أيام
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> أكثر من 7 أيام
            </label>
          </div>

          <button className="btn-primary" style={{ width: '100%' }}>تطبيق الفلاتر</button>
        </aside>

        <div>
          <div className={styles.coursesGrid}>
            {currentCourses.map((course) => (
              <div key={course.id} className={styles.courseCard}>
                <div className={styles.courseCoverOnline}>
                  <div className={styles.coverPattern}></div>
                  <div className={styles.coverCircle}></div>
                  <div className={styles.coverCircle2}></div>
                  <div className={styles.coverInstructorOnline}>
                    <img src={course.instructorImg} alt={course.trainer} />
                  </div>
                  <div className={styles.coverContentOnline}>
                    <img src="/logo.png" alt="MITA Logo" className={styles.coverLogo} />
                    <h4 className={styles.coverTitle}>{course.title}</h4>
                    <p className={styles.coverSubtitle}>مع {course.trainer}</p>
                    <div className={styles.coverBadge}>
                      أونلاين بث مباشر
                      <span className={styles.liveDot}></span>
                    </div>
                  </div>
                </div>
                <div className={styles.cardContent}>
                  <span className={styles.courseTypeOnline}>أونلاين بث مباشر</span>
                  <h3 className={styles.courseTitle}>{course.title}</h3>
                  <p className={styles.courseDescription}>
                    {getOnlineDescription(course.title)}
                  </p>

                  <div className={styles.trainerInfo}>
                    <img src={course.instructorImg} alt={course.trainer} className={styles.trainerImage} />
                    <span className={styles.trainerName}>المدرب: {course.trainer}</span>
                  </div>

                  <div className={styles.metaInfo}>
                    <div className={styles.metaItem}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.metaIcon}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </div>
                    <div className={styles.metaItem}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.metaIcon}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                      </svg>
                      {course.date}
                    </div>
                  </div>

                  <div className={styles.cardFooter}>
                    <div className={styles.priceContainer}>
                      <span className={styles.originalPrice}>{course.originalPrice}</span>
                      <span className={styles.currentPrice}>{course.price}</span>
                    </div>
                    <Link href={`/courses/${course.id}`} className={`btn-secondary ${styles.detailsBtn}`}>
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.pagination}>
            <Link href="?page=1" scroll={false} className={`${styles.pageItem} ${page === 1 ? styles.active : ''}`}>1</Link>
            <Link href="?page=2" scroll={false} className={`${styles.pageItem} ${page === 2 ? styles.active : ''}`}>2</Link>
            <Link href={`?page=${page < 2 ? page + 1 : 2}`} scroll={false} className={styles.pageArrow}>
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '20px', height: '20px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
