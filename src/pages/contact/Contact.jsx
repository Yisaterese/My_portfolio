import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from "./index.module.css";

const contactItems = [
    {
        icon: "bx bx-mail-send",
        title: "Email",
        data: "teresejosephyisa@gmail.com",
        href: "mailto:teresejosephyisa@gmail.com",
        label: "Write me",
    },
    {
        icon: "bx bxl-whatsapp",
        title: "WhatsApp",
        data: "+234 901 463 0414",
        href: "https://wa.me/2349014630414",
        label: "Message me",
    },
];

const Contact = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className={`${styles.section} section`} id="contact" ref={ref}>
            <motion.h2
                className="section__title"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
            >
                Get in Touch
            </motion.h2>
            <motion.span
                className="section__subtitle"
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                Contact Me
            </motion.span>

            <div className={styles.contact__container}>
                <div className={styles.contact__info}>
                    {contactItems.map((item, i) => (
                        <motion.div
                            key={i}
                            className={styles.contact__card}
                            initial={{ opacity: 0, y: 32 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.55, delay: 0.2 + i * 0.15 }}
                            whileHover={{ y: -6 }}
                        >
                            <i className={`${item.icon} ${styles.contact__card_icon}`} />
                            <h3 className={styles.contact__card_title}>{item.title}</h3>
                            <span className={styles.contact__card_data}>{item.data}</span>
                            <a
                                href={item.href}
                                className={styles.contact__button}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {item.label}
                                <i className={`bx bx-right-arrow-alt ${styles.contact__button_icon}`} />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;
