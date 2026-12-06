import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./index.module.css";
import CV from "../../assets/terese_CV.pdf";
import Info from "./info";

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, delay, ease: [0.25, 0.4, 0.25, 1] },
    }),
};

const About = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className={`${styles.section} section`} id="about" ref={ref}>
            <motion.h2
                className="section__title"
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={0}
            >
                About Me
            </motion.h2>
            <motion.span
                className="section__subtitle"
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={0.1}
            >
                My Introduction
            </motion.span>

            <div className={styles.about__container}>
                <div className={styles.about__data}>
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        custom={0.2}
                    >
                        <Info />
                    </motion.div>

                    <motion.p
                        className={styles.about__description}
                        variants={fadeUp}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        custom={0.35}
                    >
                        Frontend Developer with hands-on experience building, integrating and maintaining
                        responsive web applications using React.js, Next.js, JavaScript and modern frontend
                        technologies. Experienced in developing reusable components, implementing state
                        management solutions, integrating RESTful APIs, and building functional interfaces
                        for business applications. Possesses additional backend engineering experience with
                        Java and Spring Boot, providing a broader understanding of application architecture,
                        API communication and software development workflows. Comfortable collaborating
                        with cross-functional teams to deliver maintainable and user-focused software solutions.
                    </motion.p>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        custom={0.45}
                    >
                        <a
                            href={CV}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`button button__flex ${styles.cvButton}`}
                        >
                            <span>View CV</span>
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
                                    d="M15.25 22.7502H9.25C3.82 22.7502 1.5 20.4302 1.5 15.0002V9.00024C1.5
                                    3.57024 3.82 1.25024 9.25 1.25024H14.25C14.66 1.25024 15 1.59024 15
                                    2.00024C15 2.41024 14.66 2.75024 14.25 2.75024H9.25C4.64 2.75024 3
                                    4.39024 3 9.00024V15.0002C3 19.6102 4.64 21.2502 9.25 21.2502H15.25C19.86
                                    21.2502 21.5 19.6102 21.5 15.0002V10.0002C21.5 9.59024 21.84 9.25024
                                    22.25 9.25024C22.66 9.25024 23 9.59024 23 10.0002V15.0002C23 20.4302
                                    20.68 22.7502 15.25 22.7502Z"
                                    fill="white"
                                />
                                <path
                                    d="M22.25 10.7502H18.25C14.83 10.7502 13.5 9.42023 13.5 6.00023V2.00023C13.5
                                    1.70023 13.68 1.42023 13.96 1.31023C14.24 1.19023 14.56 1.26023 14.78
                                    1.47023L22.78 9.47023C22.99 9.68023 23.06 10.0102 22.94 10.2902C22.82
                                    10.5702 22.55 10.7502 22.25 10.7502ZM15 3.81023V6.00023C15 8.58023 15.67
                                    9.25023 18.25 9.25023H20.44L15 3.81023Z"
                                    fill="white"
                                />
                            </svg>
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
