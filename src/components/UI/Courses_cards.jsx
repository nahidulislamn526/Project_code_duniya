import React from 'react'
import Flex from '../layout/Flex'
import { GrUserManager } from "react-icons/gr";
import Button from '../layout/Button';
import { IoMdStar } from "react-icons/io";

const Courses_cards = ({ course }) => {
  return (
    <div className='bg-[#415A77] text-white mt-8 md:mt-[65px] max-w-[377px] rounded-[20px] mx-auto md:mx-0'>
      <img className='max-w-[377px] min-h-[241px]' src={course.thm} alt="" />
      <div className='p-[10px]'>
        <Flex className=" justify-between">
          <h4 className='text-[15px] font-medium'>{course.dep}</h4>
          <h4><GrUserManager className=' inline-flex mr-[10px] text-[#383731]' />{course.students}</h4>
        </Flex>
        <h2 className='font-bold text-2xl mt-[5px]'>{course.name}</h2>
        <Flex className="justify-between mt-[20px]">
          <div>
            <h3><IoMdStar className='inline-flex mr-[10px] text-[#F5DA27]' />{course.rating}</h3>
            <h2 className='mt-[5px] text-2xl font-extrabold'>{course.price}</h2>
          </div>
          <Button className=" bg-black w-[131px] h-[37px] rounded-[15px] mt-[15px]" title="ডিসকাউন্ট" />
        </Flex>
      </div>
    </div>
  )
}

export default Courses_cards
