import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./index.module.css";
import Frontend from "./frontend";
import Backend from "./backend";
import Technologies from "./others";

const Skills = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className={`${styles.section} section`} id="skills" ref={ref}>
            <motion.h2
                className="section__title"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
            >
                Skills
            </motion.h2>
            <motion.span
                className="section__subtitle"
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                My Technical Level
            </motion.span>

            <motion.div
                className={styles.skills__container}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <Frontend />
                <Backend />
                <Technologies />
            </motion.div>
        </section>
    );
};

export default Skills;
