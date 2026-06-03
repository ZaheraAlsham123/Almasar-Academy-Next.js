import Link from 'next/link';
import styles from './courses.module.css';
import inPersonStyles from '../in-person-courses/in-person-courses.module.css';
import onlineStyles from '../online-courses/online-courses.module.css';
import { getInPersonDescription, getOnlineDescription } from '../../../utils/courseDescriptions';

const allInPersonCourses = [
  { id: 'ip-1', title: 'حوكمة الموارد البشرية والذكاء الاصطناعي', trainer: 'د. فهد الحوسيني', instructorImg: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'مسقط', duration: '3 أيام', date: '22 أكتوبر', price: '$450', originalPrice: '$650', isOnline: false },
  { id: 'ip-2', title: 'الإدارة المالية الحديثة والتحول الرقمي', trainer: 'أ. يوسف السالم', instructorImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري ', location: 'اسطنبول', duration: '5 أيام', date: '5 نوفمبر', price: '$850', originalPrice: '$1200', isOnline: false },
  { id: 'ip-3', title: 'القيادة الاستراتيجية في الأزمات', trainer: 'م. طارق ', instructorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'الرياض', duration: '4 أيام', date: '12 نوفمبر', price: '$600', originalPrice: '$800', isOnline: false },
  { id: 'ip-4', title: 'إدارة المشاريع الاحترافية (PMP)', trainer: 'د. سامر المنصور', instructorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'دبي', duration: '5 أيام', date: '20 نوفمبر', price: '$900', originalPrice: '$1300', isOnline: false },
  { id: 'ip-5', title: 'تحليل البيانات الضخمة للمدراء', trainer: 'أ. خالد الجابر', instructorImg: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري ', location: 'كوالالمبور', duration: '7 أيام', date: '1 ديسمبر', price: '$1200', originalPrice: '$1600', isOnline: false },
  { id: 'ip-6', title: 'التسويق الرقمي وبناء العلامة التجارية', trainer: 'د. ناصر الدوسري', instructorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'الدوحة', duration: '3 أيام', date: '5 ديسمبر', price: '$500', originalPrice: '$700', isOnline: false },
  { id: 'ip-7', title: 'إدارة المخاطر المؤسسية', trainer: 'أ. ماجد العتيبي', instructorImg: 'https://images.unsplash.com/photo-1718209881014-83732ea8376d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'الكويت', duration: '4 أيام', date: '15 ديسمبر', price: '$750', originalPrice: '$950', isOnline: false },
  { id: 'ip-8', title: 'تطوير الكفاءات القيادية ', trainer: 'م. لؤي الشمري', instructorImg: 'https://images.unsplash.com/photo-1624797432677-6f803a98acb3?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'المنامة', duration: '3 أيام', date: '20 ديسمبر', price: '$550', originalPrice: '$800', isOnline: false },
  { id: 'ip-9', title: 'الأمن السيبراني في بيئة العمل', trainer: 'د. عمر القحطاني', instructorImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري ', location: 'لندن', duration: '10 أيام', date: '10 يناير', price: '$2500', originalPrice: '$3000', isOnline: false },
  { id: 'ip-10', title: 'استراتيجيات التفاوض المتقدمة', trainer: 'أ. رائد المطيري', instructorImg: 'https://images.unsplash.com/photo-1613181013804-1dcba09e6a9d?q=80&w=789&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'جدة', duration: '3 أيام', date: '15 يناير', price: '$600', originalPrice: '$850', isOnline: false },
  { id: 'ip-11', title: 'الابتكار في تصميم المنتجات', trainer: 'م. فهد السعيد', instructorImg: 'https://images.unsplash.com/flagged/photo-1573603867003-89f5fd7a7576?q=80&w=746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'الرياض', duration: '4 أيام', date: '22 يناير', price: '$700', originalPrice: '$1000', isOnline: false },
  { id: 'ip-12', title: 'العلاقات العامة وبروتوكول الشركات', trainer: 'د. هشام النعيمي', instructorImg: 'https://images.unsplash.com/photo-1581382575275-97901c2635b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري ', location: 'باريس', duration: '7 أيام', date: '5 فبراير', price: '$2200', originalPrice: '$2800', isOnline: false },
  { id: 'ip-13', title: 'الإدارة الرشيقة (Agile Management)', trainer: 'أ. سلطان الرويلي', instructorImg: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'الخبر', duration: '3 أيام', date: '12 فبراير', price: '$650', originalPrice: '$900', isOnline: false },
  { id: 'ip-14', title: 'تخطيط الموارد المؤسسية (ERP)', trainer: 'د. ماجد الهاجري', instructorImg: 'https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'صلالة', duration: '5 أيام', date: '20 فبراير', price: '$850', originalPrice: '$1100', isOnline: false },
  { id: 'ip-15', title: 'الذكاء العاطفي في بيئة العمل', trainer: 'م. سامي العازمي', instructorImg: 'https://images.unsplash.com/photo-1559718062-361155fad299?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGJ1c2luZXNzJTIwbWFufGVufDB8fDB8fHww', type: 'حضوري ', location: 'اسطنبول', duration: '6 أيام', date: '1 مارس', price: '$1400', originalPrice: '$1800', isOnline: false },
  { id: 'ip-16', title: 'الاستدامة والمسؤولية المجتمعية', trainer: 'أ. نايف الحربي', instructorImg: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'عمان', duration: '3 أيام', date: '10 مارس', price: '$550', originalPrice: '$750', isOnline: false },
  { id: 'ip-17', title: 'إدارة الجودة الشاملة (TQM)', trainer: 'د. حسن الكندري', instructorImg: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'الكويت', duration: '4 أيام', date: '18 مارس', price: '$750', originalPrice: '$950', isOnline: false },
  { id: 'ip-18', title: 'استراتيجيات المبيعات الحديثة', trainer: 'أ. عادل الشهراني', instructorImg: 'https://images.unsplash.com/photo-1675869940341-d495d49010b5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'الرياض', duration: '3 أيام', date: '25 مارس', price: '$600', originalPrice: '$800', isOnline: false }
];

const allOnlineCourses = [
  { id: 'on-1', title: 'تحليل البيانات المتقدم باستخدام Power BI', trainer: 'د. عبد المنعم عبد الوهاب', instructorImg: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '20 ساعة', date: '15 أكتوبر', price: '$199', originalPrice: '$299', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-2', title: 'القيادة الاستراتيجية في العصر الرقمي', trainer: 'أ. يوسف السالم', instructorImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '15 ساعة', date: '22 أكتوبر', price: '$150', originalPrice: '$250', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-3', title: 'الذكاء الاصطناعي للمدراء التنفيذيين', trainer: 'م. طارق العبدالله', instructorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '25 ساعة', date: '1 نوفمبر', price: '$220', originalPrice: '$350', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-4', title: 'إدارة المشاريع الرشيقة (Agile)', trainer: 'د. سامر المنصور', instructorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '30 ساعة', date: '5 نوفمبر', price: '$299', originalPrice: '$450', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-5', title: 'التسويق الرقمي المتقدم', trainer: 'أ. خالد الجابر', instructorImg: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '18 ساعة', date: '10 نوفمبر', price: '$180', originalPrice: '$280', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-6', title: 'الأمن السيبراني السحابي', trainer: 'د. ناصر الدوسري', instructorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '40 ساعة', date: '15 نوفمبر', price: '$350', originalPrice: '$500', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-7', title: 'تصميم تجربة المستخدم (UX/UI)', trainer: 'أ. ماجد العتيبي', instructorImg: 'https://images.unsplash.com/photo-1718209881014-83732ea8376d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '20 ساعة', date: '22 نوفمبر', price: '$210', originalPrice: '$320', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-8', title: 'تحليل النظم المالية الحديثة', trainer: 'م. لؤي الشمري', instructorImg: 'https://images.unsplash.com/photo-1624797432677-6f803a98acb3?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '25 ساعة', date: '1 ديسمبر', price: '$240', originalPrice: '$360', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-9', title: 'بناء استراتيجيات التجارة الإلكترونية', trainer: 'د. عمر القحطاني', instructorImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '15 ساعة', date: '5 ديسمبر', price: '$160', originalPrice: '$250', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-10', title: 'التحول الرقمي في الموارد البشرية', trainer: 'أ. رائد المطيري', instructorImg: 'https://images.unsplash.com/photo-1613181013804-1dcba09e6a9d?q=80&w=789&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '12 ساعة', date: '12 ديسمبر', price: '$140', originalPrice: '$200', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-11', title: 'علم البيانات وتعلم الآلة', trainer: 'م. فهد السعيد', instructorImg: 'https://images.unsplash.com/flagged/photo-1573603867003-89f5fd7a7576?q=80&w=746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '45 ساعة', date: '18 ديسمبر', price: '$399', originalPrice: '$550', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-12', title: 'التفكير التصميمي للابتكار', trainer: 'د. هشام النعيمي', instructorImg: 'https://images.unsplash.com/photo-1581382575275-97901c2635b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '10 ساعة', date: '25 ديسمبر', price: '$120', originalPrice: '$180', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-13', title: 'إدارة العمليات وسلاسل الإمداد', trainer: 'أ. سلطان الرويلي', instructorImg: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '22 ساعة', date: '5 يناير', price: '$220', originalPrice: '$330', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-14', title: 'الحوسبة السحابية (AWS & Azure)', trainer: 'د. ماجد الهاجري', instructorImg: 'https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '35 ساعة', date: '12 يناير', price: '$280', originalPrice: '$420', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-15', title: 'تطوير تطبيقات الويب الحديثة', trainer: 'م. سامي العازمي', instructorImg: 'https://images.unsplash.com/photo-1559718062-361155fad299?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGJ1c2luZXNzJTIwbWFufGVufDB8fDB8fHww', duration: '50 ساعة', date: '20 يناير', price: '$450', originalPrice: '$650', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-16', title: 'استراتيجيات التسعير المتقدمة', trainer: 'أ. نايف الحربي', instructorImg: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '14 ساعة', date: '1 فبراير', price: '$170', originalPrice: '$260', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-17', title: 'إدارة التغيير المؤسسي', trainer: 'د. حسن الكندري', instructorImg: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', duration: '16 ساعة', date: '10 فبراير', price: '$190', originalPrice: '$290', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true },
  { id: 'on-18', title: 'المالية لغير الماليين', trainer: 'أ. عادل الشهراني', instructorImg: 'https://images.unsplash.com/photo-1675869940341-d495d49010b5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', duration: '20 ساعة', date: '15 فبراير', price: '$200', originalPrice: '$300', type: 'أونلاين بث مباشر', location: 'أونلاين', isOnline: true }
];

// Combine and interleave them to make it look diverse
const combinedCourses: any[] = [];
for (let i = 0; i < 18; i++) {
  combinedCourses.push(allInPersonCourses[i]);
  combinedCourses.push(allOnlineCourses[i]);
}

export default async function Courses({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams;
  const pageStr = resolvedSearchParams?.page;
  const page = parseInt(typeof pageStr === 'string' ? pageStr : '1', 10);
  const currentCourses = combinedCourses.slice((page - 1) * 6, page * 6);

  return (
    <div className={styles.container}>
      {/* Professional Hero Section */}
      <section className={inPersonStyles.hero} style={{ backgroundColor: '#F8FAFC' }}>
        <div className={`container ${inPersonStyles.heroContainer}`}>
          <div className={inPersonStyles.heroContent}>
            <span className={styles.badge}>نخبة التدريب المهني والاحترافي</span>
            <h1 className={inPersonStyles.title}>
              خبرة متكاملة في <span className={inPersonStyles.highlight}>التدريب بجميع أنواعه</span>
            </h1>
            <p className={inPersonStyles.subtitle}>
              نقدم أرقى البرامج التدريبية الحضورية في مختلف الوجهات العالمية، بالإضافة إلى الدورات التفاعلية المباشرة (أونلاين) باستخدام أحدث تقنيات التعليم لضمان تجربة لا تُنسى وبناء مهارات عملية تواكب سرعة تطور سوق العمل.
            </p>
          </div>
          <div className={inPersonStyles.heroVisual}>
            <div className={inPersonStyles.heroImageWrapper}>
              <div className={inPersonStyles.decorativeShape1} style={{ backgroundColor: 'var(--secondary-200)' }}></div>
              <div className={inPersonStyles.heroImageContainer}>
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop"
                  alt="التدريب بجميع أنواعه"
                  className={inPersonStyles.heroImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="courses" className={`container ${styles.mainContent}`} style={{ marginTop: '60px' }}>
        <aside className={styles.sidebar}>
          <div className={styles.filterGroup}>
            <h3>الموقع</h3>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> اسطنبول، تركيا
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> دبي، الإمارات
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> لندن، بريطانيا
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> باريس، فرنسا
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> صلالة، عمان
            </label>
          </div>

          <div className={styles.filterGroup}>
            <h3>المجال</h3>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> الإدارة والقيادة
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> التكنولوجيا
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> التسويق
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> الموارد البشرية
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> الإدارة المالية
            </label>
          </div>

          <div className={styles.filterGroup}>
            <h3>تاريخ البدء</h3>
            <input
              type="date"
              className={styles.datePicker}
            />
          </div>

          <div className={styles.filterGroup}>
            <h3>أقصى سعر: $5000</h3>
            <div className={styles.priceSliderContainer}>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                defaultValue={5000}
                className={styles.priceSlider}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--neutral-500)' }}>
                <span>$500</span>
                <span>$5000</span>
              </div>
            </div>
          </div>

          <div className={styles.filterGroup}>
            <h3>مدة البرنامج</h3>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> أقل من 5 أيام
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> 5 - 7 أيام
            </label>
            <label className={styles.filterLabel}>
              <input type="checkbox" /> أكثر من 7 أيام
            </label>
          </div>

          <button className="btn-primary" style={{ width: '100%' }}>تطبيق الفلاتر</button>
        </aside>

        <div>
          <div className={styles.coursesGrid}>
            {currentCourses.map((course) => {
              // Conditional rendering based on isOnline
              if (course.isOnline) {
                return (
                  <div key={course.id} className={inPersonStyles.courseCard}>
                    <div className={onlineStyles.courseCoverOnline}>
                      <div className={onlineStyles.coverPattern}></div>
                      <div className={onlineStyles.coverCircle}></div>
                      <div className={onlineStyles.coverCircle2}></div>
                      <div className={onlineStyles.coverInstructorOnline}>
                        <img src={course.instructorImg} alt={course.trainer} />
                      </div>
                      <div className={onlineStyles.coverContentOnline}>
                        <img src="/logo.png" alt="MITA Logo" className={onlineStyles.coverLogo} />
                        <h4 className={onlineStyles.coverTitle}>{course.title}</h4>
                        <p className={onlineStyles.coverSubtitle}>مع {course.trainer}</p>
                        <div className={onlineStyles.coverBadge}>
                          أونلاين بث مباشر
                          <span className={onlineStyles.liveDot}></span>
                        </div>
                      </div>
                    </div>
                    <div className={inPersonStyles.courseContent}>
                      <span className={onlineStyles.courseTypeOnline} style={{ backgroundColor: '#059669', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', alignSelf: 'flex-start', marginBottom: '8px' }}>أونلاين بث مباشر</span>
                      <h3 className={inPersonStyles.courseTitle}>{course.title}</h3>
                      <p className={inPersonStyles.courseDescription} style={{ fontSize: '14px', color: 'var(--neutral-550)', fontWeight: 500, marginBottom: 'var(--spacing-lg)', marginTop: 'var(--spacing-md)' }}>
                        {getOnlineDescription(course.title)}
                      </p>
                      <p className={inPersonStyles.courseTrainer}>تقديم: {course.trainer}</p>
                      <div className={inPersonStyles.courseMeta}>
                        <span style={{ display: 'flex', alignItems: 'center' }}>
                          <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={inPersonStyles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {course.duration}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center' }}>
                          <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={inPersonStyles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                          {course.date}
                        </span>
                      </div>
                      <div className={inPersonStyles.courseFooter}>
                        <Link href={`/courses/${course.id}`} className="btn-secondary" style={{ padding: '4px 16px', fontSize: '14px', color: '#059669', borderColor: '#059669' }}>التفاصيل</Link>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                          <div className={inPersonStyles.priceContainer}>
                            <span className={inPersonStyles.coursePrice}>{course.price}</span>
                            <span className={inPersonStyles.courseOriginalPrice}>{course.originalPrice}</span>
                          </div>
                          <span style={{ fontSize: '12px', color: 'var(--neutral-500)', marginTop: '4px' }}>شامل جميع التكاليف</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              } else {
                return (
                  <div key={course.id} className={inPersonStyles.courseCard}>
                    <div className={inPersonStyles.courseCoverInPerson}>
                      <div className={inPersonStyles.coverPattern}></div>
                      <div className={inPersonStyles.coverCircle}></div>
                      <div className={inPersonStyles.coverCircle2}></div>
                      <div className={inPersonStyles.coverInstructor}>
                        <img src={course.instructorImg} alt={course.trainer} />
                      </div>
                      <div className={inPersonStyles.coverContent}>
                        <img src="/logo.png" alt="MITA Logo" className={inPersonStyles.coverLogo} />
                        <h4 className={inPersonStyles.coverTitle}>{course.title}</h4>
                        <p className={inPersonStyles.coverSubtitle}>مع {course.trainer}</p>
                        <div className={inPersonStyles.coverBadge}>{course.type.replace(' ', ' - ')} - {course.location}</div>
                      </div>
                    </div>
                    <div className={inPersonStyles.courseContent}>
                      <span className={inPersonStyles.courseTypeInPerson}>{course.type.replace(' ', ' - ')} - {course.location}</span>
                      <h3 className={inPersonStyles.courseTitle}>{course.title}</h3>
                      <p className={inPersonStyles.courseDescription} style={{ fontSize: '14px', color: 'var(--neutral-550)', fontWeight: 500, marginBottom: 'var(--spacing-lg)', marginTop: 'var(--spacing-md)' }}>
                        {getInPersonDescription(course.title, course.location)}
                      </p>
                      <p className={inPersonStyles.courseTrainer}>تقديم: {course.trainer}</p>
                      <div className={inPersonStyles.courseMeta}>
                        <span style={{ display: 'flex', alignItems: 'center' }}>
                          <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={inPersonStyles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {course.duration}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center' }}>
                          <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={inPersonStyles.iconSmall}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                          {course.date}
                        </span>
                      </div>
                      <div className={inPersonStyles.courseFooter}>
                        <Link href={`/courses/${course.id}`} className="btn-secondary" style={{ padding: '4px 16px', fontSize: '14px' }}>التفاصيل</Link>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                          <div className={inPersonStyles.priceContainer}>
                            <span className={inPersonStyles.coursePrice}>{course.price}</span>
                            <span className={inPersonStyles.courseOriginalPrice}>{course.originalPrice}</span>
                          </div>
                          <span style={{ fontSize: '12px', color: 'var(--neutral-500)', marginTop: '4px' }}>شامل جميع التكاليف</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
            })}
          </div>

          <div className={onlineStyles.pagination} style={{ marginTop: '40px' }}>
            <Link href="?page=1" scroll={false} className={`${onlineStyles.pageItem} ${page === 1 ? onlineStyles.active : ''}`}>1</Link>
            <Link href="?page=2" scroll={false} className={`${onlineStyles.pageItem} ${page === 2 ? onlineStyles.active : ''}`}>2</Link>
            <Link href="?page=3" scroll={false} className={`${onlineStyles.pageItem} ${page === 3 ? onlineStyles.active : ''}`}>3</Link>
            <Link href="?page=4" scroll={false} className={`${onlineStyles.pageItem} ${page === 4 ? onlineStyles.active : ''}`}>4</Link>
            <Link href="?page=5" scroll={false} className={`${onlineStyles.pageItem} ${page === 5 ? onlineStyles.active : ''}`}>5</Link>
            <Link href="?page=6" scroll={false} className={`${onlineStyles.pageItem} ${page === 6 ? onlineStyles.active : ''}`}>6</Link>
            <Link href={`?page=${page < 6 ? page + 1 : 6}`} scroll={false} className={onlineStyles.pageArrow}>
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '20px', height: '20px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
