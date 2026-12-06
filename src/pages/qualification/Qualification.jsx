import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from './index.module.css';

const educationItems = [
    {
        title: "Diploma in Software Engineering",
        subtitle: "Semicolon Africa",
        date: "2023 – 2024",
    },
    {
        title: "Diploma in Business Education",
        subtitle: "Semicolon Africa / Henley Business School, University of Reading, UK",
        date: "2024",
    },
];

const experienceItems = [
    {
        title: "Frontend Developer",
        subtitle: "Parousia Groups",
        date: "2025 – 2026",
    },
    {
        title: "Software Engineer (Intern)",
        subtitle: "Semicolon Africa, Lagos",
        date: "Sep 2024",
    },
];

const TimelineEntry = ({ title, subtitle, date, delay, side }) => {
    const xDir = side === 'left' ? -24 : 24;
    return (
        <motion.div
            className={styles.qualification__data}
            initial={{ opacity: 0, x: xDir }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay }}
        >
            <div className={styles.qualification__card}>
                <h3 className={styles.qualification__title}>{title}</h3>
                <span className={styles.qualification__subtitle}>{subtitle}</span>
                <span className={styles.qualification__calendar}>
                    <i className="uil uil-calendar-alt" />
                    {date}
                </span>
            </div>
        </motion.div>
    );
};

const Qualification = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className={`${styles.section} section`} id="qualifications" ref={ref}>
            <motion.h2
                className="section__title"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
            >
                Qualifications
            </motion.h2>
            <motion.span
                className="section__subtitle"
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                My Personal Journey
            </motion.span>

            <div className={styles.qualification__container}>
                <div className={styles.qualification__columns}>
                    {/* Education */}
                    <div className={styles.qualification__content}>
                        <motion.h3
                            className={styles.column__title}
                            initial={{ opacity: 0 }}
                            animate={inView ? { opacity: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <i className="uil uil-graduation-cap" /> Education
                        </motion.h3>
                        <div className={styles.qualification__box}>
                            {educationItems.map((item, i) => (
                                <TimelineEntry
                                    key={i}
                                    {...item}
                                    side="left"
                                    delay={0.3 + i * 0.15}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Experience */}
                    <div className={styles.qualification__content}>
                        <motion.h3
                            className={styles.column__title}
                            initial={{ opacity: 0 }}
                            animate={inView ? { opacity: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.25 }}
                        >
                            <i className="uil uil-briefcase-alt" /> Experience
                        </motion.h3>
                        <div className={styles.qualification__box}>
                            {experienceItems.map((item, i) => (
                                <TimelineEntry
                                    key={i}
                                    {...item}
                                    side="right"
                                    delay={0.35 + i * 0.15}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Qualification;
