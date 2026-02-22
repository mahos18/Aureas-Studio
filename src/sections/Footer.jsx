import React from 'react'
import Img1 from '../assets/images/Footer_imgs/2366.jpg'
import Img2 from '../assets/images/Footer_imgs/5481.jpg'
import Img3 from '../assets/images/Footer_imgs/5484.jpg'
import Img4 from '../assets/images/Footer_imgs/7940.jpg'
import Img5 from '../assets/images/Footer_imgs/2148417925.jpg'
import Img6 from '../assets/images/Footer_imgs/2148490421.jpg'
import Img7 from '../assets/images/Footer_imgs/2149442815.jpg'

const Footer = () => {
  return (
    <>
      <div className="div bg-black h-[110vh] w-full text-white">
        <div className="image-grid h-[40vh] w-full  flex justify-evenly items-center gap-2">
          <div className="img-div h-[90%] w-[17%]">
            <img
            src={Img1}
            alt="product"
            className="h-full w-full object-cover  "
          />
          </div>
          <div className="img-div h-[90%] w-[17%]">
            <img
            src={Img2}
            alt="product"
            className="h-full w-full object-cover  "
          />
          </div>
          <div className="img-div h-[90%] w-[17%]">
            <img
            src={Img3}
            alt="product"
            className="h-full w-full object-cover  "
          />
          </div>
          <div className="img-div h-[90%] w-[17%]">
            <img
            src={Img4}
            alt="product"
            className="h-full w-full object-cover  "
          />
          </div>
          <div className="img-div h-[90%] w-[17%]">
            <img
            src={Img5}
            alt="product"
            className="h-full w-full object-cover  "
          />
          </div>
          <div className="img-div h-[90%] w-[17%]">
            <img
            src={Img6}
            alt="product"
            className="h-full w-full object-cover  "
          />
          </div>
          <div className="img-div h-[90%] w-[17%]">
            <img
            src={Img7}
            alt="product"
            className="h-full w-full object-cover  "
          />
          </div>

          
        </div>
        <div className="contact-grid h-[15vh] w-full flex items-center justify-between p-3">
          <div className="left text-left">
            <p className='font1 text-[#eefa7e] text-[0.9em]'>ALL rights reserved</p>
            <p className='font1  text-[0.8em] '>TERMS & CONDITIONS</p>
          </div>
          <div className="middle text-center">
            <p className='font1  text-[0.9em] '>ADDRESS</p>
            <p className='font1  text-[0.8em] '>41/A PARKAR RD, BANDRA, MUMBAI-400050</p>
            
          </div>
          <div className="right text-right">
            <p className='font1 text-[#eefa7e] text-[0.9em] '>X / INSTAGRAM / LINKEDIN</p>
            <p className='font1  text-[0.8em] '>PRIVACY AND POLICY</p>
            
          </div>
        </div>
        <div className="brandname h-[45vh] w-full  flex flex-col">
          <div className="time-date h-[5%] w-[50%] flex  justify-between ">
            <p className='font1  text-[0.8em] '>MON 2 DEC \ 09.12 </p>
            <p className='font1  text-[0.8em] '>@2025 AUREAS</p>
          </div>
          <div className="brand-name h-[90%] w-full text-[22em] font2 font-semibold flex items-center   leading-0 px-7 m-0">
            <p className='bg-black'>AUREAS</p>
          </div>
          <div className="last-part h-[5%] w-[100%]  flex justify-between ">
            <p className='font1 text-[#eefa7e] text-[0.9em]'>COPYRIGHT LEGAL NOTICE</p>
            <p className='font1 text-[#eefa7e] text-[0.9em] cursor-pointer'>BACK TO TOP</p>
            <p className='font1 text-[#eefa7e] text-[0.9em]'>We are a fashion studio </p>
          </div>
          
        </div>
        
      </div>
    </>
  )
}

export default Footer