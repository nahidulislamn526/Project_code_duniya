import React from 'react'
import Container from './layout/Container'
import Title from './UI/Title'
import Achievement_cards from './UI/Achievement_cards'
import Achiev1Image from '../assets/images/Achiev1.png'
import Achiev2Image from '../assets/images/Achiev2.png'
import Achiev3Image from '../assets/images/Achiev3.png'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import { IoMdArrowDroprightCircle } from "react-icons/io";
import { IoMdArrowDropleftCircle } from "react-icons/io";
const Achievement_list = () => {

        let achievement_list = [
             {
             Image:Achiev1Image,
            },
             {
             Image:Achiev2Image,
            },
            {
             Image:Achiev3Image,
            },
             {
             Image:Achiev2Image,
            },
            {
             Image:Achiev3Image,
            },
        ]

        function SampleNextArrow(props) {
            const { className, style, onClick } = props;
            return (
              <div
                className={className}
                style={{ ...style, display: "inline-block", background: "#415A77",color:"#FFFFFF", padding: "10px", fontSize: "40px", position: "absolute", right: "520px",top: "450px",borderRadius:"100%" }}
                onClick={onClick}
              >
               <IoMdArrowDroprightCircle />
              </div>
            );
          }
        
          function SamplePrevArrow(props) {
            const { className, style, onClick } = props;
            return (
              <div
                className={className}
                style={{ ...style, display: "inline-block", background: "#415A77",color:"#FFFFFF", padding: "10px", fontSize: "40px", position: "absolute", zIndex: "999", top: "450px", left: "520px",borderRadius:"100%"}}
                onClick={onClick}
              >
               
               <IoMdArrowDropleftCircle />
              </div>
            );
          }
        
          var settings = {
            dots: false,
            infinite: true,
            autoplay:true,
            speed: 2500,
            slidesToShow: 3,
            slidesToScroll: 1,
            nextArrow: <SampleNextArrow />,
            prevArrow: <SamplePrevArrow />,
             responsive: [
            {
                breakpoint: 767,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  arrows:false,
                }
              }
            ]
          };
        
  return (
    <section>
        <Container>
            <Title main_title="কেন আমরাই সেরা" sub_title="কেন আপনি আমাদের লার্নার হবেন"/>
            {/* <div className="md:grid grid-cols-3 md:gap-2"> */}
                 <Slider {...settings}>{achievement_list.map((a_list) => (
                    <Achievement_cards achievement={a_list}/>
                  ))
                }
                </Slider>
                
            {/* </div> */}
        </Container>
    </section>
  )
}

export default Achievement_list
