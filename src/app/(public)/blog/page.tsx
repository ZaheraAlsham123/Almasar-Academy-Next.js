import React from 'react';
import Link from 'next/link';
import MobileFilterWrapper from '../../../components/common/MobileFilterWrapper';
import styles from './blog.module.css';

import Pagination from '../../../components/common/Pagination';

import { blogPosts } from '../../../utils/blogData';

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams;
  const pageStr = resolvedSearchParams?.page;
  const page = parseInt(typeof pageStr === 'string' ? pageStr : '1', 10) || 1;
  const postsPerPage = 6;
  const totalPages = Math.ceil(blogPosts.length / postsPerPage);
  const currentPosts = blogPosts.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>استكشف وتعلم</span>
            <h1 className={styles.title}>
              أحدث <span className={styles.highlight}>المقالات</span> والرؤى
            </h1>
            <p className={styles.subtitle}>
              اكتشف أحدث التوجهات العالمية في سوق العمل. نقدم مقالات تخصصية ورؤى ملهمة تُبقيك في طليعة التطور، وتزودك بالمهارات اللازمة لقيادة مسيرتك المهنية وتنمية أعمالك بنجاح.            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <div className={styles.decorativeShape1}></div>
              <div className={styles.decorativeShape3}></div>
              <div className={styles.heroImageContainer}>
                <img
                  src="/Image_3.jpg"
                  alt="مساحة عمل رقمية"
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
                <input type="checkbox" /> سوق العمل
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> القيادة
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> التقنية
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> تعليم
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> التسويق الشخصي
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> إدارة المشاريع
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> مهارات ناعمة
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> الموارد البشرية
              </label>
              <label className={styles.filterLabel}>
                <input type="checkbox" /> ريادة الأعمال
              </label>
            </div>

            <button className="btn-primary" style={{ width: '100%', padding: '10px', marginTop: '10px' }}>تطبيق</button>
          </aside>
        </MobileFilterWrapper>

        {/* Blog Grid */}
        <div>
          <div className={styles.coursesGrid}>
            {currentPosts.map((post) => (
              <div key={post.id} className={styles.courseCard}>
                {/* Card Cover */}
                <div className={styles.cardCover}>
                  <img src={post.coverImage} alt={post.title} className={styles.coverImage} />
                  <div className={styles.locationBadge}>
                    {post.category}
                  </div>
                </div>

                {/* Card Info */}
                <div className={styles.cardContent}>
                  <h3 className={styles.courseTitle}>{post.title}</h3>
                  <p className={styles.courseDescription}>{post.excerpt}</p>

                  <div className={styles.trainerInfo}>
                    <div className={styles.trainerProfile}>
                      <img src={post.authorImg} alt={post.author} className={styles.trainerImage} />
                      <span className={styles.trainerName}>بقلم: {post.author}</span>
                    </div>
                    <span className={styles.publishDate}>{post.publishDate}</span>
                  </div>

                  {/* Footer CTA */}
                  <div className={styles.cardFooter}>
                    <Link href={`/blog/${post.id}`} className={`btn-primary ${styles.detailsBtn}`} style={{ width: '100%', textAlign: 'center' }}>
                      اقرأ المزيد
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <Pagination currentPage={page} totalPages={totalPages} />
        </div>
      </div>
    </div>
  );
}
