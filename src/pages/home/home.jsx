import React from "react";
import { motion } from "framer-motion";
import styles from "./index.module.css";
import Social from "./social";
import Data from "./data";
import About from "../about/about";
import Skills from "../skills/skills";
import Projects from "../projects/Projects";
import Qualification from "../qualification/Qualification";
import Contact from "../contact/Contact";

const Home = () => {
    return (
        <div className={styles.home__container} id="home">
            <div className={`${styles.home__content} grid`}>
                <Social />
                <motion.div
                    className={styles.home__img}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.4, 0.25, 1] }}
                />
                <Data />
            </div>

            <About />
            <Skills />
            <Projects />
            <Qualification />
            <Contact />
        </div>
    );
};

export default Home;
