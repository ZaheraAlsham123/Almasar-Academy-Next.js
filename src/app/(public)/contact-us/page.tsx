import React from 'react';
import styles from './page.module.css';

export const metadata = {
  title: 'تواصل معنا | أكاديمية المسار الدولية',
  description: 'تواصل مع أكاديمية المسار الدولية للتدريب للإجابة على استفساراتك واكتشاف فرص التعاون.',
};

export default function ContactUsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>نحن هنا من أجلك</span>
            <h1 className={styles.title}>
              يسعدنا <span className={styles.highlight}>تواصلك معنا</span>
            </h1>
            <p className={styles.subtitle}>
              سواء كان لديك استفسار حول برامجنا التدريبية، أو ترغب في تصميم حلول مخصصة لشركتك، فإن فريقنا متواجد دائماً لتقديم الدعم والإجابة على كافة تساؤلاتك بكل احترافية وسرعة.            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <div className={styles.decorativeShape1}></div>
              <div className={styles.decorativeShape3}></div>
              <div className={styles.heroImageContainer}>
                <img
                  src="/call_center.png"
                  alt="موظف الدعم وخدمة العملاء"
                  className={styles.heroImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className={styles.contentSection}>
        <div className="container">
          <div className={styles.contactGrid}>

            {/* Contact Info Column */}
            <div className={styles.infoColumn}>
              <a href="tel:+96812345678" className={styles.infoCard} style={{ textDecoration: 'none', color: 'inherit', display: 'flex' }}>
                <div className={styles.infoCardIcon}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.496-4.196-7.092-7.092l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div className={styles.infoCardContent}>
                  <h3>رقم الهاتف</h3>
                  <p>يسعدنا تلقي اتصالاتكم</p>
                  <p style={{ direction: 'ltr', textAlign: 'right', fontWeight: 'bold', marginTop: '4px', color: 'var(--primary-600)' }}>+968 1234 5678</p>
                </div>
              </a>

              <a href="mailto:info@mita-academy.com" className={styles.infoCard} style={{ textDecoration: 'none', color: 'inherit', display: 'flex' }}>
                <div className={styles.infoCardIcon}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.909A2.25 2.25 0 012.25 8.993V6.75m19.5 0V8.993z" />
                  </svg>
                </div>
                <div className={styles.infoCardContent}>
                  <h3>البريد الإلكتروني</h3>
                  <p>نرد على كافة رسائلكم بأسرع وقت</p>
                  <p style={{ fontWeight: 'bold', marginTop: '4px', color: 'var(--primary-600)' }}>info@mita-academy.com</p>
                </div>
              </a>

              <a href="https://maps.app.goo.gl/PWSyKp1Da9bENcf3A?g_st=aw" target="_blank" rel="noopener noreferrer" className={styles.infoCard} style={{ textDecoration: 'none', color: 'inherit', display: 'flex' }}>
                <div className={styles.infoCardIcon}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div className={styles.infoCardContent}>
                  <h3>المقر الرئيسي</h3>
                  <p>تفضل بزيارتنا في مقرنا</p>
                  <p style={{ fontSize: '14px', color: 'var(--neutral-500)', marginTop: '2px' }}>مبنى Botaş İş Merkezi الطابق 4 مكتب رقم 19</p>
                  <p style={{ fontSize: '13px', fontWeight: 'bold', marginTop: '4px', color: 'var(--primary-600)' }}>اسطنبول، تركيا</p>

                </div>
              </a>
            </div>

            {/* Contact Form Column */}
            <div className={styles.formColumn}>
              <div className={styles.formHeader}>
                <h2 className={styles.formTitle}>أرسل رسالة</h2>
                <p className={styles.formSubtitle}>قم بتعبئة النموذج أدناه وسنقوم بالتواصل معك في أقرب فرصة ممكنة.</p>
              </div>

              <form>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.formLabel}>الاسم الكامل</label>
                  <input type="text" id="name" className={styles.formInput} placeholder="أدخل اسمك الكريم" required />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>البريد الإلكتروني</label>
                  <input type="email" id="email" className={styles.formInput} placeholder="name@domain.com" required style={{ direction: 'rtl' }} />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject" className={styles.formLabel}>موضوع الرسالة</label>
                  <input type="text" id="subject" className={styles.formInput} placeholder="استفسار، اقتراح، أو طلب تعاون" required />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.formLabel}>نص الرسالة</label>
                  <textarea id="message" className={styles.formTextarea} placeholder="اكتب رسالتك هنا بكل التفاصيل التي تود مشاركتها معنا..." required></textarea>
                </div>

                <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
                  إرسال الرسالة
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '18px', height: '18px', marginRight: '16px', transform: 'rotate(180deg)', position: 'absolute' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
