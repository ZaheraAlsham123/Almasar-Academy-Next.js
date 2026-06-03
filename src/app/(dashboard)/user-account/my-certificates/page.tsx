import Link from 'next/link';
import styles from './certs.module.css';

export default function MyCertificates() {
  return (
    <div>
      <div className={styles.header}>
         <div>
            <h1 className={styles.pageTitle}>خزانة الشهادات</h1>
            <p className={styles.pageSubtitle}>جميع شهاداتك المعتمدة المحفوظة بتقنية QR Code لسهولة التحقق.</p>
         </div>
         <div className={styles.pointsBadge}>
            <span className={styles.pointsIcon}>⭐</span>
            <span>النقاط: 1,200</span>
         </div>
      </div>

      <div className={styles.certsGrid}>
         {/* Certificate Card 1 */}
         <div className={styles.certCard}>
            <div className={styles.certVisual}>
               <div className={styles.certThumb}>
                  <div className={styles.certMock}>
                     <div className={styles.certRibbon}></div>
                     <p>شهادة إتمام</p>
                  </div>
               </div>
               <div className={styles.qrCode}>
                  {/* Mock QR Code */}
                  <div className={styles.qrMock}></div>
               </div>
            </div>
            <div className={styles.certInfo}>
               <h3>تحليل البيانات المتقدم باستخدام Power BI</h3>
               <p className={styles.issueDate}>تاريخ الإصدار: 20 مايو 2026</p>
               <span className={styles.statusSuccess}>معتمدة - سارية المفعول</span>
            </div>
            <div className={styles.certActions}>
               <button className="btn-primary" style={{flex: 1}}>تحميل PDF</button>
               <Link href="/verify/12345" className="btn-secondary" style={{flex: 1, textAlign: 'center'}}>رابط التحقق</Link>
            </div>
         </div>

         {/* Certificate Card 2 */}
         <div className={styles.certCard}>
            <div className={styles.certVisual}>
               <div className={styles.certThumb}>
                  <div className={styles.certMock}>
                     <div className={styles.certRibbon}></div>
                     <p>شهادة إتمام</p>
                  </div>
               </div>
               <div className={styles.qrCode}>
                  {/* Mock QR Code */}
                  <div className={styles.qrMock}></div>
               </div>
            </div>
            <div className={styles.certInfo}>
               <h3>أساسيات الأمن السيبراني</h3>
               <p className={styles.issueDate}>تاريخ الإصدار: 15 فبراير 2026</p>
               <span className={styles.statusSuccess}>معتمدة - سارية المفعول</span>
            </div>
            <div className={styles.certActions}>
               <button className="btn-primary" style={{flex: 1}}>تحميل PDF</button>
               <Link href="/verify/67890" className="btn-secondary" style={{flex: 1, textAlign: 'center'}}>رابط التحقق</Link>
            </div>
         </div>
      </div>
    </div>
  );
}
