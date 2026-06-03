import Link from 'next/link';
import styles from './Pagination.module.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath?: string; // e.g. "/blog" — if provided, uses basePath?page=N; otherwise uses ?page=N
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  const buildHref = (p: number) =>
    basePath ? `${basePath}?page=${p}` : `?page=${p}`;

  return (
    <div className={styles.pagination}>
      {/* Previous Arrow */}
      {currentPage > 1 && (
        <Link href={buildHref(currentPage - 1)} scroll={false} className={styles.pageArrow} aria-label="الصفحة السابقة">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      )}

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={buildHref(p)}
          scroll={false}
          className={`${styles.pageItem} ${currentPage === p ? styles.active : ''}`}
          aria-current={currentPage === p ? 'page' : undefined}
        >
          {p}
        </Link>
      ))}

      {/* Next Arrow */}
      {currentPage < totalPages && (
        <Link href={buildHref(currentPage + 1)} scroll={false} className={styles.pageArrow} aria-label="الصفحة التالية">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </Link>
      )}
    </div>
  );
}
