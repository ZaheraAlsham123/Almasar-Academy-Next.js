'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './live.module.css';

export default function LiveWorkspace() {
  const [activeTab, setActiveTab] = useState('materials');

  return (
    <div className={styles.workspace}>
      <header className={styles.workspaceHeader}>
         <div className={styles.headerTitle}>
            <Link href="/user-account" className={styles.backBtn}>&larr; العودة للوحة التحكم</Link>
            <h1>حوكمة الذكاء الاصطناعي والموارد البشرية - الجلسة 1</h1>
         </div>
         <div className={styles.headerMeta}>
            <span className={styles.liveIndicator}>LIVE</span>
            <span className={styles.viewerCount}>👁️ 45</span>
         </div>
      </header>

      <div className={styles.gridContainer}>
         {/* 70% Video Area */}
         <div className={styles.videoArea}>
            <div className={styles.videoPlayer}>
               <div className={styles.playerPlaceholder}>
                  {/* Mock Video Stream */}
                  <div className={styles.mockStream}>
                     <span className={styles.mockIcon}>🎥</span>
                     <p>بث مباشر قيد التشغيل...</p>
                  </div>
               </div>
               
               <div className={styles.playerControls}>
                  <button className={styles.controlBtn}>▶️</button>
                  <button className={styles.controlBtn}>🔊</button>
                  <div className={styles.spacer}></div>
                  <button className={styles.controlBtn}>⚙️</button>
                  <button className={styles.controlBtn}>🔲</button>
               </div>
            </div>
         </div>

         {/* 30% Interactive Sidebar */}
         <aside className={styles.interactiveSidebar}>
            <div className={styles.tabs}>
               <button 
                  className={`${styles.tabBtn} ${activeTab === 'materials' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('materials')}
               >
                  المواد
               </button>
               <button 
                  className={`${styles.tabBtn} ${activeTab === 'chat' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('chat')}
               >
                  النقاش
               </button>
               <button 
                  className={`${styles.tabBtn} ${activeTab === 'notes' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('notes')}
               >
                  ملاحظاتي
               </button>
            </div>

            <div className={styles.tabContent}>
               {activeTab === 'materials' && (
                  <div className={styles.materialsList}>
                     <div className={styles.materialItem}>
                        <div className={styles.materialIcon}>📄</div>
                        <div className={styles.materialInfo}>
                           <h4>عرض التقديمي - الجلسة 1</h4>
                           <p>PDF (2.4 MB)</p>
                        </div>
                        <button className={styles.downloadBtn}>⬇️</button>
                     </div>
                     <div className={styles.materialItem}>
                        <div className={styles.materialIcon}>📊</div>
                        <div className={styles.materialInfo}>
                           <h4>دراسة حالة: بنك الإسكان</h4>
                           <p>PDF (1.1 MB)</p>
                        </div>
                        <button className={styles.downloadBtn}>⬇️</button>
                     </div>
                  </div>
               )}

               {activeTab === 'chat' && (
                  <div className={styles.chatArea}>
                     <div className={styles.chatMessages}>
                        <div className={styles.message}>
                           <strong>د. فايزة:</strong> أهلاً بالجميع، سنبدأ بعد دقيقتين.
                        </div>
                        <div className={styles.message}>
                           <strong>أحمد:</strong> هل الصوت واضح؟
                        </div>
                        <div className={styles.message}>
                           <strong>منى:</strong> نعم واضح جداً.
                        </div>
                     </div>
                     <div className={styles.chatInputArea}>
                        <input type="text" placeholder="اكتب رسالتك هنا..." className={styles.chatInput} />
                        <button className={styles.sendBtn}>إرسال</button>
                     </div>
                  </div>
               )}

               {activeTab === 'notes' && (
                  <div className={styles.notesArea}>
                     <p className={styles.notesHint}>اكتب ملاحظاتك الخاصة هنا، سيتم حفظها تلقائياً في حسابك للعودة إليها لاحقاً.</p>
                     <textarea 
                        className={styles.notesInput} 
                        placeholder="أضف ملاحظاتك..."
                        defaultValue="يجب مراجعة شريحة رقم 5 بخصوص معايير الحوكمة."
                     ></textarea>
                  </div>
               )}
            </div>
         </aside>
      </div>
    </div>
  );
}
