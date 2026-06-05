import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '../../../../utils/blogData';
import styles from './blog-details.module.css';

// Generate dynamic rich content for the blog post
const generateArticleContent = (title: string, excerpt: string, includeImage: boolean) => {
  return (
    <div className={styles.articleBody}>
      <p style={{ fontWeight: 600, fontSize: '22px' }}>{excerpt}</p>
      
      <p>في عصر يتسارع فيه التطور التكنولوجي وتتغير فيه ديناميكيات الأسواق بشكل يومي، لم يعد الاعتماد على المهارات التقليدية كافياً لتحقيق النجاح المهني أو المؤسسي. يمثل هذا الموضوع أحد أهم المحاور التي يجب على المهنيين وصناع القرار الالتفات إليها لضمان الاستدامة والتميز في بيئة تنافسية.</p>

      <h2>أهمية الاستعداد للمستقبل</h2>
      <p>من الضروري أن ندرك أن التحولات الحالية لا تقتصر فقط على الجانب التقني، بل تشمل أيضاً طرق العمل، نماذج القيادة، وكيفية التواصل. إن القدرة على التكيف والتعلم المستمر هي العملة الأغلى في اقتصاد المعرفة الحديث.</p>

      {includeImage && (
        <img 
          src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=800&auto=format&fit=crop" 
          alt="صورة توضيحية للمقال" 
          className={styles.inlineImage} 
        />
      )}

      <div className={styles.articleQuote}>
        "الاستثمار في الذات وفي تطوير المهارات الناعمة والصلبة على حد سواء هو الضمان الوحيد للنجاح في عالم دائم التغير."
      </div>

      <h3>خطوات عملية للتطبيق</h3>
      <p>لتحقيق أقصى استفادة من هذه المفاهيم، يجب البدء بتحليل الفجوات الحالية في المهارات أو العمليات، ومن ثم وضع خطة تدريجية للتحسين. يشمل ذلك الاستفادة من البرامج التدريبية المتخصصة، قراءة التحليلات المتعمقة، وبناء شبكة علاقات مهنية قوية تدعم مسيرة التطور.</p>

      <p>ختاماً، إن الفرص العظيمة تأتي لأولئك الذين يستعدون لها اليوم. لذلك، فإن البدء بخطوات صغيرة نحو التغيير الإيجابي سيحدث فرقاً كبيراً في المدى الطويل.</p>
    </div>
  );
};

export default async function BlogDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const postId = parseInt(resolvedParams.id, 10);
  
  const post = blogPosts.find(p => p.id === postId);
  
  if (!post) {
    notFound();
  }

  // Get 3 related posts (excluding the current one)
  const relatedPosts = blogPosts.filter(p => p.id !== postId).slice(0, 3);
  
  // Decide whether to include an inline image (for example, even IDs get an image)
  const hasInlineImage = postId % 2 === 0;

  return (
    <div className={styles.pageWrapper}>
      
      <article className={styles.articleContainer}>
        {/* Article Header (White Background) */}
        <header className={styles.articleHeader}>
          <span className={styles.categoryBadge}>{post.category}</span>
          <h1 className={styles.title}>{post.title}</h1>
          
          <div className={styles.metaInfo}>
            <div className={styles.authorProfile}>
              <img src={post.authorImg} alt={post.author} className={styles.authorImage} />
              <div className={styles.authorDetails}>
                <span className={styles.authorName}>{post.author}</span>
                <span className={styles.publishDate}>{post.publishDate}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className={styles.featuredImageWrapper}>
          <img src={post.coverImage} alt={post.title} className={styles.featuredImage} />
        </div>

        {/* Article Content */}
        {generateArticleContent(post.title, post.excerpt, hasInlineImage)}

        {/* Share Section */}
        <div className={styles.shareSection}>
          <span className={styles.shareTitle}>شارك هذا المقال:</span>
          <button className={styles.shareBtn} title="تويتر (X)">
            <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '20px' }}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </button>
          <button className={styles.shareBtn} title="لينكد إن">
            <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '20px' }}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </button>
          <button className={styles.shareBtn} title="فيسبوك">
            <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '20px' }}><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
          </button>
        </div>
      </article>

      {/* Related Articles Section */}
      <section className={styles.relatedSection}>
        <div className="container">
          <h2 className={styles.relatedTitle}>اقرأ مقالات أخرى</h2>
          <div className={styles.coursesGrid}>
            {relatedPosts.map((relPost) => (
              <div key={relPost.id} className={styles.courseCard}>
                <div className={styles.cardCover}>
                  <img src={relPost.coverImage} alt={relPost.title} className={styles.coverImage} />
                  <div className={styles.locationBadge}>{relPost.category}</div>
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.courseTitle}>{relPost.title}</h3>
                  
                  <div className={styles.trainerInfo}>
                    <div className={styles.trainerProfile}>
                      <img src={relPost.authorImg} alt={relPost.author} className={styles.trainerImage} />
                      <span className={styles.trainerName}>{relPost.author}</span>
                    </div>
                  </div>

                  <div className={styles.cardFooter}>
                    <Link href={`/blog/${relPost.id}`} className={`btn-primary ${styles.detailsBtn}`} style={{ width: '100%', textAlign: 'center' }}>
                      اقرأ المزيد
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
