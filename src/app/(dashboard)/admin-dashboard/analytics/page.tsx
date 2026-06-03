import styles from '../../user-account/hub.module.css';

export default function AdminAnalytics() {
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>لوحة الإدارة الشاملة (Admin Portal)</h1>
      <p className={styles.pageSubtitle}>نظرة عامة على أداء الأكاديمية.</p>

      <div className={styles.statsGrid}>
         <div className={styles.statCard}>
            <div className={styles.statIcon} style={{backgroundColor: '#dcfce7', color: '#16a34a'}}>💰</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>$45,200</span>
               <span className={styles.statLabel}>إيرادات هذا الشهر</span>
            </div>
         </div>
         <div className={styles.statCard}>
            <div className={styles.statIcon} style={{backgroundColor: '#e0e7ff', color: '#4338ca'}}>👥</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>1,204</span>
               <span className={styles.statLabel}>إجمالي المستخدمين</span>
            </div>
         </div>
         <div className={styles.statCard}>
            <div className={styles.statIcon} style={{backgroundColor: '#ffedd5', color: '#ea580c'}}>📈</div>
            <div className={styles.statInfo}>
               <span className={styles.statValue}>+24%</span>
               <span className={styles.statLabel}>معدل النمو (YoY)</span>
            </div>
         </div>
      </div>

      <div className={styles.mainGrid}>
         <div className={styles.section}>
            <div className={styles.sectionHeader}>
               <h2>أحدث التسجيلات (Conversions)</h2>
            </div>
            
            <table style={{width: '100%', textAlign: 'right', borderCollapse: 'collapse', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-lg)', overflow: 'hidden'}}>
               <thead>
                  <tr style={{backgroundColor: 'var(--primary-50)', color: 'var(--primary-700)'}}>
                     <th style={{padding: '16px'}}>المتدرب</th>
                     <th style={{padding: '16px'}}>الدورة</th>
                     <th style={{padding: '16px'}}>المبلغ</th>
                     <th style={{padding: '16px'}}>التاريخ</th>
                  </tr>
               </thead>
               <tbody>
                  <tr style={{borderBottom: '1px solid var(--neutral-300)'}}>
                     <td style={{padding: '16px'}}>خالد المعمري</td>
                     <td style={{padding: '16px'}}>تحليل البيانات المتقدم</td>
                     <td style={{padding: '16px'}}>$299</td>
                     <td style={{padding: '16px'}}>اليوم 10:00 ص</td>
                  </tr>
                  <tr style={{borderBottom: '1px solid var(--neutral-300)'}}>
                     <td style={{padding: '16px'}}>وزارة التربية (B2B)</td>
                     <td style={{padding: '16px'}}>القيادة الاستراتيجية</td>
                     <td style={{padding: '16px'}}>$5,000</td>
                     <td style={{padding: '16px'}}>أمس</td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}
