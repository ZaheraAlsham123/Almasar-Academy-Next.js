import Link from 'next/link';
import styles from './locations.module.css';
import inPersonStyles from '../in-person-courses/in-person-courses.module.css';
import MobileFilterWrapper from '../../../components/common/MobileFilterWrapper';
import { locationsData } from '../../../utils/locationsData';
import Pagination from '../../../components/common/Pagination';

export const metadata = {
  title: 'أماكن التدريب السياحي | أكاديمية المسار الدولية',
  description: 'اكتشف أبرز وجهات التدريب السياحي لدينا، حيث نجمع بين التطوير المهني الاحترافي والبرامج السياحية الفاخرة.'
};

export default async function TrainingLocations({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams;
  const pageStr = resolvedSearchParams?.page;
  const page = parseInt(typeof pageStr === 'string' ? pageStr : '1', 10) || 1;
  const countryFilter = typeof resolvedSearchParams?.country === 'string' ? resolvedSearchParams.country : 'all';

  // Get unique countries for filter tabs
  const countries = ['الكل', ...Array.from(new Set(locationsData.map(loc => loc.country)))];

  // Filter locations by country
  const filteredLocations = countryFilter === 'all' || countryFilter === 'الكل'
    ? locationsData
    : locationsData.filter(loc => loc.country === countryFilter);

  // Pagination logic
  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredLocations.length / postsPerPage) || 1;
  const currentLocations = filteredLocations.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <>
      <section className={inPersonStyles.hero}>
        <div className={`container ${inPersonStyles.heroContainer}`}>
          <div className={inPersonStyles.heroContent}>
            <span className={inPersonStyles.badge}>رحلة استثنائية من التعلم والسياحة</span>
            <h1 className={inPersonStyles.title}>
              وجهات <span className={inPersonStyles.highlight}>السياحة التعليمية</span> حول العالم
            </h1>
            <p className={inPersonStyles.subtitle}>
              نقدم لك تجربة تدريبية استثنائية في أجمل المدن العالمية، نجمع فيها الارتقاء بمسارك المهني عبر برامج احترافية, ورفاهية الإقامة   االفندقية مع الجولات السياحية لأبرز المعالم. كما لديك التحكم الكامل في تخصيص وجهتك وموقع تدريبك الذي يتوافق مع أهدافك و رؤيتك الاستراتيجية .
            </p>
            <div className={inPersonStyles.heroActions} style={{ marginTop: 'var(--spacing-lg)' }}>
              <Link href="/customized-training" className="btn-primary" style={{ fontSize: '18px', padding: '14px 32px', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                اختر وجهتك التدريبية القادمة معنا
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '20px', height: '20px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </Link>
            </div>
          </div>
          <div className={inPersonStyles.heroVisual}>
            <div className={inPersonStyles.heroImageWrapper}>
              <div className={inPersonStyles.decorativeShape3}></div>
              <div className={inPersonStyles.heroImageContainer}>
                <img
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="السياحة التدريبية حول العالم"
                  className={inPersonStyles.heroImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={`container ${styles.container} ${inPersonStyles.mainContent}`}>
        {/* Sidebar Filters */}
        <MobileFilterWrapper>
          <aside className={inPersonStyles.sidebar}>
            <div className={inPersonStyles.filterGroup}>
              <h3>اختر البلد</h3>
              {countries.map(country => {
                const isActive = (countryFilter === country) || (countryFilter === 'all' && country === 'الكل');
                return (
                  <Link
                    key={country}
                    href={`?country=${country}&page=1`}
                    scroll={false}
                    className={inPersonStyles.filterLabel}
                    style={{ textDecoration: 'none' }}
                  >
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '16px',
                      height: '16px',
                      border: '1px solid',
                      borderColor: isActive ? 'var(--primary-500)' : 'var(--neutral-300)',
                      borderRadius: '4px',
                      marginLeft: '8px',
                      backgroundColor: isActive ? 'var(--primary-500)' : 'white',
                      transition: 'all 0.2s'
                    }}>
                      {isActive && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: '10px', height: '10px' }}>
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      )}
                    </span>
                    <span style={{ fontWeight: isActive ? '600' : 'normal', color: isActive ? 'var(--primary-600)' : 'inherit' }}>
                      {country}
                    </span>
                  </Link>
                );
              })}
            </div>

            <button className="btn-primary" style={{ width: '100%', padding: '10px', marginTop: '10px' }}>تطبيق الفلتر</button>
          </aside>
        </MobileFilterWrapper>

        {/* Main Grid */}
        <div>
          <div className={inPersonStyles.coursesGrid} style={{ marginTop: 0 }}>
            {currentLocations.map((location) => (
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
                    <Link href={`/training-locations/${location.id}`} className="btn-secondary" style={{ padding: '6px 20px', fontSize: '14px' }}>
                      عرض البرامج
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            {currentLocations.length === 0 && (
              <div className={styles.emptyState}>
                <p>لا توجد مدن مضافة حالياً في هذا البلد.</p>
              </div>
            )}
          </div>

          {filteredLocations.length > 0 && (
            <div style={{ marginTop: '40px' }}>
              <Pagination currentPage={page} totalPages={totalPages} />
            </div>
          )}
        </div>
      </div>

      {/* Contact CTA Banner */}
      <div className={`container ${styles.container}`}>
        <div className={styles.ctaBanner}>
          <div className={styles.ctaPattern}></div>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>اختر وجهتك التدريبية القادمة معنا!</h2>
            <p className={styles.ctaDesc}>
              هل تبحث عن وجهة سياحية محددة للتدريب ولم تجدها في القائمة؟ تواصل معنا وسنقوم بتنسيق برنامج تدريبي خاص لك في وجهتك المفضلة مع أرقى الخدمات.
            </p>
            <Link href="/customized-training" className="btn-primary" style={{ padding: '12px 32px', fontSize: '16px' }}>
              تواصل معنا الآن
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
