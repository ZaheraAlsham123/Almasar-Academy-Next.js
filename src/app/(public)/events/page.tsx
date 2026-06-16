import React from 'react';
import Link from 'next/link';
import MobileFilterWrapper from '../../../components/common/MobileFilterWrapper';
import styles from './events.module.css';
import { eventsData } from '../../../utils/eventsData';

export const metadata = {
  title: 'الفعاليات والأخبار | أكاديمية المسار الدولية',
  description: 'تعرف على أحدث الأخبار والفعاليات والأنشطة التي تنظمها أكاديمية المسار الدولية للتدريب.',
};

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams;
  const pageStr = resolvedSearchParams?.page;
  const page = parseInt(typeof pageStr === 'string' ? pageStr : '1', 10) || 1;
  const eventsPerPage = 4;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const totalPages = Math.ceil(eventsData.length / eventsPerPage);
  const currentEvents = eventsData.slice((page - 1) * eventsPerPage, page * eventsPerPage);

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>الأخبار والأنشطة</span>
            <h1 className={styles.title}>
              فعاليات وإنجازات <span className={styles.highlight}>الأكاديمية</span>
            </h1>
            <p className={styles.subtitle}>
              واكب أحدث أخبارنا وفعالياتنا المتجددة. نشاركك هنا أبرز محطات نجاحنا وبرامجنا المصممة لتصنع أثراً ملموساً في مسارك المهني والمؤسسي.            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <div className={styles.decorativeShape1}></div>
              <div className={styles.decorativeShape3}></div>
              <div className={styles.heroImageContainer}>
                <img
                  src="/image_4.png"
                  alt="فعاليات الأكاديمية"
                  className={styles.heroImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className={`container ${styles.mainContent}`}>
        {/* Sidebar Filters */}
        <MobileFilterWrapper>
          <aside className={styles.sidebar}>
            <div className={styles.filterGroup}>
              <h3>التصنيفات</h3>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> أخبار الأكاديمية
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> مؤتمرات
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> ورش عمل
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> فعاليات قادمة
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> إنجازات وشراكات
              </label>
            </div>

            <div className={styles.filterGroup}>
              <h3>حالة الفعالية</h3>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> قريباً
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> مكتمل
              </label>
            </div>

            <button className="btn-primary" style={{ width: '100%', padding: '10px', marginTop: '10px' }}>تطبيق الفرز</button>
          </aside>
        </MobileFilterWrapper>

        {/* Events Grid */}
        <div>
          <div className={styles.eventsGrid}>
            {currentEvents.map((event) => (
              <div key={event.id} className={styles.eventCard}>
                {/* Card Cover */}
                <div className={styles.cardCover}>
                  <img src={event.coverImage} alt={event.title} className={styles.coverImage} />
                  <div className={styles.categoryBadge}>
                    {event.category}
                  </div>
                  <div className={styles.statusBadge} style={{ color: event.status === 'قريباً' ? 'var(--primary-600)' : 'var(--neutral-600)' }}>
                    {event.status}
                  </div>
                </div>

                {/* Card Info */}
                <div className={styles.cardContent}>
                  <h3 className={styles.eventTitle}>{event.title}</h3>
                  <p className={styles.eventDescription}>{event.excerpt}</p>

                  <div className={styles.metaInfo}>
                    <div className={styles.metaItem}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.metaIcon}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                      </svg>
                      {event.publishDate}
                    </div>
                    <div className={styles.metaItem}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.metaIcon}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                      {event.location}
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className={styles.cardFooter}>
                    <Link href={`/events/${event.id}`} className={`btn-primary ${styles.detailsBtn}`} style={{ width: '100%', textAlign: 'center', display: 'block' }}>
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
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
