'use client';
import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import styles from './training-tourism.module.css';
import { tourismCourses } from '../../../utils/tourismCoursesData';

function TrainingTourismContent() {
  const [priceFilter, setPriceFilter] = useState(5000);
  const [dateFilter, setDateFilter] = useState('');

  const searchParams = useSearchParams();
  const pageStr = searchParams.get('page');
  const page = parseInt(pageStr || '1', 10) || 1;
  const currentCourses = tourismCourses.slice((page - 1) * 6, page * 6);

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>التدريب والسياحة - تجربة تعليمية لا تُنسى</span>
            <h1 className={styles.title}>
              اكسب الفرصة في التدريب و السياحة مع <span className={styles.highlight}> أكاديمية المسار الدولية للتدريب  </span>
            </h1>
            <p className={styles.subtitle}>
              اجمع بين متعة السفر واكتساب المعارف والخبرات الجديدة. برامجنا التدريبية السياحية تقدم لك رحلة متكاملة تشمل جولات في أجمل مدن العالم وحضور أهم المؤتمرات وتجمعات الشركات الرائدة، بأسلوب احترافي وعصري.
            </p>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <div className={styles.decorativeShape1}></div>
              <div className={styles.decorativeShape3}></div>
              <div className={styles.heroImageContainer}>
                <img
                  src="/Image_2.png"
                  alt="التدريب والسياحة"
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
                placeholder="ابحث عن برنامج تدريبي سياحي..."
              />
              <button className={styles.searchButton}>بحث</button>
            </div>
          </div>
        </div>
      </section>

      <div className={`container ${styles.mainContent}`}>
        {/* Filters Sidebar */}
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
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>

          <div className={styles.filterGroup}>
            <h3>أقصى سعر: ${priceFilter}</h3>
            <div className={styles.priceSliderContainer}>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={priceFilter}
                onChange={(e) => setPriceFilter(Number(e.target.value))}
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

        {/* Courses Grid */}
        <div>
          <div className={styles.coursesGrid}>
            {currentCourses.map((course) => (
              <div key={course.id} className={styles.courseCard}>

                {/* Card Cover with City Image */}
                <div className={styles.cardCover}>
                  <img src={course.cityImage} alt={course.location} className={styles.coverImage} />

                  {/* Location Badge */}
                  <div className={styles.locationBadge}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '14px', height: '14px' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    {course.location}
                  </div>
                  {/* Additional Activity Badge (Conference/Gathering) */}
                  {course.additionalActivity && (
                    <div className={styles.additionalActivityBadge}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                      </svg>
                      {course.additionalActivity}
                    </div>
                  )}


                </div>

                {/* Card Info */}
                <div className={styles.cardContent}>
                  <h3 className={styles.courseTitle}>{course.title}</h3>
                  <p className={styles.courseDescription}>{course.description}</p>



                  {/* Trainer Info */}
                  <div className={styles.trainerInfo}>
                    <img src={course.instructorImg} alt={course.trainer} className={styles.trainerImage} />
                    <span className={styles.trainerName}>المدرب: {course.trainer}</span>
                  </div>

                  {/* Meta Info (Duration & Date) */}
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

                  {/* Footer (Price & CTA) */}
                  <div className={styles.cardFooter}>
                    <div className={styles.priceContainer}>
                      <span className={styles.originalPrice}>{course.originalPrice}</span>
                      <span className={styles.currentPrice}>${course.price}</span>
                    </div>
                    <Link href={`/courses/${course.id}`} className={`btn-secondary ${styles.detailsBtn}`}>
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

export default function TrainingTourism() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '40px 0', textAlign: 'center' }}>جاري التحميل...</div>}>
      <TrainingTourismContent />
    </Suspense>
  );
}
