import Link from 'next/link';
import styles from './dashboard-layout.module.css';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.layout}>
      {/* Sidebar Navigation */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
           <Link href="/">
             <div className={styles.logo}>أكاديمية <span className={styles.highlight}>المسار</span></div>
           </Link>
        </div>
        <nav className={styles.nav}>
           <ul>
              <li><Link href="/user-account" className={styles.navLink}>اللوحة الرئيسية</Link></li>
              <li><Link href="/user-account/enrolled-courses" className={styles.navLink}>دوراتي</Link></li>
              <li><Link href="/user-account/enrolled-assignments" className={styles.navLink}>المهام التطبيقية</Link></li>
              <li><Link href="/user-account/enrolled-quizzes" className={styles.navLink}>الاختبارات</Link></li>
              <li><Link href="/user-account/my-certificates" className={styles.navLink}>شهاداتي</Link></li>
              <li className={styles.logout}><Link href="/login" className={styles.navLink}>تسجيل الخروج</Link></li>
           </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.mainContent}>
         <header className={styles.topbar}>
            <div className={styles.userInfo}>
               <div className={styles.avatar}>س</div>
               <div>
                  <span className={styles.userName}>سالم عبد الله الرحبي</span>
                  <span className={styles.userRole}>متدرب</span>
               </div>
            </div>
         </header>
         <div className={styles.contentArea}>
            {children}
         </div>
      </main>
    </div>
  );
}
