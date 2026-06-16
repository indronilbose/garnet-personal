import React from 'react'

type Props = {}

const GetInTouchHeading = (props: Props) => {
    return (
        <section className='text-white'>
            <h2 className='text-3xl font-semibold py-1.5'>Get In Touch</h2>
            <p className='text-paragraph/60 xl:w-[35%] w-[270px] text-base pb-5 font-extralight tracking-wide hover:text-white transition-all duration-300'>Fill in your details and our team will get in touch with you</p>
        </section>
    )
}

export default GetInTouchHeading