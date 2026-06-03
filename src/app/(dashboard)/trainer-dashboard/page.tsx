import styles from '../user-account/hub.module.css';
import Link from 'next/link';

export default function TrainerDashboard() {
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>لوحة تحكم المدرب</h1>
      <p className={styles.pageSubtitle}>مرحباً بك، د. فايزة. إليك إحصائيات التفاعل لدوراتك الحالية.</p>

      {/* Engagement Metrics */}
      <div className={styles.statsGrid}>
         <div className={styles.statCard}>
            <div className={styles.statIcon} style={{backgroundColor: '#e0f2fe', color: '#0284c7'}}>👥</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>125</span>
               <span className={styles.statLabel}>إجمالي الطلاب</span>
            </div>
         </div>
         <div className={styles.statCard}>
            <div className={styles.statIcon} style={{backgroundColor: '#dcfce7', color: '#16a34a'}}>📈</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>87%</span>
               <span className={styles.statLabel}>متوسط الحضور</span>
            </div>
         </div>
         <div className={styles.statCard}>
            <div className={styles.statIcon} style={{backgroundColor: '#fef3c7', color: '#d97706'}}>📝</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>12</span>
               <span className={styles.statLabel}>مهام بانتظار التقييم</span>
            </div>
         </div>
      </div>

      <div className={styles.mainGrid}>
         {/* Manage Courses */}
         <div className={styles.section}>
            <div className={styles.sectionHeader}>
               <h2>إدارة دوراتي</h2>
            </div>
            
            <div className={styles.courseCard}>
               <div className={styles.courseHeader}>
                  <h3>حوكمة الذكاء الاصطناعي والموارد البشرية</h3>
                  <span className={styles.badgePrimary}>أونلاين بث مباشر</span>
               </div>
               <div style={{display: 'flex', gap: '8px', marginBottom: '16px'}}>
                  <span className={styles.statusSuccess} style={{fontSize: '12px', padding: '2px 8px', borderRadius: '4px'}}>الحضور: 90%</span>
                  <span style={{fontSize: '12px', backgroundColor: '#f3f4f6', color: '#4b5563', padding: '2px 8px', borderRadius: '4px'}}>الطلاب: 45</span>
               </div>
               <div className={styles.courseActions} style={{justifyContent: 'flex-start', gap: '12px'}}>
                  <button className="btn-secondary">تقييم المهام</button>
                  <button className="btn-primary">إصدار الشهادات (40 جاهز)</button>
               </div>
            </div>
         </div>

         {/* Student Activity Feed */}
         <div className={styles.section}>
            <div className={styles.sectionHeader}>
               <h2>أحدث التفاعلات</h2>
            </div>
            
            <div className={styles.taskCard}>
               <div className={styles.taskIcon} style={{backgroundColor: '#f3f4f6', fontSize: '20px'}}>👤</div>
               <div className={styles.taskInfo}>
                  <h4>أحمد الكندي سلم الواجب</h4>
                  <p>دراسة الحالة: التحيز في الخوارزميات (قبل 10 دقائق)</p>
               </div>
            </div>

            <div className={styles.taskCard}>
               <div className={styles.taskIcon} style={{backgroundColor: '#f3f4f6', fontSize: '20px'}}>👤</div>
               <div className={styles.taskInfo}>
                  <h4>سالم الرحبي اجتاز الاختبار</h4>
                  <p>الاختبار البعدي للموارد البشرية (قبل ساعتين)</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
