import { useEffect } from 'react'
import  {gsap} from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from "react";

const Achievements = () => {

    useEffect(()=>{

      gsap.registerPlugin(ScrollTrigger)

      gsap.to("#stu", {
        innerText: 15254,
        duration: window.innerWidth  <= 768 ? 4 : 2,
        snap: { innerText: 1 }, 
        ease: "power1.out",
        scrollTrigger : {
            trigger : '#showcase',
            start: 'top 75%',
        }
      });

      gsap.to("#phd", {
        innerText: 1258,
        duration: window.innerWidth  <= 768 ? 4 : 2,
        snap: { innerText: 1 }, 
        ease: "power1.out",
        scrollTrigger : {
            trigger : '#showcase',
            start: 'top 75%',
        }
      });

      gsap.to("#management", {
        innerText:20898,
        duration: window.innerWidth  <= 768 ? 4 : 2,
        snap: { innerText: 1 }, 
        ease: "power1.out",
        scrollTrigger : {
            trigger : '#showcase',
            start: 'top 75%',
        }
      });

      gsap.to("#awards", {
        innerText: "97%",
        duration: window.innerWidth  <= 768 ? 4 : 2,
        snap: { innerText: 1 }, 
        ease: "power1.out",
        scrollTrigger : {
            trigger : '#showcase',
            start: 'top 75%',
        }
      });
    }, [])

  return (
    <div>
        <div className='showcase row mb-5 mx-0 overflow-hidden' id='showcase' style={{ background: '#00060cff' }}>
          <div className="col-6 col-lg-3 text-center">
            <img src="https://www.sonamedicalcollege.ac.in/wp-content/uploads/2020/06/icon-trust.png" alt="" className='img-fluid mt-5' />
            <div className='my-4 h1 text-white' id='stu'>ref1</div>
            <div className='mb-5 h6 text-white'>Total Books</div>
          </div>
          <div className="col-6 col-lg-3 text-center">
            <img src="https://www.sonamedicalcollege.ac.in/wp-content/uploads/2020/06/icon-experience.png" alt="" className='img-fluid mt-5' />
            <div className='my-4 h1 text-white' id='phd'>ref1</div>
            <div className='mb-5 h6 text-white'>Authors</div>
          </div>
          <div className="col-6 col-lg-3 text-center">
            <img src="https://www.sonamedicalcollege.ac.in/wp-content/uploads/2020/06/client.png" alt="" className='img-fluid mt-5' />
            <div className='my-4 h1 text-white' id='management'>ref1</div>
            <div className='mb-5 h6 text-white'>Books Sold</div>
          </div>
          <div className="col-6 col-lg-3 text-center">
            <img src="https://www.sonamedicalcollege.ac.in/wp-content/uploads/2020/06/icon-experts.png" alt="" className='img-fluid mt-5' />
            <div className='my-4 h1 text-white' id='awards'>ref1</div>
            <div className='mb-5 h6 text-white'>Happy Customer</div>
          </div>
        </div>
    </div>
  )
}

export default React.memo(Achievements)
