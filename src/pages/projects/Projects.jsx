import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import styles from './index.module.css';

/* Modal */
const ServiceModal = ({ toggleTab, toggleState, index, title, description, projects }) => {
    const isOpen = toggleState === index;

    return (
        <div
            className={`${styles.services__modal} ${isOpen ? styles.active_modal : ''}`}
            onClick={(e) => { if (e.target === e.currentTarget) toggleTab(0); }}
        >
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.services__modal_content}
                        initial={{ opacity: 0, scale: 0.9, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 16 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
                    >
                        <i
                            onClick={() => toggleTab(0)}
                            className={`uil uil-times ${styles.services__modal_close}`}
                        />
                        <h3 className={styles.services__modal_title}>{title}</h3>
                        <p className={styles.services__modal_description}>{description}</p>

                        <ul className={styles.services__modal_projects}>
                            {projects.map((project, i) => (
                                <motion.li
                                    key={i}
                                    className={styles.services__modal_project}
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: 0.1 + i * 0.07 }}
                                >
                                    <i className={`uil uil-folder ${styles.services__modal_icon}`} />
                                    <div className={styles.services__modal_info}>
                                        <strong>{project.projectName}</strong>
                                        {project.stack && (
                                            <span className={styles.services__modal_stack_pills}>
                                                {project.stack.split(' · ').map((tech, t) => (
                                                    <span key={t} className={styles.services__modal_stack_pill}>
                                                        {tech}
                                                    </span>
                                                ))}
                                            </span>
                                        )}
                                        {project.description && (
                                            <span className={styles.services__modal_desc}>{project.description}</span>
                                        )}
                                        <span className={styles.services__modal_links}>
                                            {project.githubLink && (
                                                <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                                                    GitHub
                                                </a>
                                            )}
                                            {project.deployedLink && (
                                                <a href={project.deployedLink} target="_blank" rel="noopener noreferrer">
                                                    Live Demo
                                                </a>
                                            )}
                                        </span>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

/* ─── Card ───────────────────────────────────────────────────────── */
const ServiceContent = ({ icon, title, toggleTab, index, delay }) => {
    return (
        <motion.div
            className={styles.services__content}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay }}
        >
            <i className={`uil ${icon} ${styles.services__icon}`} />
            <h3 className={styles.services__title}>{title}</h3>
            <span className={styles.services__button} onClick={() => toggleTab(index)}>
                View More
                <i className={`uil uil-arrow-right ${styles.services__button_icon}`} />
            </span>
        </motion.div>
    );
};

/* ─── Section ────────────────────────────────────────────────────── */
const Projects = () => {
    const [toggleState, setToggleState] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    const toggleTab = (index) => setToggleState(index);

    const serviceData = [
        {
            title: "Frontend Projects",
            description: "Responsive web applications built with React.js, Next.js, Vite and JavaScript — featuring API integration, state management with Zustand, authentication workflows and production deployments.",
            icon: "uil-browser",
            projects: [
                {
                    projectName: "Original Invoice — Tax-Compliant Invoicing Platform",
                    description: "Digital invoicing platform for freelancers, SMEs and enterprises. Built invoice creation, editing, listing, searching, filtering and previewing workflows.",
                    stack: "React.js · Next.js · JavaScript · Spring Boot",
                },
                {
                    projectName: "RoamWyse — Experience & Tourism Marketplace",
                    description: "Event discovery and citizenship-services platform. Implemented state management with Zustand, pagination and authentication workflows.",
                    stack: "React · Vite · JavaScript · Zustand",
                    deployedLink: "https://roamwyse-magazine.netlify.app/",
                },
                {
                    projectName: "Atlas — RoamWyse Social Community Platform",
                    description: "Travel-focused social platform for travellers and expatriates. Built social feeds, content creation, people discovery and profile management.",
                    stack: "React · Vite · JavaScript",
                    deployedLink: "https://atlas-roamwyse.netlify.app/",
                },
            ],
        },
        {
            title: "Backend Projects",
            description: "Scalable backend systems with Java Spring Boot — REST APIs, TDD principles, CI/CD via GitHub Actions, and data structure / algorithm implementations in Java and Python.",
            icon: "uil-database",
            projects: [
                { projectName: "Event Booking System (Spring Boot)", githubLink: "https://github.com/Yisaterese/EventBookingApp" },
                { projectName: "Election Management System (Spring Boot)", githubLink: "https://github.com/Yisaterese/Election_managent_system" },
                { projectName: "To-Do-List App (Spring Boot)", githubLink: "https://github.com/Yisaterese/To-Do-App" },
                { projectName: "Data Structures & Algorithms (Java)", githubLink: "https://github.com/Yisaterese/FireDrillOne" },
                { projectName: "Data Structures & Algorithms (Python)", githubLink: "https://github.com/Yisaterese/python_exercises" },
            ],
        },
    ];

    return (
        <section className={`${styles.section} section`} id="projects" ref={ref}>
            <motion.h2
                className="section__title"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
            >
                Projects
            </motion.h2>
            <motion.span
                className="section__subtitle"
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                What I Have Built
            </motion.span>

            <div className={styles.services__container}>
                {serviceData.map((service, index) => (
                    <React.Fragment key={index}>
                        <ServiceContent
                            icon={service.icon}
                            title={service.title}
                            toggleTab={toggleTab}
                            index={index + 1}
                            delay={0.15 + index * 0.12}
                        />
                        <ServiceModal
                            toggleTab={toggleTab}
                            toggleState={toggleState}
                            index={index + 1}
                            title={service.title}
                            description={service.description}
                            projects={service.projects}
                        />
                    </React.Fragment>
                ))}
            </div>
        </section>
    );
};

export default Projects;
