import React from "react";
import { motion } from "framer-motion";
import styles from "./index.module.css";
import { infoData } from "../../utils/utils";

const Info = () => {
    return (
        <div className={styles.about__info}>
            {infoData.map((item, index) => (
                <motion.div
                    key={index}
                    className={styles.about__box}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -4, scale: 1.03 }}
                >
                    <i className={`${item.icon} ${styles.about__icon}`} />
                    <h3 className={styles.about__title}>{item.title}</h3>
                    <span className={styles.about__subtitle}>{item.subtitle}</span>
                </motion.div>
            ))}
        </div>
    );
};

export default Info;
