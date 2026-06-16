import React from 'react'
import CareerJumbotron from '../Jumbotron/CareerJumbotron';
import { CAREER } from "@/utils/image-imports";

type Props = {}

const CareerPageJumbotron = (props: Props) => {
  return ( 
    <CareerJumbotron
      bgImage={`${CAREER}/career-image-three.webp`}
      title="Ready to Join Us?"
      description="Help us transform entire industries!"
      // buttonText="Search Jobs"
      linkHref="/company/contact-us" margin="left-5"  />
  )
}

export default CareerPageJumbotron