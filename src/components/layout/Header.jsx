"use client"

import { useScroll, motion, useInView, useTransform } from "motion/react";
import headerStyle from './header.module.css';
import { useEffect, useRef } from 'react';

function Header(){

    const { scrollYProgress } = useScroll();

    const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const bg = useTransform(scrollYProgress, [0, 1], ["#00000000", "#000000"]);

    useEffect(() =>{console.log(bg)},[scrollYProgress])
    
    return(
        <div className={headerStyle.header}>
            <motion.div className={headerStyle.links} style={{opacity:opacity,background:bg}}>
                <a href='#aboutme'>About me</a>
                <a href='#projects'>Projects</a>
            </motion.div>
        </div>
    )
}
export default Header;