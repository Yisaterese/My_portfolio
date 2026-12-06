import React from 'react';
import { motion } from 'framer-motion';
import styles from './index.module.css';

const links = [
    { href: "https://www.linkedin.com/in/yisateresejoseph/", icon: "fab fa-linkedin", label: "LinkedIn" },
    { href: "https://github.com/Yisaterese", icon: "fab fa-github", label: "GitHub" },
];

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footer__container}>
                <div className={styles.footer__social}>
                    {links.map(({ href, icon, label }) => (
                        <motion.a
                            key={label}
                            href={href}
                            className={styles.footer__social_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            whileHover={{ y: -3 }}
                            transition={{ duration: 0.2 }}
                        >
                            <i className={icon} />
                        </motion.a>
                    ))}
                </div>
                <span className={styles.footer__copy}>
                    © {new Date().getFullYear()} Yisa Joseph. All rights reserved.
                </span>
            </div>
        </footer>
    );
};

export default Footer;
