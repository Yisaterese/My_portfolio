import React from "react";
import { motion } from "framer-motion";
import styles from "./index.module.css";
import { frontendSkillsData } from "../../utils/utils";

const Frontend = () => {
    return (
        <div className={styles.skills__content}>
            <h3 className={styles.skills__title}>Frontend Engineer</h3>
            <div className={styles.skills__tags}>
                {frontendSkillsData.map((skill, i) => (
                    <motion.span
                        key={i}
                        className={styles.skills__tag}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        whileHover={{ y: -2, scale: 1.05 }}
                    >
                        <i className="bx bx-badge-check" />
                        {skill.name}
                    </motion.span>
                ))}
            </div>
        </div>
    );
};

export default Frontend;
