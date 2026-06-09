import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--background)',
      padding: 'var(--spacing-2xl)',
      textAlign: 'center'
    }}>
      <div style={{
        maxWidth: '600px',
        width: '100%'
      }}>
        <div style={{
          position: 'relative',
          display: 'inline-block',
          marginBottom: 'var(--spacing-lg)'
        }}>
          <h1 style={{
            fontSize: 'clamp(100px, 15vw, 160px)',
            fontWeight: '900',
            color: 'var(--primary-50)',
            lineHeight: '1',
            margin: '0',
            fontFamily: 'sans-serif',
            textShadow: '8px 8px 0px rgba(0, 156, 117, 0.1)',
          }}>
            404
          </h1>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            color: 'var(--primary-500)',
            pointerEvents: 'none'
          }}>
            <svg width="60" height="60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ margin: '0 auto', backgroundColor: 'var(--surface)', borderRadius: '50%', padding: '10px', boxShadow: 'var(--shadow-sm)' }}>
              <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
          </div>
        </div>

        <h2 style={{
          fontSize: 'var(--text-h2)',
          color: 'var(--secondary-900)',
          marginBottom: 'var(--spacing-sm)'
        }}>
          عذراً، الصفحة غير موجودة!
        </h2>

        <p style={{
          color: 'var(--neutral-500)',
          fontSize: 'var(--text-body1)',
          lineHeight: '1.6',
          marginBottom: 'var(--spacing-2xl)'
        }}>
          يبدو أنك ضللت الطريق. الصفحة التي تبحث عنها ربما تم حذفها، أو تم تغيير رابطها، أو أنها غير متاحة مؤقتاً في أكاديمية المسار الدولية.
        </p>

        <div style={{
          display: 'flex',
          gap: 'var(--spacing-md)',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link href="/" className="btn-primary" style={{ display: 'inline-block', padding: '12px 24px' }}>
            العودة للرئيسية
          </Link>

        </div>
      </div>
    </div>
  );
}
