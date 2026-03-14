import React from 'react'
import Slider from "react-slick";
import nissan from "../../assets/imges/landing-page/nissan.png";
import jaguar from "../../assets/imges/landing-page/jaguar.png"
import volvo from "../../assets/imges/landing-page/volvo.png";
import audi from "../../assets/imges/landing-page/audi.png";
import d8wxke_2_ from "../../assets/imges/card/d8wxke_2_.png"
export default function Brands() {
     const settings = {
     dots: false,
  arrows: false,
  infinite: true,
  speed: 4000,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,
  cssEase: "linear"
  };

  return (
    <>
    <div className="container py-3 my-5 bg-white">
          <Slider {...settings}>
      <div>
        <img src={d8wxke_2_} alt="d8wxke_2_"/>
      </div>
      <div>
        <img src={nissan} alt="nissan"/>
      </div>

      <div>
        <img src={jaguar} alt="jaguar"/>
      </div>

      <div>
        <img src={volvo} alt="volvo"/>
      </div>

      <div>
        <img src={audi} alt="audi"/>
      </div>

    </Slider>
    </div>
  
    </>
  )
}
