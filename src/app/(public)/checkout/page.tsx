import Link from 'next/link';
import styles from './checkout.module.css';

export default function Checkout() {
  return (
    <div className={styles.container}>
      <div className={`container ${styles.checkoutWrapper}`}>
         <div className={styles.header}>
            <h1>إتمام الطلب</h1>
            <p>أنت على بعد خطوة واحدة من بدء رحلتك التعليمية</p>
         </div>

         <div className={styles.grid}>
            {/* Payment Form */}
            <div className={styles.paymentSection}>
               <div className={styles.card}>
                  <h2>معلومات الدفع</h2>
                  <form className={styles.form}>
                     <div className={styles.formGroup}>
                        <label>الاسم على البطاقة</label>
                        <input type="text" placeholder="الاسم الكامل كما هو في البطاقة" />
                     </div>
                     <div className={styles.formGroup}>
                        <label>رقم البطاقة</label>
                        <input type="text" placeholder="0000 0000 0000 0000" />
                     </div>
                     <div className={styles.row}>
                        <div className={styles.formGroup}>
                           <label>تاريخ الانتهاء</label>
                           <input type="text" placeholder="MM/YY" />
                        </div>
                        <div className={styles.formGroup}>
                           <label>رمز الأمان (CVV)</label>
                           <input type="text" placeholder="123" />
                        </div>
                     </div>
                     <div className={styles.secureNote}>
                        🔒 جميع معاملاتك محمية ومشفرة بتقنية 256-bit
                     </div>
                  </form>
               </div>
            </div>

            {/* Order Summary */}
            <div className={styles.summarySection}>
               <div className={styles.card}>
                  <h2>ملخص الطلب</h2>
                  <div className={styles.orderItem}>
                     <div>
                        <h3>حوكمة الذكاء الاصطناعي والموارد البشرية</h3>
                        <p>أونلاين بث مباشر</p>
                     </div>
                     <div className={styles.price}>$299</div>
                  </div>
                  
                  <div className={styles.divider}></div>
                  
                  <div className={styles.totals}>
                     <div className={styles.totalRow}>
                        <span>المجموع الفرعي</span>
                        <span>$299</span>
                     </div>
                     <div className={styles.totalRow}>
                        <span>الخصم</span>
                        <span>-$0</span>
                     </div>
                     <div className={`${styles.totalRow} ${styles.finalTotal}`}>
                        <span>الإجمالي</span>
                        <span>$299</span>
                     </div>
                  </div>

                  {/* On successful checkout, typically redirects to dashboard */}
                  <Link href="/user-account" className={`btn-primary ${styles.payBtn}`}>
                     تأكيد الدفع ($299)
                  </Link>
                  <p className={styles.termsNote}>
                     بالنقر على "تأكيد الدفع" فإنك توافق على <Link href="/terms">الشروط والأحكام</Link> الخاصة بالأكاديمية.
                  </p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
