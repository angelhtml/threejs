"use client";

import Image from "next/image";
import {
  Moonlight,
  Header,
  Features,
  Technology,
  Description,
  Seo,
  Myprojects,
  Footer,
  HeroSection,
} from "@/components/layout/layout";
import { AnimationOnScroll } from "react-animation-on-scroll";
import { Fluid } from "@whatisjery/react-fluid-distortion";
import { EffectComposer } from "@react-three/postprocessing";
import { Canvas } from "@react-three/fiber";
import {
  Backdrop,
  Float,
  Ring,
  Scroll,
  ScrollControls,
  Sparkles,
  Html
} from "@react-three/drei";
import "next-google-translate-widget/styles";
import GoogleTranslate from "next-google-translate-widget";

export default function Home(){
   const languages = [
    { label: "English", value: "en", flag: "us" },
    { label: "فارسی", value: "fa", flag: "ir" } // ✅ Persian added
    // Add any other languages you want here
  ];

   // Called when a language is selected, before the page reloads
  const handleLanguageChange = (lang) => {
    if (typeof window !== 'undefined') {
      // Store the selected language in localStorage
      localStorage.setItem('selectedLang', lang);
    }
  };

  return(
    <>
    <GoogleTranslate pageLanguage="en" languages={languages} onLanguageChange={handleLanguageChange}/>
      <Header />
      <HeroSection />
      <AnimationOnScroll animateIn="animate__fadeIn" offset="500" duration={2}>
        <Features />
      </AnimationOnScroll>
      <Technology />
    </>
  )}



//export function Home1() {
//  return (
//    <>
//      <Header />
//      {/* Canvas as background layer */}
//      <Canvas
//        style={{
//          position: "fixed",
//          top: 0,
//          left: 0,
//          width: "100vw",
//          height: "100vh",
//        }}
//      >
//        <EffectComposer>
//          <Fluid />
//        </EffectComposer>
//
//        <Sparkles size={2} color={"#fff"} scale={[10, 10, 10]} />
//
//        <ambientLight intensity={5} />
//
//        <ScrollControls pages={4} damping={0.1}>
//          <Scroll>
//            
//            <HeroSection />
//            
//          </Scroll>
//
//          <Scroll
//            html
//            style={{ width: "100%", marginTop: "100vh" }}
//            key="unique-scroll-key"
//          >
//            <Features />
//          </Scroll>
//        </ScrollControls>
//      </Canvas>
//
//      {/* HTML content above canvas */}
//      {/*<div style={{ position: 'relative', zIndex: 0, background: 'transparent' }}>
//        <Header />
//        <Moonlight />
//        <AnimationOnScroll animateIn="animate__fadeIn" offset="200" duration={2}>
//          <Features />
//        </AnimationOnScroll>
//        <Technology />
//        <Description />
//        <Seo />
//        <Myprojects />
//        <AnimationOnScroll animateIn="animate__backInUp" offset="500" duration={1}>
//          <Footer />
//        </AnimationOnScroll>
//      </div>*/}
//    </>
//  );
//}

