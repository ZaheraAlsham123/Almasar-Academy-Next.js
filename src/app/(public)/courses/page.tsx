import Link from 'next/link';
import inPersonStyles from '../in-person-courses/in-person-courses.module.css';
import onlineStyles from '../online-courses/online-courses.module.css';
import { getInPersonDescription, getOnlineDescription } from '../../../utils/courseDescriptions';

import { allInPersonCourses, allOnlineCourses } from '../../../utils/coursesData';

// Combine and interleave them to make it look diverse
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const combinedCourses: any[] = [];
const maxLen = Math.max(allInPersonCourses.length, allOnlineCourses.length);
for (let i = 0; i < maxLen; i++) {
  if (allInPersonCourses[i]) combinedCourses.push({ ...allInPersonCourses[i], isOnline: false });
  if (allOnlineCourses[i]) combinedCourses.push({ ...allOnlineCourses[i], isOnline: true });
}

import Pagination from '../../../components/common/Pagination';

export default async function Courses({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams;
  const pageStr = resolvedSearchParams?.page;
  const page = parseInt(typeof pageStr === 'string' ? pageStr : '1', 10) || 1;
  const postsPerPage = 6;
  const totalPages = Math.ceil(combinedCourses.length / postsPerPage);
  const currentCourses = combinedCourses.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className={inPersonStyles.container}>
      {/* Professional Hero Section */}
      <section className={inPersonStyles.hero}>
        <div className={`container ${inPersonStyles.heroContainer}`}>
          <div className={inPersonStyles.heroContent}>
            <span className={inPersonStyles.badge}>نخبة التدريب المهني والاحترافي</span>
            <h1 className={inPersonStyles.title}>
              خبرة متكاملة في <span className={inPersonStyles.highlight}>التدريب بجميع أنواعه</span>
            </h1>
            <p className={inPersonStyles.subtitle}>
              نقدم أرقى البرامج التدريبية الحضورية في مختلف الوجهات العالمية، بالإضافة إلى الدورات التفاعلية المباشرة (أونلاين) باستخدام أحدث تقنيات التعليم لضمان تجربة لا تُنسى وبناء مهارات عملية تواكب سرعة تطور سوق العمل.
            </p>
          </div>
          <div className={inPersonStyles.heroVisual}>
            <div className={inPersonStyles.heroImageWrapper}>
              <div className={inPersonStyles.decorativeShape1}></div>
              <div className={inPersonStyles.decorativeShape3}></div>
              <div className={inPersonStyles.heroImageContainer}>
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop"
                  alt="التدريب بجميع أنواعه"
                  className={inPersonStyles.heroImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className={inPersonStyles.searchSection}>
        <div className="container">
          <div className={inPersonStyles.searchContainer}>
            <div className={inPersonStyles.searchWrapper}>
              <svg className={inPersonStyles.searchIcon} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              <input
                type="text"
                className={inPersonStyles.searchInput}
                placeholder="ابحث عن دورتك التدريبية (مثال: الإدارة، التسويق...)"
              />
              <button className={inPersonStyles.searchButton}>بحث</button>
            </div>
          </div>
        </div>
      </section>

      <div id="courses" className={`container ${inPersonStyles.mainContent}`}>
        <aside className={inPersonStyles.sidebar}>
          <div className={inPersonStyles.filterGroup}>
            <h3>الموقع</h3>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> أونلاين
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> اسطنبول، تركيا
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> دبي، الإمارات
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> لندن، بريطانيا
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> باريس، فرنسا
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> صلالة، عمان
            </label>
          </div>

          <div className={inPersonStyles.filterGroup}>
            <h3>المجال</h3>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> الإدارة والقيادة
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> التكنولوجيا
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> التسويق
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> الموارد البشرية
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> الإدارة المالية
            </label>
          </div>

          <div className={inPersonStyles.filterGroup}>
            <h3>تاريخ البدء</h3>
            <input
              type="date"
              className={inPersonStyles.datePicker}
            />
          </div>

          <div className={inPersonStyles.filterGroup}>
            <h3>أقصى سعر: $5000</h3>
            <div className={inPersonStyles.priceSliderContainer}>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                defaultValue={5000}
                className={inPersonStyles.priceSlider}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--neutral-500)' }}>
                <span>$500</span>
                <span>$5000</span>
              </div>
            </div>
          </div>

          <div className={inPersonStyles.filterGroup}>
            <h3>مدة البرنامج</h3>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> أقل من 5 أيام
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> 5 - 7 أيام
            </label>
            <label className={inPersonStyles.filterLabel}>
              <input type="checkbox" /> أكثر من 7 أيام
            </label>
          </div>

          <button className="btn-primary" style={{ width: '100%' }}>تطبيق الفلاتر</button>
        </aside>

        <div>
          <div className={inPersonStyles.coursesGrid}>
            {currentCourses.map((course) => {
              if (course.isOnline) {
                return (
                  <div key={`online-${course.id}`} className={onlineStyles.courseCard}>
                    <div className={onlineStyles.courseCoverOnline}>
                      <div className={onlineStyles.coverPattern}></div>
                      <div className={onlineStyles.coverCircle}></div>
                      <div className={onlineStyles.coverCircle2}></div>
                      <div className={onlineStyles.coverInstructorOnline}>
                        <img src={course.instructorImg} alt={course.trainer} />
                      </div>
                      <div className={onlineStyles.coverContentOnline}>
                        <img src="/logo.png" alt="MITA Logo" className={onlineStyles.coverLogo} />
                        <h4 className={onlineStyles.coverTitle}>{course.title}</h4>
                        <p className={onlineStyles.coverSubtitle}>مع {course.trainer}</p>
                        <div className={onlineStyles.coverBadge}>
                          أونلاين بث مباشر
                          <span className={onlineStyles.liveDot}></span>
                        </div>
                      </div>
                    </div>
                    <div className={onlineStyles.cardContent}>
                      <span className={onlineStyles.courseTypeOnline}>أونلاين بث مباشر</span>
                      <h3 className={onlineStyles.courseTitle}>{course.title}</h3>
                      <p className={onlineStyles.courseDescription}>
                        {getOnlineDescription(course.title)}
                      </p>

                      <div className={onlineStyles.trainerInfo}>
                        <img src={course.instructorImg} alt={course.trainer} className={onlineStyles.trainerImage} />
                        <span className={onlineStyles.trainerName}>المدرب: {course.trainer}</span>
                      </div>

                      <div className={onlineStyles.metaInfo}>
                        <div className={onlineStyles.metaItem}>
                          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={onlineStyles.metaIcon}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {course.duration}
                        </div>
                        <div className={onlineStyles.metaItem}>
                          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={onlineStyles.metaIcon}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                          </svg>
                          {course.date}
                        </div>
                      </div>

                      <div className={onlineStyles.cardFooter}>
                        <div className={onlineStyles.priceContainer}>
                          {course.originalPrice && <span className={onlineStyles.originalPrice}>{course.originalPrice}</span>}
                          <span className={onlineStyles.currentPrice}>{course.price}</span>
                        </div>
                        <Link href={`/online-courses/${course.id}`} className={`btn-secondary ${onlineStyles.detailsBtn}`}>
                          التفاصيل
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              } else {
                return (
                  <div key={`inperson-${course.id}`} className={inPersonStyles.courseCard}>
                    <div className={inPersonStyles.courseCoverInPerson}>
                      <div className={inPersonStyles.coverPattern}>
                        <div className={inPersonStyles.coverCircle} style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.05 }}></div>
                        <div className={inPersonStyles.coverCircle2} style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.02 }}></div>
                      </div>
                      <div className={inPersonStyles.coverInstructor}>
                        <img src={course.instructorImg} alt={course.trainer} />
                      </div>
                      <div className={inPersonStyles.coverContent}>
                        <img src="/logo.png" alt="MITA Logo" className={inPersonStyles.coverLogo} />
                        <h4 className={inPersonStyles.coverTitle}>{course.title}</h4>
                        <p className={inPersonStyles.coverSubtitle}>مع {course.trainer}</p>
                        <div className={inPersonStyles.coverBadge}>
                          {course.type.replace(' ', ' - ')} - {course.location}
                        </div>
                      </div>
                    </div>
                    <div className={inPersonStyles.cardContent}>
                      <span className={inPersonStyles.courseTypeInPerson}>{course.type.replace(' ', ' - ')} - {course.location}</span>
                      <h3 className={inPersonStyles.courseTitle}>{course.title}</h3>
                      <p className={inPersonStyles.courseDescription}>
                        {getInPersonDescription(course.title, course.location)}
                      </p>

                      <div className={inPersonStyles.trainerInfo}>
                        <img src={course.instructorImg} alt={course.trainer} className={inPersonStyles.trainerImage} />
                        <span className={inPersonStyles.trainerName}>المدرب: {course.trainer}</span>
                      </div>

                      <div className={inPersonStyles.metaInfo}>
                        <div className={inPersonStyles.metaItem}>
                          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={inPersonStyles.metaIcon}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {course.duration}
                        </div>
                        <div className={inPersonStyles.metaItem}>
                          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={inPersonStyles.metaIcon}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                          </svg>
                          {course.date}
                        </div>
                      </div>

                      <div className={inPersonStyles.cardFooter}>
                        <div className={inPersonStyles.priceContainer}>
                          {course.originalPrice && <span className={inPersonStyles.originalPrice}>{course.originalPrice}</span>}
                          <span className={inPersonStyles.currentPrice}>{course.price}</span>
                        </div>
                        <Link href={`/courses/${course.id}`} className={`btn-secondary ${inPersonStyles.detailsBtn}`}>
                          التفاصيل
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }
            })}
          </div>

          <Pagination currentPage={page} totalPages={totalPages} />
        </div>
      </div>
    </div>
  );
}
