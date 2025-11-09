import React from 'react'
import Container from './layout/Container'
import Category_item from './UI/Category_item'
import Grapicon from '../assets/images/grap.png'
import Neticon from '../assets/images/network.png'
import Softicon from '../assets/images/software.png'
import Filmicon from '../assets/images/filmstrip.png'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import { GrLinkNext } from "react-icons/gr";
import { GrLinkPrevious } from "react-icons/gr";

const Category = () => {
  let items = [
    {
      name: "গ্রাফিকস",
      icon: Grapicon

    },
    {
      name: "নেটওয়ার্কিং",
      icon: Neticon

    },
    {
      name: "সফটওয়্যার",
      icon: Softicon

    },
    {
      name: "ফিল্ম মিডিয়া",
      icon: Filmicon

    },
    {
      name: "সফটওয়্যার",
      icon: Softicon

    },
    {
      name: "ফিল্ম মিডিয়া",
      icon: Filmicon

    },
  ]

  function SampleNextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{ ...style, display: "inline-block", background: "#415A77",color:"#0D1B2A", padding: "10px", fontSize: "25px", position: "absolute", right: "-15px", bottom: "70px" }}
        onClick={onClick}
      >
        <GrLinkNext />
      </div>
    );
  }

  function SamplePrevArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{ ...style, display: "inline-block", background: "#415A77",color:"#0D1B2A", padding: "10px", fontSize: "25px", position: "absolute", zIndex: "999", top: "70px", left: "-28px" }}
        onClick={onClick}
      >
        <GrLinkPrevious />
      </div>
    );
  }

  var settings = {
    dots: false,
    infinite: true,
    autoplay:true,
    speed: 3500,
    slidesToShow: 4,
    slidesToScroll: 2,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
     responsive: [
    {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows:false,
        }
      }
    ]
  };

  return (
    <section className=' absolute  top-[-96px] w-full'>
      <Container>
        <Slider {...settings}>
          {items.map((cItem) => (
            <Category_item item={cItem} />
          ))}
        </Slider>
      </Container>
    </section>
  )
}

export default Category
