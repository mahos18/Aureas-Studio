import React, { useState,useRef ,useEffect} from 'react'
import InfiniteMenu from '../ui-components/InfiniteMenu '
import gsap from "gsap";
import cloths4 from '../assets/images/Products/cloths4.jpg'
import cloths1 from '../assets/images/Products/cloths1.jpg'
import cloths2 from '../assets/images/Products/cloths2.jpg'
import cloths3 from '../assets/images/Products/cloths3.jpg'
import footer1 from '../assets/images/Footer/footer1.jpg'
import footer2 from '../assets/images/Footer/footer2.jpg'
import cloths5 from '../assets/images/Products/cloths5.jpg';
const Products = () => {
  const items = [
    {
      image: 'https://images.unsplash.com/photo-1682397125609-47018c1cb3ee?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: ' LILAC',
      description: 'Vintage charm, timeless power.'
    },
    {
      image: 'https://images.unsplash.com/photo-1616715623022-65d18f0042ae?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Olive Mist',
      description: 'Subtle tones, strong presence'
    },
    {
      image: cloths3,
      link: 'https://google.com/',
      title: 'VELOCITY',
      description: 'Forged in black. Built for motion.'
    },
    {
      image: footer1,
      link: 'https://google.com/',
      title: 'Balak',
      description: 'Classic Black'
    },
    {
      image: footer2,
      link: 'https://google.com/',
      title: 'Noir-Mist',
      description: 'Two tones, one timeless style.'
    },
    {
      image: 'https://plus.unsplash.com/premium_photo-1697477313700-5cacff2d8813?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      link: 'https://google.com/',
      title: 'Espresso',
      description: 'Rich tones, richer presence.'
    }
  ];
const [hoveredImg, setHoveredImg] = useState(cloths3);
 const products = [
    { id: 1, name: "The Atelier Series", price: "*", img: cloths1 },
    { id: 2, name: "Aurea Rush", price: "*", img: cloths2 },
    { id: 3, name: "Kinetic Lens", price: "*", img: cloths3 },
    { id: 4, name: "Blurred Symphony", price: "*", img: cloths4 },
  ];
  const imgRef = useRef(null);
    useEffect(() => {
    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, scale: 0.80 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }
      );
    }
  }, [hoveredImg]);

  return (
    <>
      <div className="div1 bg-black h-screen w-full text-white ">
        <div style={{ height: '100vh', position: 'relative' }}>
          <InfiniteMenu items={items}/>
        </div>
      </div>
      <div className="div2 bg-black h-screen w-full text-white overflow-hidden">
        <div className="top h-[30vh] w-full flex justify-between items-center  ">
          <div className="prt1 px-5">
            <p className='top-elem font1 text-[#6E6E6E]'>/03</p>
            <p className='font1 text-[3.5em]'>FOR</p>
          </div>
          <div className="prt2 p-5 leading-14">
            <p className='font1 text-[3.5em] '>Equisite Pieces</p>
            <p className='font1 text-[3.5em]  ml-10'>The refined taste.</p>

          </div>
          <div className="prt3 p-1 ">
            <p className='font1 text-[3.5em] '>
              curated
            </p>
            <p className='font2 text-[0.9em] w-[33ch] text-right mr-10'>
               Every frame and concept is crafted in our Mumbai studio 
            </p>
          </div>
        </div>
        <div className="bottom h-[70vh] w-full flex">
      {/* LEFT IMAGE PART */}
      <div className="b-prt1 h-full w-[40%] flex justify-end">
        <div className="product-img h-full w-[70%] px-5">
          <img
            ref={imgRef}
            src={hoveredImg}
            alt="product"
            className="h-full w-full object-cover  "
          />
        </div>
      </div>

      {/* RIGHT PRODUCTS LIST */}
      <div className="b-prt2 h-full w-[60%] relative">
        <div className="product-options h-[10%] w-full flex flex-col justify-center">
          <div className="top-elem font1 text-[#eefa7e] text-[0.8em] font-bold">
            Studio Highlights
          </div>
        </div>

        <div className="products-list h-[70%] w-full">
          {products.map((p) => (
            <div
              key={p.id}
              className="product-div h-[25%] w-full flex justify-between items-center pr-12 border-b border-gray-400 cursor-pointer hover:bg-gray-50"
              onMouseEnter={() => setHoveredImg(p.img)}
              onMouseLeave={() => setHoveredImg(cloths3)}
            >
              <div className="no font1 text-[#6E6E6E]">/{`0${p.id}`}</div>
              <div className="product-name font1  text-[#6E6E6E] text-[3.5em]">{p.name}</div>
              <div className="product-price font1 text-[#6E6E6E]">{p.price}</div>
            </div>
          ))}
        </div>

        <div className="studio-name h-[20%] text-[6em] absolute overflow-hidden right-0 bottom-0 font-semibold leading-20 text-[#181818]">
          AUREAS STUDIO
        </div>
      </div>
    </div>
      </div>
    </>
  )
}

export default Products