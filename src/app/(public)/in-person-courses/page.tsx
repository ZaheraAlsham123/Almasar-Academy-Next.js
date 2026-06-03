import Link from 'next/link';
import styles from './in-person-courses.module.css';
import { getInPersonDescription } from '../../../utils/courseDescriptions';

import { allInPersonCourses as allCourses } from '../../../utils/coursesData';

export default async function InPersonCourses({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams;
  const pageStr = resolvedSearchParams?.page;
  const page = parseInt(typeof pageStr === 'string' ? pageStr : '1', 10);
  const dummyCourses = allCourses.slice((page - 1) * 6, page * 6);

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>تدريبات وجاهية شاملة و احترفية في أرقى الوجهات </span>
            <h1 className={styles.title}>
              دورات تدريبية <span className={styles.highlight}>وجاهية</span> في أرقى الوجهات
            </h1>
            <p className={styles.subtitle}>
              اكتسب المهارات العملية وتفاعل وجهاً لوجه مع نخبة الخبراء من خلال برامج حضورية شاملة تغطي أحدث المجالات بأسلوب تفاعلي وتطبيقي.
            </p>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <div className={styles.decorativeShape1}></div>
              <div className={styles.decorativeShape3}></div>
              <div className={styles.heroImageContainer}>
                <img
                  src="/in-person-training-new.jpg"
                  alt="التدريب الوجاهي"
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
            <h3>الموقع</h3>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> اسطنبول، تركيا
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> دبي، الإمارات
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> لندن، بريطانيا
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> باريس، فرنسا
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> صلالة، عمان
            </label>
          </div>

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
            {dummyCourses.map((course) => (
              <div key={course.id} className={styles.courseCard}>
                <div className={styles.courseCoverInPerson}>
                  <div className={styles.coverPattern}>
                    <div className={styles.coverCircle} style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.05 }}></div>
                    <div className={styles.coverCircle2} style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.02 }}></div>
                  </div>
                  <div className={styles.coverInstructor}>
                    <img src={course.instructorImg} alt={course.trainer} />
                  </div>
                  <div className={styles.coverContent}>
                    <img src="/logo.png" alt="MITA Logo" className={styles.coverLogo} />
                    <h4 className={styles.coverTitle}>{course.title}</h4>
                    <p className={styles.coverSubtitle}>مع {course.trainer}</p>
                    <div className={styles.coverBadge}>
                      {course.type.replace(' ', ' - ')} - {course.location}
                    </div>
                  </div>
                </div>
                <div className={styles.cardContent}>
                  <span className={styles.courseTypeInPerson}>{course.type.replace(' ', ' - ')} - {course.location}</span>
                  <h3 className={styles.courseTitle}>{course.title}</h3>
                  <p className={styles.courseDescription}>
                    {getInPersonDescription(course.title, course.location)}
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
