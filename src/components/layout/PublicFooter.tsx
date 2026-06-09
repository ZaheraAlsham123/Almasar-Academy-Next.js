"use client";

import Link from 'next/link';
import Image from 'next/image';
import styles from './PublicFooter.module.css';

export default function PublicFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerGrid}>

          {/* Right Column: Logo & Description */}
          <div className={styles.footerBrand}>
            <Link href="/" className={styles.logoLink}>
              <Image
                src="/logo.png"
                alt="أكاديمية المسار الدولية"
                width={200}
                height={150}
                className={styles.logoImage}
                priority
              />
            </Link>
            <p className={styles.brandDesc}> أكاديمية دولية للتدريب الاحترافي تجمع بين التدريب العملي, بالاضافة إلى جولات سياحية في اجمل المدن وبرامج الأونلاين التفاعلية المباشرة، لتزويدك بالمهارات التي تحتاجها للتميز في مسيرتك المهنية والمؤسسية.
            </p>
          </div>

          {/* Middle Column: Quick Links */}
          <div className={styles.footerLinks}>
            <h3 className={styles.linksTitle}>روابط سريعة</h3>
            <ul>
              <li><Link href="/">الرئيسية</Link></li>
              <li><Link href="/courses?type=in-person">التدريبات الوجاهية</Link></li>
              <li><Link href="/courses?type=online">التدريبات الاونلاين</Link></li>
              <li><Link href="/courses?type=online">التدريب و السياحة</Link></li>
              <li><Link href="/courses?type=online">التدريبات المخصصة</Link></li>
              <li><Link href="/about-us">من نحن</Link></li>
              <li><Link href="/beneficiary-policy">سياسة المستفيد</Link></li>
              <li><Link href="/guidelines">الأدلة الارشادية</Link></li>
            </ul>
          </div>

          {/* Left Column: Categories */}
          <div className={styles.footerLinks}>
            <h3 className={styles.linksTitle}>الأقسام</h3>
            <ul>
              <li><Link href="/verify">تحقق من شهادة صادرة</Link></li>
              <li><Link href="/privacy">سياسة الخصوصية</Link></li>
              <li><Link href="/terms">الشروط و الأحكام</Link></li>
            </ul>
          </div>

          {/* Far Left Column: Newsletter */}
          <div className={styles.newsletter}>
            <h3 className={styles.linksTitle}>القائمة البريدية</h3>
            <p className={styles.newsletterText}>
              كن أول من يعلم بالعروض الحصرية و التدريبات الجديدة  - اشترك في قائمتنا البريدية
            </p>
            <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="ادخل بريدك الالكتروني ..." className={styles.newsletterInput} required />
              <button type="submit" className={styles.newsletterSubmit}>
                اشترك
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(180deg)' }}>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>
            <div className={styles.socialIcons}>
              <a href="#" className={styles.socialIcon} aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className={styles.socialIcon} aria-label="X">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                </svg>
              </a>
              <a href="#" className={styles.socialIcon} aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white" />
                </svg>
              </a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

        </div>

        <div className={styles.footerBottom}>
          <p>© 2026 أكاديمية المسار الدولية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
