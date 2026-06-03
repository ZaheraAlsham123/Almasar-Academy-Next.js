import styles from './verify.module.css';

export default async function VerifyCertificate({ params }: { params: Promise<{ 'qr-id': string }> }) {
  const resolvedParams = await params;
  const qrId = resolvedParams['qr-id'];

  return (
    <div className={styles.container}>
      <div className={`container ${styles.verifyWrapper}`}>
         <div className={styles.card}>
            <div className={styles.header}>
               <div className={styles.statusIcon}>✅</div>
               <h1 className={styles.title}>شهادة معتمدة وموثقة</h1>
               <p className={styles.subtitle}>رقم المرجع: {qrId}</p>
            </div>

            <div className={styles.detailsGrid}>
               <div className={styles.detailItem}>
                  <span className={styles.label}>اسم المتدرب</span>
                  <strong className={styles.value}>سالم عبد الله الرحبي</strong>
               </div>
               <div className={styles.detailItem}>
                  <span className={styles.label}>اسم الدورة التدريبية</span>
                  <strong className={styles.value}>تحليل البيانات المتقدم باستخدام Power BI</strong>
               </div>
               <div className={styles.detailItem}>
                  <span className={styles.label}>تاريخ الإصدار</span>
                  <strong className={styles.value}>20 مايو 2026</strong>
               </div>
               <div className={styles.detailItem}>
                  <span className={styles.label}>حالة الاعتماد</span>
                  <strong className={styles.valueSuccess}>سارية المفعول ومعتمدة</strong>
               </div>
            </div>

            <div className={styles.accreditationInfo}>
               <h3>جهة الاعتماد</h3>
               <p>تم إصدار هذه الشهادة واعتمادها من قبل <strong>أكاديمية المسار الدولية</strong>، وهي مؤسسة تدريبية معتمدة من وزارة التعليم العالي والبحث العلمي والابتكار بسلطنة عُمان.</p>
            </div>
         </div>
      </div>
    </div>
  );
}
