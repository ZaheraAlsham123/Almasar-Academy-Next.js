'use client';
import { useState, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import styles from './login.module.css';

function AuthForm() {
  const searchParams = useSearchParams();
  const [isLogin, setIsLogin] = useState(searchParams?.get('register') !== 'true');

  return (
    <div className={styles.authContainer}>
      <div className={styles.card}>
        <Link href="/" className={styles.backButton} aria-label="العودة للرئيسية">
          <span className={styles.backText}>رجوع</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </Link>
        <div className={styles.header}>
           <Link href="/" className={styles.logoLink}>
             <Image src="/logo.png" alt="أكاديمية المسار" width={160} height={80} className={styles.logoImage} priority />
           </Link>
           <h2>{isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}</h2>
           <p>{isLogin ? 'مرحباً بعودتك! يرجى إدخال بياناتك للمتابعة.' : 'ابدأ رحلتك التعليمية معنا اليوم.'}</p>
        </div>

        <form className={styles.form}>
           {!isLogin && (
             <div className={styles.formGroup}>
                <label>الاسم الكامل</label>
                <input type="text" placeholder="أدخل اسمك الكريم" required />
             </div>
           )}
           <div className={styles.formGroup}>
              <label>البريد الإلكتروني</label>
              <input type="email" placeholder="example@domain.com" required />
           </div>
           <div className={styles.formGroup}>
              <label>كلمة المرور</label>
              <input type="password" placeholder="••••••••" required />
           </div>
           
           {isLogin && (
             <div className={styles.forgotPassword}>
               <Link href="#">نسيت كلمة المرور؟</Link>
             </div>
           )}

           <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
             {isLogin ? 'دخول' : 'إنشاء حساب'}
           </button>
        </form>

        <div className={styles.toggleText}>
           {isLogin ? (
             <p>ليس لديك حساب؟ <button type="button" onClick={() => setIsLogin(false)} className={styles.toggleBtn}>سجل الآن</button></p>
           ) : (
             <p>لديك حساب بالفعل؟ <button type="button" onClick={() => setIsLogin(true)} className={styles.toggleBtn}>تسجيل الدخول</button></p>
           )}
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>جاري التحميل...</div>}>
      <AuthForm />
    </Suspense>
  );
}
