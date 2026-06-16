"use client"
import Container from '@/components/Container/Container';
import React, { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";

type Props = {
    expertiesData: any;
    benefits: any;
}

const ExpertiesComponent = ({ expertiesData, benefits }: Props) => {

    useEffect(() => {
        AOS.init({
          offset: 200,
          duration: 300,
          easing: "ease-in-sine",
          delay: 50,
        });
    }, []);

    return (
        <section>
            <Container>
                <div className='grid md:grid-cols-1 lg:grid-cols-2 grid-cols-1 xl:gap-x-12 md:gap-x-4 gap-y-10 '>
                    <div data-aos="flip-right" data-aos-duration="1000" className='bg-experties-background rounded-xl xl:p-6 md:p-6 lg:p-6 p-3 hover:bg-[#032A64] transition-all duration-700'>
                        <h2 className="p-3 text-white text-2xl">Experties</h2>
                        {expertiesData.map((item: any, index: number) => (
                            <div key={index} className='text-paragraph/60'>
                                <ul className="list-disc custom-list text-sm leading-8 tracking-wide px-5 xl:py-2 py-0 md:py-0 lg:py-2">
                                    <li className="xl:text-[18px] font-light hover:text-white hover:transition-all hover:duration-150"><span className="font-semibold">{item.title}:</span> {item.text}</li>
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div data-aos="flip-left" data-aos-duration="1000" className='bg-experties-background xl:p-6 md:p-6 lg:p-6 p-3 rounded-xl hover:bg-[#032A64] transition-all duration-700'>
                        <h2 className="p-3 text-white text-2xl">Benefits</h2>
                        {benefits.map((item: any, index: number) => (
                            <div key={index} className='text-paragraph/60'>
                                <ul className="list-disc custom-list text-sm leading-8 tracking-wide px-5 xl:py-2 py-0 md:py-0 lg:py-2">
                                    <li className="xl:text-[18px] font-light hover:text-white hover:transition-all hover:duration-150"><span className="font-semibold">{item.title}:</span> {item.text}</li>
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default ExpertiesComponent;
