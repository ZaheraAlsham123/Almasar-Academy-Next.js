'use client';

import { useState, Suspense, FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from './contact.module.css';

function ContactForm() {
  const searchParams = useSearchParams();
  const initialTitle = searchParams.get('title') || '';

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [attendanceMode, setAttendanceMode] = useState<'online' | 'in-person'>('in-person');
  const [tourismTour, setTourismTour] = useState<'with' | 'without'>('without');
  const [participantCount, setParticipantCount] = useState('1');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Here we would normally send the data to an API
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className={styles.pageWrapper}>
        <div className={`container ${styles.mainContainer}`}>
          <div className={styles.formWrapper}>
            <div className={styles.successState}>
              <div className={styles.successIconWrapper}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.successIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h2 className={styles.successTitle}>تم استلام طلبك بنجاح!</h2>
              <p className={styles.successText}>
                شكراً لثقتكم بأكاديمية المسار  الدولية للتدريب. لقد قمنا باستلام طلب تخصيص التدريب الخاص بكم، وسيقوم أحد مستشارينا الأكاديميين بالتواصل معكم في أقرب وقت ممكن لمناقشة التفاصيل وتقديم العرض الأنسب.
              </p>
              <Link href="/customized-training" className={`btn-primary ${styles.backBtn}`}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '20px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                العودة للتدريبات المخصصة
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <div className={`container ${styles.heroContainer}`}>
          <span className={styles.badge}>تواصل معنا لتخصيص التدريب</span>
          <h1 className={styles.title}>صمم تجربة تدريبية متكاملة لفريقك</h1>
          <p className={styles.subtitle}>
            نسعد بتلقي طلباتكم لتخصيص برامج تدريبية تتناسب تماماً مع أهدافكم الاستراتيجية. املأ النموذج أدناه وسنتواصل معك بأسرع وقت.
          </p>
        </div>
      </section>

      {/* Main Form Container */}
      <div className={`container ${styles.mainContainer}`}>
        <div className={styles.formWrapper}>
          <div className={styles.formHeader}>
            <h2>
              <span className={styles.formHeaderIcon}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </span>
              نموذج طلب تدريب مخصص
            </h2>
          </div>

          <form onSubmit={handleSubmit}>
            {/* 1. معلومات العميل */}
            <h3 className={styles.sectionTitle}>معلومات التواصل</h3>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>الاسم الكامل <span style={{ color: 'red' }}>*</span></label>
                <input type="text" required className={styles.input} placeholder="الاسم الكامل" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>المسمى الوظيفي</label>
                <input type="text" className={styles.input} placeholder="مثال: مدير الموارد البشرية" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>اسم الشركة / الجهة <span style={{ color: 'red' }}>*</span></label>
                <input type="text" required className={styles.input} placeholder="اسم الشركة" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>رقم الهاتف <span style={{ color: 'red' }}>*</span></label>
                <input type="tel" required className={styles.input} placeholder="+966 5X XXX XXXX" />
              </div>
              <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.label}>البريد الإلكتروني <span style={{ color: 'red' }}>*</span></label>
                <input type="email" required className={styles.input} placeholder="example@company.com" />
              </div>
            </div>

            {/* 2. تفاصيل التدريب */}
            <h3 className={styles.sectionTitle}>تفاصيل التدريب المطلوب</h3>
            <div className={styles.formGrid}>
              <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.label}>موضوع التدريب المطلوب <span style={{ color: 'red' }}>*</span></label>
                <input
                  type="text"
                  required
                  className={styles.input}
                  defaultValue={initialTitle}
                  placeholder="مثال: التطوير القيادي المتقدم"
                />
              </div>

              <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.label}>طريقة الحضور <span style={{ color: 'red' }}>*</span></label>
                <div className={styles.radioGroup}>
                  <label className={`${styles.radioOption} ${attendanceMode === 'in-person' ? styles.active : ''}`}>
                    <input
                      type="radio"
                      name="attendance"
                      className={styles.radioInput}
                      checked={attendanceMode === 'in-person'}
                      onChange={() => setAttendanceMode('in-person')}
                    />
                    حضوري (في القاعات)
                  </label>
                  <label className={`${styles.radioOption} ${attendanceMode === 'online' ? styles.active : ''}`}>
                    <input
                      type="radio"
                      name="attendance"
                      className={styles.radioInput}
                      checked={attendanceMode === 'online'}
                      onChange={() => setAttendanceMode('online')}
                    />
                    أونلاين (بث مباشر)
                  </label>
                </div>
              </div>

              {attendanceMode === 'in-person' && (
                <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                  <label className={styles.label}>الخدمات السياحية (للبرامج الحضورية)</label>
                  <div className={styles.radioGroup}>
                    <label className={`${styles.radioOption} ${tourismTour === 'with' ? styles.active : ''}`}>
                      <input
                        type="radio"
                        name="tourism"
                        className={styles.radioInput}
                        checked={tourismTour === 'with'}
                        onChange={() => setTourismTour('with')}
                      />
                      مع جولة سياحية بالمدينة
                    </label>
                    <label className={`${styles.radioOption} ${tourismTour === 'without' ? styles.active : ''}`}>
                      <input
                        type="radio"
                        name="tourism"
                        className={styles.radioInput}
                        checked={tourismTour === 'without'}
                        onChange={() => setTourismTour('without')}
                      />
                      بدون جولة سياحية (تدريب فقط)
                    </label>
                  </div>
                </div>
              )}

              <div className={styles.formGroup}>
                <label className={styles.label}>البلد / المدينة المفضلة</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder={attendanceMode === 'online' ? 'غير مطلوب (أونلاين)' : 'مثال: دبي، اسطنبول، لندن...'}
                  disabled={attendanceMode === 'online'}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>التاريخ المقترح للتدريب</label>
                <input type="date" className={styles.input} />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>عدد المشاركين المتوقع</label>
                <select 
                  className={styles.select}
                  value={participantCount}
                  onChange={(e) => setParticipantCount(e.target.value)}
                >
                  <option value="1">1 مشارك</option>
                  <option value="2">2 مشاركين</option>
                  <option value="3">3 مشاركين</option>
                  <option value="4">4 مشاركين</option>
                  <option value="5">5 مشاركين</option>
                  <option value="6">6 مشاركين</option>
                  <option value="7">7 مشاركين</option>
                  <option value="8">8 مشاركين</option>
                  <option value="other">عدد آخر (أكثر من 8)</option>
                </select>
                
                {participantCount === 'other' && (
                  <input 
                    type="number" 
                    min="9" 
                    className={styles.input} 
                    style={{ marginTop: '12px' }} 
                    placeholder="أدخل عدد المشاركين" 
                    required
                  />
                )}
              </div>

              <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.label}>تفاصيل أو متطلبات إضافية</label>
                <textarea
                  className={styles.textarea}
                  placeholder="أضف أي متطلبات خاصة ترغب بضمها للبرنامج التدريبي..."
                ></textarea>
              </div>
            </div>

            <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
              إرسال طلب التخصيص
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.submitBtnIcon}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function CustomizedTrainingContact() {
  return (
    <Suspense fallback={<div style={{ padding: '100px', textAlign: 'center' }}>جاري التحميل...</div>}>
      <ContactForm />
    </Suspense>
  );
}
