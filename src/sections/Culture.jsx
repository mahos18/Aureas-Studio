import React from 'react'
import Video from '../ui-components/Video'

const Culture = () => {
  return (
    <>
      <div className="div bg-[#373733] h-[100vh] w-[100%] text-white flex flex-col justify-center relative ">
        <div className="top h-[15vh] w-[100%] flex justify-between  ">
          <div className="top-elem font1 p-10 text-[#eefa7e] text-[1em]">Our Quality</div>
          <div className="top-elem font1 text-[3.5em] font-bold p-2">The Spirit of AUREAS Studio</div>
          <div className="top-elem font1 p-10 font1 text-[#6E6E6E]">/02</div>
          <div className="top-elem font1 text-[3.5em] p-2">WITH</div>
        </div>
        <div className="artist absolute font1 max-w-[5ch] text-[4.5em] top-40 right-30 z-[7] leading-9"><p className='text-[#eefa1e] font-border-white italic'>Matteo</p> <p className='text-[0,8em] mt-5 mx-7 font-bold italic '> Verani</p></div>
        <div className="bottom h-[80vh] w-[100%] flex justify-center items-center ">

          <div className="video-container h-full w-[70%]  rounded-3xl z-[6] relative">
            {/* <div className="video2     h-full w-[100%] absolute">
               <Video source="\videos\culture2.mp4"/>
            </div> */}
            <div className="video1 mt-3 p-1 ml-3  h-full w-[100%]  absolute">
              <Video source="\videos\culture.mp4"/>
            </div>
          </div>
          {/* <div className="video-container h-full w-3/4 bg-red-100 rounded-3xl ">
          </div> */}
        </div>
        
      </div>
    </>
  )
}

export default Culture