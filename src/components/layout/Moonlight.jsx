"use client";

//import Image from 'next/image';
import moonStyle from "./moonlight.module.css";
import { Parallax, ParallaxProvider } from "react-scroll-parallax";
import Typewriter from "typewriter-effect";
import { useScroll, motion, useInView, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

function Moonlight() {
  const { scrollYProgress } = useScroll();
  const ref = useRef(null);

  const translate = useTransform(scrollYProgress, [0, 1], [0, 20]);

  useEffect(() => {
    console.log(translate);
  }, [translate]);

  return (
    <div ref={ref} style={{ overflow: "hidden" }}>
      <div className={moonStyle.bg}>
        <div className={moonStyle.meteors}>
          <div className={moonStyle.meteor}></div>
        </div>
        <ParallaxProvider>
          <Parallax speed={-40}>
            <img
              src="moon-png-44661.webp"
              alt="background"
              className={moonStyle.moon}
            />

            <center>
              <div className="typer">
                <Typewriter
                  loop={true}
                  style={{ color: "red" }}
                  onInit={(typewriter) => {
                    typewriter
                      .typeString(`Hi,Welcome to my website`)
                      .pauseFor(2500)
                      .deleteAll();
                    typewriter
                      .typeString("I`m a web developer")
                      .pauseFor(2500)
                      .deleteAll();
                    typewriter
                      .typeString(
                        "I can create your website with best quality at reasonable price",
                      )
                      .pauseFor(2500)
                      .deleteAll();
                    typewriter
                      .typeString("Do You wanna know more about me ?")
                      .pauseFor(2500)
                      .deleteAll();
                    typewriter
                      .typeString("so scroll it !")
                      .pauseFor(2500)
                      .deleteAll()
                      .start();
                  }}
                />
              </div>
            </center>

            <div className={moonStyle.star}></div>
            <div className={moonStyle.star1}></div>
            <div className={moonStyle.star2}></div>
            <div className={moonStyle.starA1}></div>
            <div className={moonStyle.starA2}></div>
            <div className={moonStyle.starA3}></div>
            <div className={moonStyle.starA4}></div>
            <div className={moonStyle.starA5}></div>
            <div className={moonStyle.starA6}></div>
            <div className={moonStyle.starA7}></div>
            <div className={moonStyle.starA8}></div>
            <div className={moonStyle.starA9}></div>
            <div className={moonStyle.starA10}></div>
            <div className={moonStyle.starA11}></div>
            <div className={moonStyle.starA12}></div>
            <div className={moonStyle.starA13}></div>
            <div className={moonStyle.starA14}></div>
            <div className={moonStyle.starA15}></div>
          </Parallax>
          <img
            style={{ transition: `trasnlateY(${translate})` }}
            src="bgTree.webp"
            alt="moon"
            className={moonStyle.tree}
          />
        </ParallaxProvider>
      </div>
    </div>
  );
}
export default Moonlight;
