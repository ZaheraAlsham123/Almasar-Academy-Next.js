import Link from 'next/link';
import styles from './hub.module.css';

export default function DashboardHub() {
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>مرحباً سالم،</h1>
      <p className={styles.pageSubtitle}>إليك ملخص لنشاطاتك التعليمية الحالية.</p>

      {/* Stats Overview */}
      <div className={styles.statsGrid}>
         <div className={styles.statCard}>
            <div className={styles.statIcon}>📚</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>2</span>
               <span className={styles.statLabel}>دورات نشطة</span>
            </div>
         </div>
         <div className={styles.statCard}>
            <div className={styles.statIcon}>🏆</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>5</span>
               <span className={styles.statLabel}>شهادات معتمدة</span>
            </div>
         </div>
         <div className={styles.statCard}>
            <div className={styles.statIcon}>⭐</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>1,200</span>
               <span className={styles.statLabel}>نقطة ولاء (Gamification)</span>
            </div>
         </div>
      </div>

      <div className={styles.mainGrid}>
         {/* Upcoming/Active Courses */}
         <div className={styles.section}>
            <div className={styles.sectionHeader}>
               <h2>دوراتي الحالية</h2>
               <Link href="/user-account/enrolled-courses" className={styles.linkText}>عرض الكل</Link>
            </div>
            
            <div className={styles.courseCard}>
               <div className={styles.courseHeader}>
                  <h3>حوكمة الذكاء الاصطناعي والموارد البشرية</h3>
                  <span className={styles.badgePrimary}>أونلاين بث مباشر</span>
               </div>
               <div className={styles.courseProgress}>
                  <div className={styles.progressHeader}>
                     <span>نسبة الإنجاز</span>
                     <span>40%</span>
                  </div>
                  <div className={styles.progressBar}>
                     <div className={styles.progressFill} style={{width: '40%'}}></div>
                  </div>
               </div>
               <div className={styles.courseActions}>
                  <Link href="/live-meeting/hr-ai-session" className="btn-primary">دخول قاعة البث</Link>
               </div>
            </div>
         </div>

         {/* Tasks & Assignments */}
         <div className={styles.section}>
            <div className={styles.sectionHeader}>
               <h2>المهام والاختبارات القادمة</h2>
            </div>
            
            <div className={styles.taskCard}>
               <div className={styles.taskIcon}>📋</div>
               <div className={styles.taskInfo}>
                  <h4>اختبار بعدي: إدارة المخاطر</h4>
                  <p>ينتهي في: غداً الساعة 11:59 مساءً</p>
               </div>
               <Link href="/user-account/enrolled-quizzes" className="btn-secondary">ابدأ الاختبار</Link>
            </div>

            <div className={styles.taskCard}>
               <div className={styles.taskIcon}>📁</div>
               <div className={styles.taskInfo}>
                  <h4>تسليم دراسة الحالة: تحليل البيانات</h4>
                  <p>تم التسليم. بانتظار تقييم المدرب.</p>
               </div>
               <span className={styles.statusSuccess}>مكتمل</span>
            </div>
         </div>
      </div>
    </div>
  );
}
