"use client"

import techStyle from './tech.module.css'
import { Parallax ,ParallaxProvider} from 'react-scroll-parallax';
import { AnimationOnScroll } from 'react-animation-on-scroll';
import "animate.css/animate.min.css";
import { useRouter } from 'next/navigation'
import { FaNodeJs, FaReact } from 'react-icons/fa';
import {motion} from "motion/react";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';

export default function Technology(){
  const router = useRouter()

    return(
        <div>
          <ParallaxProvider>
            <Parallax speed={-5} >
            <AnimationOnScroll animateIn="animate__fadeIn" duration={2}>
        <div className={techStyle.tech}>
            <p id='aboutme' className={techStyle.techtitle}>Which <u style={{color:"#f0f",textShadow:"0 0 0 black"}}>technologies</u> do I use?</p>
            <div className={techStyle.tech_stack}>
              <div className={techStyle.marquee}>
                <div>
                  <img className='next' src="./next.svg" alt="next js"/>
                </div>
                <div>
                  <img className='next' style={{height:"50px",width:'50px'}} src="./mongodb-logo.png" alt="mongo db"/>
                </div>
                <div>
                  <img style={{width:"6rem"}} src="./logo_large_monochrome_dark.png" alt="godot"/>
                </div>
                
                <FaReact className={techStyle.icon}/>
                <FaNodeJs className={techStyle.icon}/>
              </div>
            </div>

            <div className={techStyle.experience_container}>
              <p className={techStyle.techdescribtions}><span style={{color:'#f0f'}}>+3</span> years experiences with <u style={{color:'#f0f'}}>Next js</u> and <u style={{color:'#f0f'}}>React js</u> for frontend</p>
              <p className={techStyle.techdescribtions}><span style={{color:'#f0f'}}>+3</span> years experiences with <u style={{color:'#f0f'}}>Node js</u> for backend</p>
              <p className={techStyle.techdescribtions}><span style={{color:'#f0f'}}>+2</span> years experiences with <u style={{color:'#f0f'}}>Godot Engine</u></p>
            </div>

            <center>
              <button style={{margin:"50px 0px"}} className="primery_btn" onClick={() => router.push('mailto:khfarhad6@gmail.com')}>Contact Me</button>
            </center>
        </div>

        </AnimationOnScroll>
        </Parallax>
        </ParallaxProvider>

        {/* image slider */}
        <div className={techStyle.image_container}>
          <div className={techStyle.slider_box}>
            <Carousel showThumbs={false} autoPlay={true} showStatus={false} showIndicators={false} infiniteLoop={true} interval={3000} stopOnHover={false} showArrows={false}>
              <div>
                <img alt='node' src='./wp6606918.jpg' />
              </div>
              <div>
                <img alt='node' src='./nextjs-cover.webp' />
              </div>
              <div>
                <img alt='node' src='./react.webp' />
              </div>
            </Carousel>
          </div>

          <div className={techStyle.text_box}>
            <Carousel showThumbs={false} autoPlay={true} showStatus={false} showIndicators={false} infiniteLoop={true} interval={10000} stopOnHover={false} showArrows={false}>
              <div>
                <p className={techStyle.text_title}>What`s Node Js?</p>
                <p className={techStyle.description}>Node.js is an open-source, cross-platform, back-end JavaScript runtime environment that runs on the V8 engine and executes JavaScript code outside a web browser. Node.js lets developers use JavaScript to write command line tools and for server-side scripting—running scripts server-side to produce dynamic web page content before the page is sent to the user's web browser</p>
              </div>
              <div>
                <p className={techStyle.text_title}>Why Next Js?</p>
                <p className={techStyle.description}>Improved development process cost and time benefit to our clients, Improved performance for faster applications, Improved SEO for more indexable, SEO friendly applications</p>
              </div>
              <div>
                <p className={techStyle.text_title}>What`s React Js?</p>
                <p className={techStyle.description}>React. js is an open-source JavaScript library that is used for building user interfaces specifically for single-page applications. It's used for handling the view layer for web and mobile apps. React also allows us to create reusable UI components</p>
              </div>
            </Carousel>
          </div>

        </div>
        
        
        </div>
    )
}