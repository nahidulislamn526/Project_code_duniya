import React from 'react'
import Container from './layout/Container'
import { BsFacebook } from "react-icons/bs";
import { BsTwitterX } from "react-icons/bs";
import { BsYoutube } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";

const Fouter = () => {
  return (
    <section className='bg-[#0D1B2A] pb-10'>
        <Container>
            <h1 className='text-[30px] md:text-[65px] text-center pt-8 md:pt-15 font-bold text-[#FFFFFF]'>কোড দুনিয়া</h1>
                  <h2 className='text-[20px] md:text-[25px] text-center pt-2 font-bold text-[#FFFFFF]'>দেশের সর্ববৃহৎ আইটি ট্রেনিং প্লাটফর্ম</h2>
               <div className='text-white flex gap-5 mt-8 text-[30px] ml-36 md:ml-124'>
                
                    <BsFacebook />
                    <BsTwitterX />
                    <BsYoutube />
                    <FaLinkedin />
                
               </div>
        </Container>
    </section>
  )
}

export default Fouter
