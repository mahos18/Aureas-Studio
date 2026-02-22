import React from 'react'


const About = () => {
  return (
    <>
      <div className="div bg-black h-screen w-full text-white relative">
        <div className="bg-text font2 h-[100%] w-[100%] absolute flex items-center justify-center text-[5.6em] text-[#181818] font-bold z-[5]">AUREA STUDIO AUREA STUDIO</div>
        <div className="main-container absolute h-[100%] w-[100%] z-[6] flex items-center justify-center p-auto">
          <div className="main-left h-[95%] w-[34%] flex flex-col justify-between ">
            <div className="left-up h-[35%] w-[full]  flex flex-col justify-around mx-10">
              <p className='font1 text-[#eefa7e]'>About</p>
              <p className='font2 text-[#6E6E6E]'>Its a Statement and remainder of not forgotting <br /> who you are and what mkaes you specail</p>
            </div>
            <div className="left-bottom h-[40%] w-[full] flex flex-col justify-evenly mx-10">
              <p className='font1 text-[#eefa7e]'>LASTEST PROJECT 2024</p>
              <p className='font2 text-[#6E6E6E] text-[0.8em] '>We strongly believe that each one of us is different and
                  paradoxically that is precisely what we have in common as
                  a community,is what unites us as a community
                  where freedom is exalted and labels are rejected,
                  transparent and proud version of ourselves.</p>
              <p className='font1 underline'>MORE ABOUT US </p>
            
            </div>
          </div>

          <div className="main-right h-[95%] w-[60%] ">
            <div className="right-up h-[35%] w-[full] flex justify-evenly pt-15">
              <div className="page-no text-[0.8em] text-[#6E6E6E] ">
                /01
              </div>
              <p className='font1 text-[3em] leading-12 font-bold'>Wearing Aureas <br /> studios is about more <br /> than just clothing</p>
            </div>
            <div className="right-bottom h-[65%] w-[full] flex  ">
              <div className="img1div h-[100%] w-[50%]  flex flex-col items-center justify-center p-2 gap-1">
                <div className="cloth-n-date flex justify-between w-[100%] font1 text-[#6E6E6E] text-[0.7 em] ">
                  <p>BLAZZER</p>
                  <p>feb 25</p>
                </div>
                <div className="cloth-name font1">
                  ABOUT : TANIA's X AUREA's
                </div>
                <div className="img1-div h-[85%] w-[70%]  px-auto">
                </div>
              </div>
              <div className="img2div h-[100%] w-[50%]  flex flex-col justify-end p-2 gap-1">
                <div className="img2-div h-[65%] w-[100%]  px-auto">

                </div>
                <div className="cloth-n-date flex justify-between w-[100%] font1 text-[#6E6E6E] text-[0.7 em] ">
                  <p>BLAZZER</p>
                  <p>feb 25</p>
                </div>
                <div className="cloth-name font1">
                  ABOUT : BLAZE X AUREA's
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default About

// / LASTEST PROJECT 2024



// MORE ABOUT US 7