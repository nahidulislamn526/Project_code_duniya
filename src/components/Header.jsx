import React, { useState } from 'react'
import Container from './layout/Container'
import Button from './layout/Button'
import Flex from './layout/Flex'
import { HiBarsArrowDown } from "react-icons/hi2";

const Header = () => {
  let [menuShow, setMenuShow]=useState(false)

  let handelToggleMenu = ()=>{
    setMenuShow(!menuShow)
  }

  // console.log(menuShow)

  return (
    <header className='bg-[#0D1B2A] text-[#FFFFFF] py-[22px]'>
      <nav>
        <Container >
          <Flex className='justify-between items-center'>
            <img className='w-[100px] md:w-auto' src="logo.png" alt="logo" />
            <ul className={`${menuShow ? "block absolute top-[84px] w-full bg-[#0D1B2A] p-4 text-xl left-0" :"hidden"} md:flex gap-[25px] text-2xl font-semibold`}>
            {/* <ul className="hidden md:flex gap-[25px] text-2xl font-semibold"> */}
              <li>হোম</li>
              <li>আমাদের কোর্সসমহ</li>
              <li>যোগাযোগ</li>
              <li>ক্যারিয়ার গাইডলাইন</li>
            </ul>
            <div className='flex items-center gap-3.5'>
              <Button className='bg-[#415A77] py-1 px-2 md:px-[58px] rounded-[10px] text-xl md:text-2xl font-semibold' title="কোর্স দেখুন" />
          <HiBarsArrowDown onClick={handelToggleMenu} className=' text-white text-[40px] md:hidden'/>
        {/* <HiBarsArrowDown className=' text-white text-[40px] md:hidden'/> */}
            </div>
          </Flex>
        </Container>
      </nav>
    </header>
  )
}

export default Header
