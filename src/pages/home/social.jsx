import React from "react";
import { motion } from "framer-motion";
import styles from "./index.module.css";

const links = [
    { href: "https://www.linkedin.com/in/yisateresejoseph/", icon: "fab fa-linkedin", label: "LinkedIn" },
    { href: "https://github.com/Yisaterese", icon: "fab fa-github", label: "GitHub" },
];

const Social = () => {
    return (
        <motion.div
            className={styles.home__social}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4, staggerChildren: 0.1 }}
        >
            {links.map(({ href, icon, label }, i) => (
                <motion.a
                    key={label}
                    href={href}
                    className={styles.home__socialIcon}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.12 }}
                    whileHover={{ y: -4 }}
                >
                    <i className={icon} />
                </motion.a>
            ))}
        </motion.div>
    );
};

export default Social;
