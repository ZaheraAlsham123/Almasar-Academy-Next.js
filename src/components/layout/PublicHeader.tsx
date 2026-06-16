'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import styles from './PublicHeader.module.css';

export default function PublicHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>

        <div className={styles.logo}>
          <Link href="/">
            <Image
              src="/logo.png"
              alt="أكاديمية المسار الدولية"
              width={130}
              height={65}
              className={styles.logoImage}
              priority
            />
          </Link>
        </div>

        {/* Hamburger Menu Button for Mobile/Tablet */}
        <button
          className={styles.menuButton}
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.menuIcon}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M12 17.25h8.25" />
          </svg>
        </button>

        {/* Desktop Navigation */}
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li><Link href="/" className={`${styles.navLink} ${pathname === '/' ? styles.active : ''}`}>الرئيسية</Link></li>


            <li className={styles.dropdown}>
              <span className={`${styles.navLink} ${styles.dropdownTrigger} ${(pathname === '/in-person-courses' || pathname === '/online-courses') ? styles.active : ''}`}>
                التدريبات
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.dropdownIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
              <div className={styles.dropdownMenu}>
                <Link href="/in-person-courses" className={`${styles.dropdownItem} ${pathname === '/in-person-courses' ? styles.activeDropdownItem : ''}`}>
                  <span className={styles.dropdownItemTitle}>التدريبات الوجاهية</span>
                </Link>
                <Link href="/online-courses" className={`${styles.dropdownItem} ${pathname === '/online-courses' ? styles.activeDropdownItem : ''}`}>
                  <span className={styles.dropdownItemTitle}> الدورات الأونلاين التفاعلية</span>
                </Link>
              </div>
            </li>


            <li className={styles.dropdown}>
              <span className={`${styles.navLink} ${styles.dropdownTrigger} ${(pathname === '/training-tourism' || pathname === '/customized-training') ? styles.active : ''}`}>
                للشركات
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.dropdownIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
              <div className={styles.dropdownMenu}>
                <Link href="/training-tourism" className={`${styles.dropdownItem} ${pathname === '/training-tourism' ? styles.activeDropdownItem : ''}`}>
                  <span className={styles.dropdownItemTitle}>التدريب و السياحة</span>
                </Link>
                <Link href="/customized-training" className={`${styles.dropdownItem} ${pathname === '/customized-training' ? styles.activeDropdownItem : ''}`}>
                  <span className={styles.dropdownItemTitle}> تدريبات مخصصة</span>
                </Link>
              </div>
            </li>


            <li><Link href="/about-us" className={`${styles.navLink} ${pathname === '/about-us' ? styles.active : ''}`}>من نحن</Link></li>
            <li><Link href="/contact-us" className={`${styles.navLink} ${pathname === '/contact-us' ? styles.active : ''}`}>تواصل معنا</Link></li>
            <li><Link href="/events" className={`${styles.navLink} ${pathname === '/events' ? styles.active : ''}`} onClick={closeMenu}>الفعاليات</Link></li>
            <li><Link href="/blog" className={`${styles.navLink} ${pathname === '/blog' ? styles.active : ''}`} onClick={closeMenu}>المدونة</Link></li>
          </ul>
        </nav>

        {/* Desktop Actions */}
        <div className={styles.actions}>
          <Link href="/login" className="btn-secondary">تسجيل الدخول</Link>
          <Link href="/login?register=true" className="btn-primary">إنشاء حساب</Link>

          <div className={styles.headerDivider}></div>

          <a href={`http://localhost:3001${pathname === '/' ? '' : pathname}`} aria-label="تغيير اللغة" className={styles.iconButton}>
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
            <span>EN</span>
          </a>
        </div>

        {/* Side Menu Overlay */}
        {isMenuOpen && (
          <div className={styles.overlay} onClick={closeMenu}></div>
        )}

        {/* Side Menu Drawer */}
        <div className={`${styles.sideMenu} ${isMenuOpen ? styles.sideMenuOpen : ''}`}>
          <div className={styles.sideMenuHeader}>
            <Image
              src="/logo.png"
              alt="أكاديمية المسار الدولية"
              width={100}
              height={50}
              className={styles.logoImage}
            />
            <button className={styles.closeButton} onClick={closeMenu} aria-label="Close Menu">
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={styles.closeIcon}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className={styles.sideNav}>
            <ul className={styles.sideNavList}>
              <li><Link href="/" className={`${styles.sideNavLink} ${pathname === '/' ? styles.active : ''}`} onClick={closeMenu}>الرئيسية</Link></li>
              <li>
                <div className={styles.sideNavGroupTitle}>التدريبات</div>
                <ul className={styles.sideNavSubList}>
                  <li><Link href="/in-person-courses" className={`${styles.sideNavLink} ${styles.subNavLink} ${pathname === '/in-person-courses' ? styles.active : ''}`} onClick={closeMenu}>التدريبات الوجاهية</Link></li>
                  <li><Link href="/online-courses" className={`${styles.sideNavLink} ${styles.subNavLink} ${pathname === '/online-courses' ? styles.active : ''}`} onClick={closeMenu}>الدورات الأونلاين</Link></li>
                </ul>
              </li>
              <li>
                <div className={styles.sideNavGroupTitle}>للشركات</div>
                <ul className={styles.sideNavSubList}>
                  <li><Link href="/training-tourism" className={`${styles.sideNavLink} ${styles.subNavLink} ${pathname === '/training-tourism' ? styles.active : ''}`} onClick={closeMenu}>التدريب و السياحة</Link></li>
                  <li><Link href="/customized-training" className={`${styles.sideNavLink} ${styles.subNavLink} ${pathname === '/customized-training' ? styles.active : ''}`} onClick={closeMenu}>تدريبات مخصصة</Link></li>
                </ul>
              </li>
              <li><Link href="/about-us" className={`${styles.sideNavLink} ${pathname === '/about-us' ? styles.active : ''}`} onClick={closeMenu}>من نحن</Link></li>
              <li><Link href="/contact-us" className={`${styles.sideNavLink} ${pathname === '/contact-us' ? styles.active : ''}`} onClick={closeMenu}>تواصل معنا</Link></li>
              <li><Link href="/events" className={`${styles.sideNavLink} ${pathname === '/events' ? styles.active : ''}`} onClick={closeMenu}>الفعاليات</Link></li>
              <li><Link href="/blog" className={`${styles.sideNavLink} ${pathname === '/blog' ? styles.active : ''}`} onClick={closeMenu}>المدونة</Link></li>
            </ul>
          </nav>

          <div className={styles.sideActions}>
            <Link href="/login" className="btn-secondary" onClick={closeMenu}>تسجيل الدخول</Link>
            <Link href="/login?register=true" className="btn-primary" onClick={closeMenu}>إنشاء حساب</Link>
          </div>
        </div>

      </div>
    </header>
  );
}
