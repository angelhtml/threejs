

import MyporjectsStyle from './Myprojects.module.css';
import axios from "axios"; 
import { useState, useEffect } from 'react';
import {FaAngleDoubleUp} from 'react-icons/fa'
import { AnimationOnScroll } from 'react-animation-on-scroll';
import "animate.css/animate.min.css";

export default function Myprojects(){
    const [datas, setDatas] = useState()
    const [Loading, setLoading] = useState(false)
    const [image, setImage] = useState(false)
    const [numindex, setindex] = useState();
    useEffect(() => {
    axios({
        method: 'GET',
        //url: './data.json'
        url: 'https://angelhtml.github.io/json/portfolio/portfolio.json'
      })
      .then(function (response) {
        const reviced = response.data
        setDatas(reviced)
        setLoading(true)
      })
      .catch(function (error) {
        console.log(error);
    })
  },[])


  function extra (index){
    setindex(index)
    setImage(!image)
    }
    return(
        <div>
            <img src="white-dots.png" alt="dots" className={MyporjectsStyle.dots}/>
            <img src="white-circle.png" alt="circuls" className={MyporjectsStyle.circuls}/>
            <center><h1 className={MyporjectsStyle.maintitle} id='projects'>My last Projects</h1></center>
            <AnimationOnScroll animateIn="animate__fadeIn" offset='200' duration={2}>
            <div className={MyporjectsStyle.projectsbox}>
            {Loading && datas.map((e, index)=><div key={e._id} className={MyporjectsStyle.probox}>
            <center>
            <img alt={e.alt} src={e.image} className={MyporjectsStyle.image} onClick={() => setImage(()=> extra(index))}/>
            <h1>{e.title}</h1>
            </center>
            <p className={MyporjectsStyle.technologies}><FaAngleDoubleUp className={MyporjectsStyle.ico}/>Technologies: {e.technologies}</p><br />
            <a className={MyporjectsStyle.link} href={e.link} target='_blank'>{e.txt}</a>

            {/*image && <div style={{position:"fixed" , height:"100%" , width:"100%" , background:"red", top:"0" , left:"0",zIndex:'1'}} onClick={() => setImage(()=> extra(index))}>
              <center>
              <Image alt='images' src={datas[numindex].image} className={MyporjectsStyle.imageoverlay} zIndex='2'/>
              </center>
            </div>*/}
            </div>)}
            </div>
            </AnimationOnScroll>
        </div>
    )
}