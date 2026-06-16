import styles from './verify.module.css';

export default async function VerifyCertificate({ params }: { params: Promise<{ 'qr-id': string }> }) {
   const resolvedParams = await params;
   const qrId = resolvedParams['qr-id'];

   return (
      <div className={styles.container}>
         <div className={`container ${styles.verifyWrapper}`}>

            <div className={styles.headerTitle}>
               <h1>تحليل البيانات المتقدم باستخدام Power BI</h1>
            </div>

            <div className={styles.contentGrid}>
               {/* Left Column - Information */}
               <div className={styles.infoColumn}>
                  <div className={styles.verificationBox}>
                     <div className={styles.profileIcon}>
                        <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        <div className={styles.verifiedBadge}>✅</div>
                     </div>
                     <div className={styles.verificationDetails}>
                        <h2>تم إكمالها بواسطة سالم عبد الله الرحبي</h2>
                        <p className={styles.date}>20 مايو 2026</p>
                        <p className={styles.duration}>15 ساعة </p>
                        <p className={styles.verifyText}>
                           حساب سالم عبد الله الرحبي موثق. تقر أكاديمية المسار الدولية إكماله بنجاح لدورة <strong>تحليل البيانات المتقدم باستخدام Power BI</strong>.
                        </p>
                     </div>
                  </div>

                  <div className={styles.courseBox}>
                     <div className={styles.courseLogo}>
                        <span>M</span>
                     </div>
                     <div className={styles.courseInfo}>
                        <h3>تحليل البيانات المتقدم باستخدام Power BI</h3>
                        <p>أكاديمية المسار الدولية</p>
                     </div>
                     <div className={styles.enrollBtn}>
                        <button className="btn-primary">التسجيل في التدريب</button>
                     </div>
                  </div>

                  <div className={styles.skillsSection}>
                     <h3>المهارات المكتسبة</h3>
                     <div className={styles.skillsList}>
                        <span className={styles.skillPill}>تحليل البيانات</span>
                        <span className={styles.skillPill}>Power BI</span>
                        <span className={styles.skillPill}>تصور البيانات</span>
                        <span className={styles.skillPill}>ذكاء الأعمال</span>
                        <span className={styles.skillPill}>إعداد التقارير</span>
                        <span className={styles.skillPill}>DAX</span>
                        <span className={styles.skillPill}>النمذجة</span>
                     </div>
                  </div>
               </div>

               {/* Right Column - Certificate Visual */}
               <div className={styles.certificateColumn}>
                  <div className={styles.certificateVisual}>
                     <div className={styles.certInner}>
                        <div className={styles.certHeader}>
                           <div className={styles.certLogo}>
                              <span>M</span> أكاديمية المسار الدولية
                           </div>
                           <div className={styles.certTitleRight}>COURSE CERTIFICATE</div>
                        </div>

                        <div className={styles.certBody}>
                           <p className={styles.certDate}>20 مايو 2026</p>
                           <h2 className={styles.certName}>سالم عبد الله الرحبي</h2>
                           <p className={styles.certHasCompleted}>أكمل بنجاح الدورة التدريبية</p>
                           <h3 className={styles.certCourse}>تحليل البيانات المتقدم باستخدام Power BI</h3>
                           <p className={styles.certAuth}>دورة تدريبية معتمدة ومقدمة عن بُعد عبر منصة أكاديمية المسار الدولية ومصرحة رسمياً.</p>
                        </div>

                        <div className={styles.certFooter}>
                           <div className={styles.certSignatures}>
                              <div className={styles.sign}>
                                 <div className={styles.signImage}>Ahmad Al-Masar</div>
                                 <p>المدير العام للأكاديمية</p>
                              </div>
                           </div>
                           <div className={styles.certVerifyLink}>
                              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=http://mita.edu.om/verify/${qrId}`} alt="QR Code" width={80} height={80} className={styles.qrCode} />
                              <div>
                                 <p>التحقق من صحة الشهادة:</p>
                                 <a href={`http://localhost:3000/verify/${qrId}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                                    mita.edu.om/verify/{qrId}
                                 </a>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}
