import styles from '../user-account/hub.module.css';

export default function EnterpriseGroups() {
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>بوابة الشركات والمؤسسات (B2B)</h1>
      <p className={styles.pageSubtitle}>مرحباً بك، مدير التدريب بوزارة المالية. لوحة التحكم الخاصة بمجموعاتك التدريبية.</p>

      <div className={styles.statsGrid}>
         <div className={styles.statCard}>
            <div className={styles.statIcon} style={{backgroundColor: '#e0e7ff', color: '#4338ca'}}>🏢</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>3</span>
               <span className={styles.statLabel}>البرامج التدريبية المتعاقد عليها</span>
            </div>
         </div>
         <div className={styles.statCard}>
            <div className={styles.statIcon} style={{backgroundColor: '#fae8ff', color: '#a21caf'}}>👨‍💼</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>150</span>
               <span className={styles.statLabel}>إجمالي موظفيك المتدربين</span>
            </div>
         </div>
      </div>

      <div className={styles.mainGrid}>
         <div className={styles.section}>
            <div className={styles.sectionHeader}>
               <h2>إدارة المجموعات والمتدربين</h2>
               <button className="btn-primary">رفع ملف متدربين (Excel)</button>
            </div>
            
            <div className={styles.courseCard}>
               <div className={styles.courseHeader}>
                  <h3>برنامج الإدارة المالية الحديثة</h3>
                  <span className={styles.badgePrimary}>الدفعة الأولى (50 موظف)</span>
               </div>
               <div style={{display: 'flex', gap: '8px', marginBottom: '16px'}}>
                  <span className={styles.statusSuccess} style={{fontSize: '12px', padding: '2px 8px', borderRadius: '4px'}}>معدل الاجتياز: 92%</span>
               </div>
               <div className={styles.courseActions} style={{justifyContent: 'flex-start', gap: '12px'}}>
                  <button className="btn-secondary">تحميل تقرير الأداء (PDF)</button>
                  <button className="btn-secondary">تحميل الفاتورة</button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
