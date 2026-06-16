import React from 'react'

import BlogImg1 from "../../../../public/images/blog/webbanner.png";
import Banner from '../Banner';




type Props = {



}

const bannerData = {
    image: BlogImg1,
    title: "The Ultimate Guide to Adding Global Search Functionality to Your Application ",
    description:
      "Blogs for Insights and Innovations in Software and Technology Talk to us today",
    buttonText: "TALK TO US TODAY",
    link: "/company/contact-us",
  };


const NewBlog = (props: Props) => {

  return (
    
    <>

      <Banner
       image={bannerData.image}
       title={bannerData.title}
       description={bannerData.description}
       buttonText={bannerData.buttonText}
       link={bannerData.link}
       margin="left-2.5" 
      />
    </>
    
    
    
  )
}

export default NewBlog