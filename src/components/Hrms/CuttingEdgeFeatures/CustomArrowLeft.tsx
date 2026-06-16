import React from 'react'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

type Props = {};

const CustomArrowLeft = ({ onClick }: { onClick?: () => void }) => {
  return (
    <button
      onClick={onClick}
      className="absolute left-0 transform -translate-y-1/2 top-[40%] z-50"
    >
      <IoIosArrowBack size={40} color="white"/>
    </button>
  )
}


export default CustomArrowLeft