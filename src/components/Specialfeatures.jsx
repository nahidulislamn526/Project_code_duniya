import React from 'react'
import Container from './layout/Container'

const Specialfeatures = () => {
  return (
    <section className="mt-20 md:mt-40">
        <Container>
            <div className='md:flex'>
                    <div className='w-full md:w-2/4'>
                       <img src="banner.png" alt="" />
                    </div>
                    <div className='ml-7'>
                        <h1 className='text-[25px] md:text-[36px] font-bold mt-5 md:mt-2'>
                            আমাদের ক্লাসের বিশেষত্ব
                        </h1>
            
                            <div className='ml-7 mt-2 md:mt-4 text-[20px] md:text-[24px] font-medium '>
                            <li>সপ্তাহে ২ - ৩ দিন ক্লাস</li>
                            <li className='mt-2 md:mt-3'>অনলাইন / অফলাইন ক্লাস প্রতিটি কোর্সে</li>
                            <li className='mt-2 md:mt-3'>মনোরম ক্লাস রুম</li>
                            <li className='mt-2 md:mt-3'>অনলাইন ২৪/৭ সাপোর্ট</li>
                            <li className='mt-2 md:mt-3'>অত্যাধুনিক মনিটর এবং প্রজেক্টর এর সুবিধা</li>
                            </div>
                          
                     </div>
            </div>
        </Container>
    </section>
  )
}

export default Specialfeatures
