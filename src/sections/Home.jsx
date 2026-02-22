import React from 'react'
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useEffect, useState } from "react";


const Home = () => {
  const [dateTime, setDateTime] = useState("");
  const [temperature, setTemperature] = useState(null);
  gsap.registerPlugin(useGSAP);
  const container = useRef(); // register the hook to avoid React version discrepancies 
  const containermain = useRef();// register the hook to avoid React version discrepancies 
  useEffect(() => {
  // Update date & time every second
  const updateTime = () => {
    const now = new Date();
    const day = now.toLocaleString("en-US", { weekday: "short" }).toUpperCase();
    const date = now.getDate().toString().padStart(2, "0");
    const month = now.toLocaleString("en-US", { month: "short" }).toUpperCase();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setDateTime(`${day} ${date} ${month} | ${time}`);
  };

  updateTime(); // Initial call
  const interval = setInterval(updateTime, 1000);
  return () => clearInterval(interval);
}, []);
  useGSAP(() => {
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: containermain.current,
        start: "top top",   // when top of container hits top of viewport
        end: "+=2500",      // duration of pinning (adjust to match animation length)
        scrub: true,       // play only once, not scrubbing
        pin: true,          // keeps container pinned
      },
    });

    tl1.to(container.current, {
      opacity: 0,
      delay: 1,
      duration: 1,
    });

    tl1.from(".nav-left", {
      x: -100,
      duration: 0.4,
      opacity: 0,
    }, "1");

    tl1.from(".nav-right", {
      x: 100,
      duration: 0.4,
      opacity: 0,
    }, "1");

    tl1.from(".hero1-right", {
      duration: 0.5,
      y: 100,
      rotate: 10,
      ease: "back.out(1.7)",
      opacity: 0,
    }, "3");

    tl1.from(".hero1-left", {
      duration: 0.6,
      y: 100,
      rotate: -10,
      ease: "back.out(1.7)",
      opacity: 0,
    }, "2");

    tl1.from(".hero2-left", {
      x: -100,
      duration: 0.6,
      ease: "back.out(1.7)",
      opacity: 0,
    }, "3");

    tl1.from(".hero2-right", {
      x: 100,
      duration: 0.5,
      ease: "back.out(1.7)",
      opacity: 0,
    }, "2");
  }, []);
  
  return (
    <>
      <div   ref={containermain}  className="home bg-black h-screen w-full text-white relative z-[5] overflow-x-hidden">
        <div  ref={container} className="overlay h-screen w-full z-[10]"></div>
        <div className="home-main top-0 h-100vh w-full absolute z-[5]">
            <div className="navbar h-[5vh] flex p-3 justify-between font2 text-[1em]" >
            <div className="nav-left flex p-1 gap-5">
              <h3>MALE</h3>
              <h3>/</h3>
              <h3>FEMALE</h3>
              <h3>/</h3>
              <h3>BRANDS</h3>
            </div>
            <div className="nav-right flex p-1 gap-5">
              <h3>CART</h3>
              <h3>/</h3>
              <h3>WHISHLIST</h3>
            </div>
          </div>
          <div className="hero1 h-[50vh] flex justify-between ">
              <div className="hero1-left h-full flex  flex-col justify-end px-10">
                  <div className="title text-[7em]  font1-600 leading-22">   THE <br /> AUREA </div>     
                  <div className="subtitle font1 text-[1em] leading-5 text-[#eefa7e] mt-5">We are a fashion studio <br /> based in Mumbai, India.</div>        
              </div>
              <div className="hero1-right h-full flex  flex-col justify-center items-end  px-10">
                  <div className="est-yr text-[10em] font1 leading-40">1990</div>
                  <div className="timestamp font1 text-[#eefa7e]">{dateTime}</div>
              </div>

            </div>
            <div className="hero2 h-[45vh] flex justify-between  ">
              <div className="hero2-left h-full flex  flex-col justify-end py-3 px-9">
                  <div className="title text-[1em]  font1-600 leading-22">   THE LATEST PROJECT 2024</div>     
                  <div className="subtitle font2 text-[1em] leading-5 ">Wearing Aureas studio's is about more than just clothing.It's a statement <br />and remainder of not forgetting who you are and what makes you special. </div>        
              </div>

              <div className="hero2-right h-75 w-[30%] flex  flex-col justify-end items-end  px-5 text-black overflow-y-hidden">
                  <div className="box1 h-[75%] w-[100%] bg-white rounded-3xl p-3 flex flex-col justify-evenly">                
                    <div className="date bg-black text-white w-[20%] text-center rounded-xl p-2 text-[0.9em]"> DEC 15</div>
                    <div className="box-text text-[0.9em] text-justify font1">Aurea was born with the purpose of representeng every person who is willing to be more real.more Alive Honest with himself.More proud.more ambitious.</div>
                    <div className="cta-button bg-black text-white text-center p-1 rounded-xl max-w-[50%] mx-[25%] flex items-center justify-evenly h-[20%]  ">
                      Explore Now
                      <div className="down-arrow w-[18%] text-center h-[100%] rounded-3xl bg-[#eefa7e]">
                        <svg xmlns="http://www.w3.org/2000/svg" className=' h-[100%]' viewBox="0 0 24 24" fill="rgba(0, 0, 0, 1)"><path d="M12 19.1642L18.2071 12.9571L16.7929 11.5429L12 16.3358L7.20712 11.5429L5.79291 12.9571L12 19.1642ZM12 13.5143L18.2071 7.30722L16.7929 5.89301L12 10.6859L7.20712 5.89301L5.79291 7.30722L12 13.5143Z"></path></svg>
                      </div>
                    </div>
                  </div>
              </div>
            </div>
        </div>

      </div>
      
    </>
  )
}

export default Home
