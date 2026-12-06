import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./index.module.css";

const TITLES = [
    "Frontend Developer",
    "I Build Things for the Web",
    "I Engineer Backend Systems",
    "I Craft Seamless Experiences",
];

const TypeWriter = () => {
    const [index, setIndex] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = TITLES[index % TITLES.length];
        let timeout;

        if (!deleting && displayed.length < current.length) {
            timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
        } else if (!deleting && displayed.length === current.length) {
            timeout = setTimeout(() => setDeleting(true), 1800);
        } else if (deleting && displayed.length > 0) {
            timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45);
        } else if (deleting && displayed.length === 0) {
            setDeleting(false);
            setIndex((prev) => (prev + 1) % TITLES.length);
        }

        return () => clearTimeout(timeout);
    }, [displayed, deleting, index]);

    return (
        <span>
            {displayed}
            <span style={{
                display: 'inline-block',
                width: '2px',
                height: '1em',
                background: 'var(--text-primary)',
                marginLeft: '2px',
                verticalAlign: 'middle',
                animation: 'blink 1s step-end infinite',
            }} />
            <style>{`@keyframes blink { 50% { opacity: 0 } }`}</style>
        </span>
    );
};

const Data = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
        >
            <motion.h1
                className={styles.home__title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                Yisa Joseph Terese
            </motion.h1>

            <motion.h3
                className={styles.home__subtitle}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <TypeWriter />
            </motion.h3>

            <motion.p
                className={styles.home__description}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65 }}
            >
                Frontend Developer with hands-on experience building responsive web applications
                using React.js, Next.js and JavaScript, integrating RESTful APIs and delivering
                business-focused interfaces. Also experienced in backend development with Java
                and Spring Boot — bridging both sides of the stack to ship complete, scalable solutions.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
            >
                <a href="#contact" className="button button__flex">
                    <span>Say Hello</span>
                    <svg
                        className="button__icon"
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        style={{ position: 'relative', zIndex: 1 }}
                    >
                        <path
                            d="M14.2199 21.9352C13.0399 21.9352 11.3699 21.1052 10.0499 17.1352L9.32988
                            14.9752L7.16988 14.2552C3.20988 12.9352 2.37988 11.2652 2.37988 10.0852C2.37988
                            8.91525 3.20988 7.23525 7.16988 5.90525L15.6599 3.07525C17.7799 2.36525 19.5499
                            2.57525 20.6399 3.65525C21.7299 4.73525 21.9399 6.51525 21.2299 8.63525L18.3999
                            17.1252C17.0699 21.1052 15.3999 21.9352 14.2199 21.9352Z"
                            fill="white"
                        />
                        <path
                            d="M10.11 14.7052C9.92005 14.7052 9.73005 14.6352 9.58005 14.4852C9.29005
                            14.1952 9.29005 13.7152 9.58005 13.4252L13.16 9.83518C13.45 9.54518 13.93
                            9.54518 14.22 9.83518C14.51 10.1252 14.51 10.6052 14.22 10.8952L10.64
                            14.4852C10.5 14.6352 10.3 14.7052 10.11 14.7052Z"
                            fill="white"
                        />
                    </svg>
                </a>
            </motion.div>

            {/* Scroll indicator */}
            <div className={styles.home__scroll}>
                <span className={styles.wheel}>
                    <i className={`uil uil-mouse-alt ${styles.home__scrollArrow}`} />
                </span>
                <span className={styles.home__scrollName}>Scroll down</span>
            </div>
        </motion.div>
    );
};

export default Data;
