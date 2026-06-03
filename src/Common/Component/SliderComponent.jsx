import React from 'react';
import Slider from 'react-slick';
import { Image } from '../../AbstractElements';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const SliderComponent = ({ images }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    adaptiveHeight: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } }
    ]
  };
  const checkImageExists = async (url) => {
    try {
      const response = await fetch(url);
      if (response.status === 200) {
        return true
      }
    } catch (error) {
      return false
      // console.error(error);
    }
  };
  return (
    <Slider {...settings}>
      {images.map((img, index) => (
        <div key={index}>
          <figure className="img-hover hover-3 m-2">
            <Image attrImage={{ className: 'img-fluid', src: checkImageExists(img.path) == true ? img.path :  'https://upload.wikimedia.org/wikipedia/commons/d/d1/Image_not_available.png', alt: '' }} />
          </figure>
        </div>
      ))}
    </Slider>
  );
};

export default SliderComponent;
