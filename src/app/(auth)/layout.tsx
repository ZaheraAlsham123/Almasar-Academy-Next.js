import styles from './authLayout.module.css';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.authContainer}>
      <div className={styles.authFormWrapper}>
        {children}
      </div>
    </div>
  );
}

