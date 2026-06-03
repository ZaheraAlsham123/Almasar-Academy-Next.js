import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';


export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink}>
            <Image
              src="/logo.png"
              alt="أكاديمية المسار الدولية"
              width={150}
              height={50}
              className={styles.logoImage}
              priority
            />
          </Link>
        </div>

        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li><Link href="/" className={`${styles.navLink} `}>الرئيسية</Link></li>
            <li className={styles.dropdown}>
              <span className={`${styles.navLink} ${styles.dropdownTrigger} `}>
                التدريبات
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.dropdownIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
              <div className={styles.dropdownMenu}>
                <Link href="/in-person-courses" className={`${styles.dropdownItem} ${styles.activeDropdownItem}`}>
                  <span className={styles.dropdownItemTitle}>التدريبات الوجاهية</span>
                </Link>
                <Link href="/online-courses" className={`${styles.dropdownItem} ${styles.activeDropdownItem}`}>
                  <span className={styles.dropdownItemTitle}>الدورات الأونلاين التفاعلية</span>
                </Link>
              </div>
            </li>
            <li className={styles.dropdown}>
              <span className={`${styles.navLink} ${styles.dropdownTrigger} `}>
                للشركات
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.dropdownIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
              <div className={styles.dropdownMenu}>
                <Link href="/training-tourism" className={`${styles.dropdownItem} ${styles.activeDropdownItem}`}>
                  <span className={styles.dropdownItemTitle}>التدريب و السياحة</span>
                </Link>
                <Link href="/customized-training" className={`${styles.dropdownItem} ${styles.activeDropdownItem}`}>
                  <span className={styles.dropdownItemTitle}> تدريبات مخصصة</span>
                </Link>
              </div>
            </li>

            <li><Link href="/about-us" className={`${styles.navLink} `}>من نحن</Link></li>
            <li><Link href="/contact-us" className={`${styles.navLink} `}>تواصل معنا</Link></li>
            <li><Link href="/events" className={`${styles.navLink} `} >الفعاليات</Link></li>
            <li><Link href="/blog" className={`${styles.navLink} `} >المدونة</Link></li>
          </ul>
        </nav>

        <div className={styles.authButtons}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '1px solid var(--neutral-300)', paddingLeft: '16px', marginLeft: '8px' }}>
            <button aria-label="البحث" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--secondary-700)', padding: '4px', display: 'flex' }}>
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '22px', height: '22px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </button>
            <button aria-label="تغيير اللغة" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--secondary-700)', padding: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" style={{ width: '22px', height: '22px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
              </svg>
              <span style={{ fontSize: '14px', fontWeight: 'bold' }}>EN</span>
            </button>
          </div>
          <Link href="/login" className={styles.loginLink}>تسجيل الدخول</Link>
          <Link href="/login?tab=register" className="btn-primary">إنشاء حساب</Link>
        </div>
      </div>
    </header>
  );
}
