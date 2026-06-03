import Link from 'next/link';
import styles from './locations.module.css';
import inPersonStyles from '../in-person-courses/in-person-courses.module.css';
import { locationsData } from '../../../utils/locationsData';

export const metadata = {
  title: 'أماكن التدريب السياحي | أكاديمية المسار الدولية',
  description: 'اكتشف أبرز وجهات التدريب السياحي لدينا، حيث نجمع بين التطوير المهني الاحترافي والبرامج السياحية الفاخرة.'
};

export default function TrainingLocations() {
  return (
    <>
      <section className={inPersonStyles.hero}>
        <div className={`container ${inPersonStyles.heroContainer}`}>
          <div className={inPersonStyles.heroContent}>
            <span className={inPersonStyles.badge}>رحلة استثنائية من التعلم والسياحة</span>
            <h1 className={inPersonStyles.title}>
              وجهات التدريب <span className={inPersonStyles.highlight}>السياحي</span> حول العالم
            </h1>
            <p className={inPersonStyles.subtitle}>
              نقدم لك تجربة تدريبية استثنائية في أجمل المدن العالمية، نجمع فيها بين الارتقاء بمسارك المهني عبر برامج متطورة، ورفاهية الإقامة الفندقية مع الجولات السياحية لأبرز المعالم.
            </p>
          </div>
          <div className={inPersonStyles.heroVisual}>
            <div className={inPersonStyles.heroImageWrapper}>
              <div className={inPersonStyles.decorativeShape1}></div>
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

      <div className={`container ${styles.container}`}>
        <div className={styles.locationsGrid}>
          {locationsData.map((location) => (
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
        </div>

        {/* Contact CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaPattern}></div>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>اختر وجهتك التدريبية القادمة معنا!</h2>
            <p className={styles.ctaDesc}>
              هل تبحث عن وجهة سياحية محددة للتدريب ولم تجدها في القائمة؟ تواصل معنا وسنقوم بتنسيق برنامج تدريبي خاص لك في وجهتك المفضلة مع أرقى الخدمات.
            </p>
            <Link href="/contact-us" className="btn-primary" style={{ padding: '12px 32px', fontSize: '16px' }}>
              تواصل معنا الآن
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
