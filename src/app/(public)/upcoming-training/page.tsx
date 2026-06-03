import React from 'react';
import styles from './page.module.css';

export const metadata = {
  title: 'التدريبات القادمة | أكاديمية المسار الدولية',
  description: 'اطلع على جدول التدريبات والدورات القادمة في أكاديمية المسار الدولية للتدريب الاحترافي.',
};

export default function UpcomingTrainingPage() {
  return (
    <>
      {/* Professional Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>جدول محدث بانتظام</span>
            <h1 className={styles.title}>
              خطط لنجاحك مع <span className={styles.highlight}>التدريبات القادمة</span>
            </h1>
            <p className={styles.subtitle}>
              تعرف على جدول دوراتنا وبرامجنا التدريبية القادمة، وابدأ رحلتك في الاستثمار بمستقبلك المهني مع أكاديمية المسار الدولية للتدريب.
            </p>
          </div>

          <div className={styles.heroVisual}>
            {/* Custom CSS Calendar Mockup for Visual Identity */}
            <div className={styles.calendarMockup}>
              <div className={styles.calendarHeader}>
                <span>أبرز البرامج التدريبية</span>

              </div>
              <div className={styles.calendarBody}>
                <div className={styles.calendarRow}>
                  <div className={styles.calendarDate}>
                  </div>
                  <div className={styles.calendarEvent}>
                    <div className={styles.eventLine1}></div>
                    <div className={styles.eventLine2}></div>
                  </div>
                </div>
                <div className={styles.calendarRow}>
                  <div className={styles.calendarDate}>
                  </div>
                  <div className={styles.calendarEvent}>
                    <div className={styles.eventLine1}></div>
                    <div className={styles.eventLine2}></div>
                  </div>
                </div>
                <div className={styles.calendarRow}>
                  <div className={styles.calendarDate}>
                  </div>
                  <div className={styles.calendarEvent}>
                    <div className={styles.eventLine1}></div>
                    <div className={styles.eventLine2}></div>
                  </div>
                </div>
              </div>

              {/* Floating Card - Top Right */}
              <div className={`${styles.floatingCard} ${styles.floatingCardTopRight}`}>
                <div className={styles.cardIcon}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4>مواعيد مرنة</h4>
                </div>
              </div>

              {/* Floating Card - Bottom Left */}
              <div className={`${styles.floatingCard} ${styles.floatingCardBottomLeft}`}>
                <div className={styles.cardIcon}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                </div>
                <div>
                  <h4>دورات متميزة</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Section */}
      <section className={styles.pdfSection}>
        <div className="container">
          <div className={styles.pdfWrapper}>
            {/* PDF Viewer */}
            <iframe
              src="/upcoming-courses.pdf"
              className={styles.pdfFrame}
              title="جدول التدريبات القادمة"
            ></iframe>

            {/* Fallback Action for downloading the PDF */}
            <div className={styles.fallbackAction}>
              <span className={styles.fallbackText}>
                هل تفضل الاحتفاظ بنسخة من الجدول؟
              </span>
              <a
                href="/upcoming-courses.pdf"
                download="upcoming-courses.pdf"
                className="btn-primary"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className={styles.downloadIcon}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                تحميل الملف (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
