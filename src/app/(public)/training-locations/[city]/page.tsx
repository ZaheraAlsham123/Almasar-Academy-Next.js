import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locationsData } from '../../../../utils/locationsData';
import { allInPersonCourses } from '../../../../utils/coursesData';
import { getInPersonDescription } from '../../../../utils/courseDescriptions';
import styles from '../../in-person-courses/in-person-courses.module.css';

export default async function CityCourses({ params }: { params: Promise<{ city: string }> }) {
  const resolvedParams = await params;
  const cityId = resolvedParams.city;
  const location = locationsData.find(loc => loc.id === cityId);

  if (!location) {
    notFound();
  }

  // Filter courses by city name
  const cityCourses = allInPersonCourses.filter(course => course.location === location.name);

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>وجهتك التدريبية والسياحية المميزة</span>
            <h1 className={styles.title}>
              البرامج التدريبية في <span className={styles.highlight}>{location.name}</span>
            </h1>
            <p className={styles.subtitle}>
              {location.description}
            </p>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <div className={styles.decorativeShape1}></div>
              <div className={styles.decorativeShape3}></div>
              <div className={styles.heroImageContainer}>
                <img
                  src={location.image}
                  alt={`السياحة التدريبية في ${location.name}`}
                  className={styles.heroImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={`container ${styles.container}`} style={{ marginTop: '60px' }}>
        {cityCourses.length > 0 ? (
          <div className={styles.coursesGrid}>
            {cityCourses.map((course) => (
              <div key={course.id} className={styles.courseCard}>
                <div className={styles.courseCoverInPerson}>
                  <div className={styles.coverPattern}></div>
                  <div className={styles.coverCircle}></div>
                  <div className={styles.coverCircle2}></div>
                  <div className={styles.coverInstructor}>
                    <img src={course.instructorImg} alt={course.trainer} />
                  </div>
                  <div className={styles.coverContent}>
                    <img src="/logo.png" alt="MITA Logo" className={styles.coverLogo} />
                    <h4 className={styles.coverTitle}>{course.title}</h4>
                    <p className={styles.coverSubtitle}>مع {course.trainer}</p>
                    <div className={styles.coverBadge}>
                      {course.type} - {course.location}
                    </div>
                  </div>
                </div>
                <div className={styles.courseContent}>
                  <span className={styles.courseTypeInPerson}>{course.type} - {course.location}</span>
                  <p className={styles.courseTitle}>{course.title}</p>
                  
                  <p className={styles.courseDescription} style={{ fontSize: '14px', color: 'var(--neutral-600)', fontWeight: 600, marginBottom: 'var(--spacing-lg)', marginTop: 'var(--spacing-md)' }}>
                    {getInPersonDescription(course.title, course.location)}
                  </p>

                  <p className={styles.courseTrainer}>تقديم: {course.trainer}</p>
                  <div className={styles.courseMeta}>
                    <span style={{ display: 'flex', alignItems: 'center' }}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      {course.duration}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center' }}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                      {course.date}
                    </span>
                  </div>
                  <div className={styles.courseFooter}>
                    <div className={styles.priceContainer}>
                      <span className={styles.courseOriginalPrice}>{course.originalPrice}</span>
                      <span className={styles.coursePrice}>{course.price}</span>
                    </div>
                    <Link href={`/courses/${course.id}`} className="btn-secondary" style={{ padding: '6px 20px', fontSize: '14px' }}>التفاصيل</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <h3 style={{ fontSize: '24px', color: 'var(--secondary-900)', marginBottom: '16px' }}>لا توجد برامج تدريبية مجدولة حالياً في {location.name}</h3>
            <p style={{ fontSize: '18px', color: 'var(--neutral-600)', marginBottom: '32px' }}>تواصل معنا لتنظيم برنامج مخصص لك في هذه الوجهة السياحية الساحرة.</p>
            <Link href="/contact-us" className="btn-primary" style={{ padding: '12px 32px', fontSize: '16px' }}>تواصل معنا الآن</Link>
          </div>
        )}
      </div>
    </>
  );
}
