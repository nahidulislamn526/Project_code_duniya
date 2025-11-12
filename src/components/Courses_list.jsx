import React, { useState } from 'react'
import Container from './layout/Container'
import Title from './UI/Title'
import Courses_cards from './UI/Courses_cards'
import MernImage from "../assets/images/Mern.png"
import UxuiImage from "../assets/images/Uxui.png"
import VideoImage from "../assets/images/Video.png"
import Flex from './layout/Flex'
import Button from './layout/Button'

const Courses_list = () => {

    //   let [coursesCount , setCoursesCount]= useState(3)
let [showMore, setShowMore] = useState(false);

    
    let courses_list = [
        {
            thm: MernImage,
            dep: "Web and Software",
            students: "2000 Students",
            name: "MERN Stack Development",
            rating: "Rating | 450 Reviews",
            price: "৳ 50,000 BDT"
        },
        {
            thm: UxuiImage,
            dep: "Graphics & Multimedia",
            students: "2000 Students",
            name: "UI/UX Design",
            rating: "Rating | 450 Reviews",
            price: "৳ 50,000 BDT"
        },
        {
            thm: VideoImage,
            dep: "Films & Media",
            students: "2000 Students",
            name: "Professional Video Editing",
            rating: "Rating | 450 Reviews",
            price: "৳ 50,000 BDT"
        },
        {
            thm: UxuiImage,
            dep: "Graphics & Multimedia",
            students: "2000 Students",
            name: "UI/UX Design",
            rating: "Rating | 450 Reviews",
            price: "৳ 50,000 BDT"
        },
        {
            thm: VideoImage,
            dep: "Films & Media",
            students: "2000 Students",
            name: "Professional Video Editing",
            rating: "Rating | 450 Reviews",
            price: "৳ 50,000 BDT"
        },
        {
            thm: UxuiImage,
            dep: "Graphics & Multimedia",
            students: "2000 Students",
            name: "UI/UX Design",
            rating: "Rating | 450 Reviews",
            price: "৳ 50,000 BDT"
        },
     ]
  let visibleCourses = showMore ? courses_list : courses_list.slice(0, 3);
//    let handleShowCourses=()=>{
//        setCoursesCount(courses_list.length)
//    }

//     let ShowCourses = courses_list.slice(0,coursesCount)

    return (
        <section className='mt-30 md:mt-[143px]'>
            <Container>
                <Title main_title="আমাদের কোর্স সমুহ" sub_title="আমাদের সমস্ত কোর্স সুদক্ষ মেন্টর দ্বারা পরিচালিত  এবং সমৃদ্ধ রিসোর্স দ্বারা পরিপূর্ণ" />
                <div className=" md:grid grid-cols-3 md:gap-2 ">
                 {/* {ShowCourses.map((citem) => ( 
                   
                         <Courses_cards course={citem} />
                    ))
                    } */}

                    {
          visibleCourses.map((course) => (
            <Courses_cards key={course.name} course={course} />
          ))
        }
                </div>
                {/* <Button onClick={handleShowCourses} className='mt-8 md:mt-[51px] mb-15 md:mb-[101px] text-white bg-[#415A77] py-2 px-8 md:px-[58px] rounded-[10px] text-2xl font-semibold mx-auto block' title="আরও কোর্স দেখুন"/> */}
                <button  onClick={() => setShowMore(!showMore)} className='mt-8 md:mt-[51px] mb-15 md:mb-[101px] text-white bg-[#415A77] py-2 px-8 md:px-[58px] rounded-[10px] text-2xl font-semibold mx-auto block'>
                     {showMore ? "Show Less" : "Show More"}
                </button>
                
            </Container>
        </section>
    )
}

export default Courses_list

