import React from 'react'
import successstory from '../assets/images/successstory.png'
import Container from './layout/Container'
import Title from './UI/Title'
import Button from './layout/Button'

const Successstory = () => {
  return (
    <section>
        <Container className="mt-[60px] md:mt-[100px]">
            <Title main_title="আমাদের সফলতার গল্পগুলো" sub_title="আমাদের হাতে তৈরি হওয়া প্রতিটি নক্ষত্র"/>
            <div className=" md:grid grid-cols-2 md:gap-3 mt-[60px] md:mt-[80px] mb-[20px] ">
                 <img src={successstory} alt="successstory" />
                  <img className='mt-5 md:mt-0' src={successstory} alt="successstory" />
                   <img className='mt-5 md:mt-0' src={successstory} alt="successstory" />
                    <img className='mt-5 md:mt-0' src={successstory} alt="successstory" />
          </div>
          <Button className='mt-8 md:mt-[51px]  text-white bg-[#415A77] py-2 px-8 md:px-[58px] rounded-[10px] text-2xl font-semibold mx-auto block' title="আরও কোর্স দেখুন"/>
        </Container>
    </section>
  )
}

export default Successstory
