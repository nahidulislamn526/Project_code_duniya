import React from 'react'
import Container from './layout/Container'
import Title from './UI/Title'
import Button from './layout/Button'
import { RiTelegram2Line } from "react-icons/ri";
import { MdOutlinePhoneInTalk } from "react-icons/md"
import { HiOutlineMail } from "react-icons/hi";
import BlankPage from '../assets/images/Blankpage.png'

const Addmition = () => {
  return (
    <section className='bg-[#0D1B2A] mt-15 pb-5 md:pb-0'>
        <Container>
                  <h1 className='text-[30px] md:text-[65px] text-center pt-5 font-bold text-[#FFFFFF]'>ভর্তি চলছে</h1>
                  <h2 className='text-[14px] md:text-[20px] text-center pt-1 font-bold text-[#FFFFFF]'>আমাদের অনলাইন অথবা অফলাইন কোর্সে এনরোল করে ফেলুন</h2>
                     <div className=' flex gap-5 md:gap-10 ml-15 md:ml-60'>
                      <Button className='mt-8 md:mt-[51px] mb-10 md:mb-[101px] text-white border-1 md:border-2 py-2 px-4 md:px-8 md:px-[58px] rounded-[10px] md:text-2xl md:font-semibold ' title="সকল কোর্স দেখুন"/>
                               <Button className='mt-8 md:mt-[51px] mb-10 md:mb-[101px] text-white border-1 md:border-2 py-2 px-4 md:px-8 md:px-[58px] rounded-[10px] md:text-2xl md:font-semibold  ' title="সকল কোর্স দেখুন"/>
                     </div>
                     <div className='md:flex md:justify-between'>
                          <div className='text-white font-medium ml-5 md:ml-0'>
                              <h2 className='font-bold md:font-semibold'>আমাদের ঠিকানা</h2>
                              <h2 className='flex mt-4'><RiTelegram2Line className='text-3xl mr-1' />২৮ / ২, মেহের প্লাজা, ধানমন্ডি, ঢাকা</h2>
                              <h2 className='flex mt-3'><MdOutlinePhoneInTalk className='text-3xl mr-1'/>+৮৮ ০১৭৯৪০২৩৯৩৩</h2>
                              <h2 className='flex mt-3'><HiOutlineMail className='text-3xl mr-1'/>nahidulislann526@gmail.com</h2>
                              <link rel="stylesheet" href="nahidulislamn@526gmail.com" />
                          </div>
                          <div className='text-white font-medium ml-5 md:ml-0 mt-6 md:mt-0'>
                            <h1 className='font-bold md:font-semibold'>গুরুত্বপূর্ণ লিংক</h1>
                            <h2 className='mt-2 md:mt-4'>আমাদের কোর্স</h2>
                            <h2 className='mt-2 md:mt-3'>মেন্টর</h2>
                            <h2 className='mt-2 md:mt-3'>আমাদের ব্লগ</h2>
                            <h2 className='mt-2 md:mt-3'>প্রাইভেসি পলিসি</h2>
                            <h2 className='mt-2 md:mt-3'>আমাদের সেমিনার</h2>
                          </div>
                          <div className='text-white font-medium  ml-5 md:ml-0 mt-6 md:mt-0'>
                            <h1 className='font-bold md:font-semibold'>জনপ্রিয় কোর্সগুল</h1>
                            <h2 className='mt-2 md:mt-4'>ওয়েব ডেভেলপমেন্ট</h2>
                            <h2 className='mt-2 md:mt-3'>গ্রাফিক্স ডিজাইন</h2>
                            <h2 className='mt-2 md:mt-3'>অ্যাপ ডেভেলপমেন্ট</h2>
                            <h2 className='mt-2 md:mt-3'>সাইবার সিকিউরিটি</h2>
                            <h2 className='mt-2 md:mt-3'>ভিডিও এডিটিং</h2>
                          </div>
                          <div className='md:bg-white md:w-[380px] md:h-[180px]'>
                            
                          </div>
                     </div>
        </Container>
    </section>
  )
}

export default Addmition
