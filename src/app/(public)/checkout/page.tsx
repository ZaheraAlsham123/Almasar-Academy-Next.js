'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from './checkout.module.css';

interface Participant {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  jobTitle: string;
  company: string;
  address: string;
  city: string;
  country: string;
}

function CheckoutForm() {
  const searchParams = useSearchParams();
  const courseTitle = searchParams.get('title') || 'برنامج تدريبي مخصص';
  const priceStr = searchParams.get('price') || '299';
  // Extract number from price string
  const basePrice = parseInt(priceStr.replace(/[^0-9]/g, '')) || 299;

  const [participants, setParticipants] = useState<Participant[]>([
    { id: 1, firstName: '', lastName: '', email: '', phone: '', jobTitle: '', company: '', address: '', city: '', country: '' }
  ]);
  const [agreed, setAgreed] = useState(false);

  const addParticipant = () => {
    setParticipants([...participants, {
      id: participants.length + 1,
      firstName: '', lastName: '', email: '', phone: '', jobTitle: '', company: '', address: '', city: '', country: ''
    }]);
  };

  const removeParticipant = (idToRemove: number) => {
    if (participants.length > 1) {
      setParticipants(participants.filter(p => p.id !== idToRemove).map((p, idx) => ({ ...p, id: idx + 1 })));
    }
  };

  const updateParticipant = (index: number, field: keyof Participant, value: string) => {
    const newParticipants = [...participants];
    newParticipants[index] = { ...newParticipants[index], [field]: value };
    setParticipants(newParticipants);
  };

  const totalPrice = basePrice * participants.length;

  return (
    <div className={styles.container}>
      <div className={`container ${styles.checkoutWrapper}`}>

        <div style={{ marginTop: '8px', marginBottom: '48px', padding: '16px 20px', backgroundColor: 'var(--primary-50)', borderRight: '4px solid var(--primary-500)', borderRadius: '8px', display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'space-between', textAlign: 'right' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="var(--primary-600)" style={{ width: '24px', height: '24px', flexShrink: 0, marginTop: '2px' }}>
              <path strokeLinecap="round" />
            </svg>
            <p style={{ margin: 0, color: 'var(--secondary-900)', fontSize: '16px', lineHeight: '1.6' }}>
              تواصلوا معنا للحصول على عروض مخصصة  <strong>لشركتكم</strong>
            </p>
          </div>
          <Link
            href={`/customized-training/contact?title=${encodeURIComponent(courseTitle)}&startDate=${encodeURIComponent(searchParams.get('startDate') || '')}&endDate=${encodeURIComponent(searchParams.get('endDate') || '')}&city=${encodeURIComponent(searchParams.get('city') || '')}&attendance=${encodeURIComponent(searchParams.get('attendance') || '')}`}
            className="btn-primary"
            style={{ whiteSpace: 'nowrap', margin: '0 36px', padding: '8px 48px', fontSize: '16px', flexShrink: 0 }}
          >
            تواصل معنا
          </Link>
        </div>


        <div className={styles.header}>
          <h1>إتمام التسجيل</h1>
          <p>يرجى تعبئة بيانات المشاركين بدقة لإتمام عملية الحجز</p>
        </div>

        <div className={styles.grid}>
          {/* Registration Form */}
          <div className={styles.paymentSection}>
            {participants.map((p, index) => (
              <div key={p.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2>مشارك {p.id}</h2>
                  {participants.length > 1 && (
                    <button type="button" onClick={() => removeParticipant(p.id)} className={styles.removeBtn}>
                      إزالة
                    </button>
                  )}
                </div>

                <div className={styles.form}>
                  <div className={styles.row}>
                    <div className={styles.formGroup}>
                      <label>الاسم الأول <span style={{ color: 'red' }}>*</span></label>
                      <input type="text" required value={p.firstName} onChange={(e) => updateParticipant(index, 'firstName', e.target.value)} placeholder="الاسم الأول" />
                    </div>
                    <div className={styles.formGroup}>
                      <label>اسم العائلة <span style={{ color: 'red' }}>*</span></label>
                      <input type="text" required value={p.lastName} onChange={(e) => updateParticipant(index, 'lastName', e.target.value)} placeholder="اسم العائلة" />
                    </div>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.formGroup}>
                      <label>البريد الإلكتروني <span style={{ color: 'red' }}>*</span></label>
                      <input type="email" required value={p.email} onChange={(e) => updateParticipant(index, 'email', e.target.value)} placeholder="example@email.com" />
                    </div>
                    <div className={styles.formGroup}>
                      <label>رقم الهاتف <span style={{ color: 'red' }}>*</span></label>
                      <input type="tel" required value={p.phone} onChange={(e) => updateParticipant(index, 'phone', e.target.value)} placeholder="+966 5X XXX XXXX" />
                    </div>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.formGroup}>
                      <label>المسمى الوظيفي <span style={{ color: 'red' }}>*</span></label>
                      <input type="text" required value={p.jobTitle} onChange={(e) => updateParticipant(index, 'jobTitle', e.target.value)} placeholder="مثال: مدير مشروع" />
                    </div>
                    <div className={styles.formGroup}>
                      <label>اسم الشركة <span style={{ color: 'red' }}>*</span></label>
                      <input type="text" required value={p.company} onChange={(e) => updateParticipant(index, 'company', e.target.value)} placeholder="اسم جهة العمل" />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label>العنوان <span style={{ color: 'red' }}>*</span></label>
                    <input type="text" required value={p.address} onChange={(e) => updateParticipant(index, 'address', e.target.value)} placeholder="الشارع، المبنى، الحي..." />
                  </div>

                  <div className={styles.row}>
                    <div className={styles.formGroup}>
                      <label>المدينة <span style={{ color: 'red' }}>*</span></label>
                      <input type="text" required value={p.city} onChange={(e) => updateParticipant(index, 'city', e.target.value)} placeholder="المدينة" />
                    </div>
                    <div className={styles.formGroup}>
                      <label>البلد <span style={{ color: 'red' }}>*</span></label>
                      <input type="text" required value={p.country} onChange={(e) => updateParticipant(index, 'country', e.target.value)} placeholder="الدولة" />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <button type="button" onClick={addParticipant} className={styles.addParticipantBtn}>
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
              </svg>
              إضافة مشارك
            </button>

            <div style={{ marginTop: '24px', padding: '16px 20px', backgroundColor: 'var(--primary-50)', borderRight: '4px solid var(--primary-500)', borderRadius: '8px', display: 'flex', gap: '16px', alignItems: 'flex-start', textAlign: 'right' }}>
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="var(--primary-600)" style={{ width: '24px', height: '24px', flexShrink: 0, marginTop: '2px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
              </svg>
              <p style={{ margin: 0, color: 'var(--secondary-900)', fontSize: '15px', lineHeight: '1.6' }}>
                <strong>ملاحظة هامة:</strong> سيتم إرسال تفاصيل الحجز، تذاكر الدخول، وأي تحديثات متعلقة بالبرنامج التدريبي مباشرة وبشكل تلقائي إلى <strong>البريد الإلكتروني</strong> الخاص بكل مشارك. يرجى التأكد من صحة العناوين المدخلة.
              </p>
            </div>

          </div>

          {/* Order Summary */}
          <div className={styles.summarySection}>
            <div className={styles.card}>
              <h2>ملخص الطلب</h2>
              <div className={styles.orderItem}>
                <div>
                  <h3>{courseTitle}</h3>
                  <p>{participants.length} مشارك</p>
                </div>
                <div className={styles.price}>${basePrice}</div>
              </div>

              <div className={styles.divider}></div>

              <div className={styles.totals}>
                <div className={styles.totalRow}>
                  <span>المجموع الفرعي</span>
                  <span>${totalPrice}</span>
                </div>
                <div className={`${styles.totalRow} ${styles.finalTotal}`}>
                  <span>الإجمالي</span>
                  <span>${totalPrice}</span>
                </div>
              </div>

              <div className={styles.checkboxGroup}>
                <input type="checkbox" id="terms" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                <label htmlFor="terms">أوافق على الشروط و الأحكام</label>
              </div>

              <button className={`btn-primary ${styles.payBtn} ${!agreed ? styles.disabledBtn : ''}`} disabled={!agreed}>
                ادفع عبر الانترنت (${totalPrice})
              </button>

              <div className={styles.privacyNote}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <p>
                  خصوصيتك مهمة بالنسبة لنا. نحن ملتزمون بحماية معلوماتك الشخصية. ستُستخدم البيانات التي تقدمها فقط لإنشاء حسابك وتحسين تجربتك. لن نشارك معلوماتك مع أطراف ثالثة دون موافقتك. لمزيد من المعلومات، يرجى الرجوع إلى <Link href="/terms">سياسة الخصوصية الخاصة بنا</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Checkout() {
  return (
    <Suspense fallback={<div style={{ textAlign: 'center', padding: '100px' }}>جاري التحميل...</div>}>
      <CheckoutForm />
    </Suspense>
  );
}
