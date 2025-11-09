import React from 'react'
import Container from './layout/Container'
import Flex from './layout/Flex'
import Button from './layout/Button'

const Banner = () => {
  return (
    <section  className='bg-[#0D1B2A] text-[#FFFFFF] py-8 md:py-[62px]'>
      <Container>
        <Flex className=" flex-col md:flex-row">
          <div className='w-full md:w-2/4'>
            <h1 className=' text-[30px] md:text-[50px] font-semibold md:min-h-[262px] md:max-w-[425px]'>দেশের সর্ব বৃহৎ
              আইটি ট্রেনিং প্লাটফর্ম</h1>
            <p className=' text-[15px] md:text-xl font-normal md:max-w-[457px] mt-4 md:mt-[15.52px] '>আইটি ট্রেনিং এর মাধ্যমে নিজেকে স্বাবলম্বী করুন। নিজেকে
              আইটি এক্সপার্ট হিসেবে গড়ে তুলুন।</p>
            <Button className='mt-5 md:mt-[51px] mb-[50px] md:mb-[101px] bg-[#415A77] py-1 px-5 md:px-[58px] rounded-[10px] text-2xl font-semibold' title="কোর্স দেখুন" />
          </div>
          <div className='w-full md:w-2/4 mt-[-20px] md:mt-[0px] mb-25 md:mb-0'>
            <img src="banner.png" alt="" />
          </div>
        </Flex>
      </Container>
    </section>
  )
}

export default Banner
