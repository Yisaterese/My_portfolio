import React, { useState, useEffect } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './index.module.css';
import Hamburger from 'hamburger-react';

const NAV_SECTIONS = ['home', 'about', 'skills', 'projects', 'qualifications', 'contact'];

const Navbar = () => {
    const [activeNav, setActiveNav] = useState('/#home');
    const [toggle, setToggle] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNavClick = (path) => {
        setActiveNav(path);
        setToggle(false);
    };

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <nav className={styles.nav}>
                {/* Logo / back-to-top */}
                <div className={styles.nav__top}>
                    <AnimatePresence>
                        {activeNav !== '/#home' && (
                            <motion.div
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -12 }}
                                transition={{ duration: 0.25 }}
                            >
                                <Link
                                    to="/#home"
                                    className={styles.nav__logo}
                                    onClick={() => handleNavClick('/#home')}
                                >
                                    ↑ Top
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Nav links */}
                <div className={`${styles.nav__menu} ${toggle ? styles.show_menu : ''}`}>
                    <ul className={styles.nav__list}>
                        {NAV_SECTIONS.map((section) => (
                            <li className={styles.nav__item} key={section}>
                                <Link
                                    smooth
                                    to={`/#${section}`}
                                    className={`${styles.nav__link} ${activeNav === `/#${section}` ? styles.active_link : ''}`}
                                    onClick={() => handleNavClick(`/#${section}`)}
                                >
                                    {section.charAt(0).toUpperCase() + section.slice(1)}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <i
                        className={`uil uil-times ${styles.nav__close}`}
                        onClick={() => setToggle(false)}
                    />
                </div>

                {/* Hamburger */}
                <div className={styles.nav__toggle}>
                    <button
                        aria-expanded={toggle}
                        aria-label="Toggle navigation"
                        className={styles.hamburger__button}
                        onClick={() => setToggle(!toggle)}
                    >
                        <Hamburger
                            toggled={toggle}
                            toggle={setToggle}
                            size={20}
                            color="var(--container-color)"
                        />
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
