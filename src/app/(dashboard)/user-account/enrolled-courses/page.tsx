import Link from 'next/link';
import styles from './courses.module.css';

export default function EnrolledCourses() {
  return (
    <div>
      <h1 className={styles.pageTitle}>دوراتي التدريبية</h1>
      <p className={styles.pageSubtitle}>قائمة بجميع الدورات التي سجلت بها.</p>

      <div className={styles.tabs}>
         <button className={styles.activeTab}>الحالية</button>
         <button className={styles.tab}>المكتملة</button>
      </div>

      <div className={styles.coursesList}>
         <div className={styles.courseCard}>
            <div className={styles.courseInfo}>
               <span className={styles.badgePrimary}>أونلاين بث مباشر</span>
               <h3>حوكمة الذكاء الاصطناعي والموارد البشرية</h3>
               <p>د. فايزة الحوسيني</p>
            </div>
            <div className={styles.courseProgress}>
               <div className={styles.progressHeader}>
                  <span>الإنجاز</span>
                  <span>40%</span>
               </div>
               <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{width: '40%'}}></div>
               </div>
            </div>
            <div className={styles.courseAction}>
               <Link href="/live-meeting/hr-ai" className="btn-primary">متابعة الدورة</Link>
            </div>
         </div>

         <div className={styles.courseCard}>
            <div className={styles.courseInfo}>
               <span className={styles.badgeSecondary}>حضوري - مسقط</span>
               <h3>القيادة الاستراتيجية للمؤسسات</h3>
               <p>د. عبد المنعم عبد الوهاب</p>
            </div>
            <div className={styles.courseDetails}>
               <p>📍 فندق كمبينسكي الموج</p>
               <p>🗓️ يبدأ: 10 نوفمبر 2026</p>
               <button className="btn-secondary" style={{marginTop: '8px', padding: '4px 12px', fontSize: '12px'}}>عرض تذكرة الدخول (QR)</button>
            </div>
         </div>
      </div>
    </div>
  );
}
