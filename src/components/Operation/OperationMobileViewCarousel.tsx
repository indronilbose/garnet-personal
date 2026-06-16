import React from 'react'
import Carousel from 'react-multi-carousel';
import OperationMobileViewCard from './OperationMobileViewCard';
import "react-multi-carousel/lib/styles.css";


type Props = {
    operations:any
}

const OperationMobileViewCarousel = ({operations}: Props) => {

    const responsive = {
        tablet: {
          breakpoint: { max: 768, min: 464 },
          items: 1,
        },
        mobile: {
          breakpoint: { max: 464, min: 0 },
          items: 1,
        },
      };

  return (
    <div className="relative rounded-lg">
      <Carousel
        responsive={responsive}
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={3000}
        arrows={false}
        className="rounded-xl"
      >
        {operations.map((cardData: any, index:number) => (
          <OperationMobileViewCard cardData={cardData} key={index} />
        ))}
      </Carousel>
    </div>
  )
}

export default OperationMobileViewCarousel