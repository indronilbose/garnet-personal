import React from 'react'
import Container from '../Container/Container';
import Link from 'next/link';
import Image from 'next/image';

type Props = {
    productData: any;
}

const ProductBusinessSolution = ({ productData }: Props) => {

    return (
        <>
            <section className="max-w-screen-2xl xl:max-w-screen-xl lg:max-w-screen-lg">
                {productData.map((data: any, index: any) =>
                    index % 2 == 0 ? (
                        <div key={index} className="xl:flex xl:items-center xl:justify-center xl:gap-6">
                            <Container className="xl:w-1/2">
                                <div className="w-full xl:pl-10 xl:flex xl:flex-col xl:items-start xl:justify-center xl:gap-6 ">
                                    <h1 className="text-white text-3xl">
                                        {data?.attributes?.title}
                                    </h1>
                                    <p className="text-paragraph/60 hover:text-white transition-all duration-300">
                                        {data?.attributes?.content.map((item: any, index: number) => (
                                            <React.Fragment key={index}>
                                                {item?.children?.map((textItem: any, textIndex: number) => (
                                                    <React.Fragment key={textIndex}>
                                                        {textItem.text}
                                                    </React.Fragment>
                                                ))}
                                            </React.Fragment>
                                        ))
                                        }
                                    </p>
                                    <Link href="/">
                                        <button className=" text-sm bg-btn-primary md:px-3 md:py-3.5 p-3 text-paragraph rounded md:w-[130px] md:mt-4 font-semibold">
                                        KNOW MORE
                                        </button>
                                    </Link>
                                </div>
                            </Container>
                            <Image
                                src={
                                    process.env.NEXT_PUBLIC_STRAPI_API_URL +
                                    data?.attributes?.image?.data?.attributes?.url
                                }
                                alt=""
                                width={675}
                                height={528}
                            />
                        </div>
                    ) : (
                        <div key={index} className="xl:flex xl:items-center xl:justify-center xl:gap-6">
                            <Image
                                src={
                                    process.env.NEXT_PUBLIC_STRAPI_API_URL +
                                    data?.attributes?.image?.data?.attributes?.url
                                }
                                alt=""
                                width={675}
                                height={528}
                            />
                            <Container className="xl:w-1/2">
                                <div className="w-full xl:pl-10 xl:flex xl:flex-col xl:items-start xl:justify-center xl:gap-6 ">
                                    <h1 className="text-white text-3xl">
                                        {data?.attributes?.title}
                                    </h1>
                                    <p className="text-paragraph/60 hover:text-white transition-all duration-300">
                                        {data?.attributes?.content.map((item: any, index: number) => (
                                            <React.Fragment key={index}>
                                                {item?.children?.map((textItem: any, textIndex: number) => (
                                                    <React.Fragment key={textIndex}>
                                                        {textItem.text}
                                                    </React.Fragment>
                                                ))}
                                            </React.Fragment>
                                        ))
                                        }
                                    </p>
                                    <Link href="/">
                                        <button className=" text-sm bg-btn-primary md:px-3  md:py-3.5 p-3 text-paragraph rounded md:w-[130px] md:mt-4 font-semibold">
                                        KNOW MORE
                                        </button>
                                    </Link>
                                </div>
                            </Container>
                        </div>
                    )
                )}
            </section>
        </>
    )
}

export default ProductBusinessSolution