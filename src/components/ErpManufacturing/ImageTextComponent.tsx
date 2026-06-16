import Image from "next/image";
import Container from "../Container/Container";

type Props = {
  firstColumnData: any;
  secondColumnData: any;
};

const ImageTextComponent = ({ firstColumnData, secondColumnData }: Props) => {
  return (
    <Container>
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 pt-10 my-7 overflow-x-hidden">
     
        <div
          className="w-full md:w-1/2"
          data-aos="fade-right"
          data-aos-duration="1000"
        >
        
          <h1 className="text-2xl md:text-3xl font-medium text-[#FFFFFF] mb-2">
            {firstColumnData.title}
          </h1>

          {firstColumnData.para && (
            <p className="text-base md:text-lg text-[#FFFFFF] leading-[30px] tracking-[0.8px] w-[80%] mb-4">
              {firstColumnData.para}
            </p>
          )}

         
          {firstColumnData.title1 && (
            <h1 className="text-2xl md:text-3xl font-medium text-[#FFFFFF] mb-4">
              {firstColumnData.title1}
            </h1>
          )}

        
          <div className="space-y-4 md:space-y-6">
            {firstColumnData.data.map((item: any, index: number) => (
              <div key={index} className="flex items-start gap-x-4">
                <Image
                  src={item.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="flex-shrink-0"
                />
                <p className="text-base md:text-lg text-[#FFFFFF] font-medium leading-tight max-w-[480px]">
                  {item.heading} -{" "}
                  <span className="text-[#FFFFFF] font-normal">
                    {item.description}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        
        <div
          className="w-full md:w-1/2 flex justify-start"
          data-aos="fade-left"
          data-aos-duration="1000"
        >
          <Image
            src={secondColumnData.image}
            alt="Industry Experts"
            width={500}
            height={350}
            className="rounded-xl object-cover max-w-full h-auto"
            priority
          />
        </div>
      </div>
    </Container>
  );
};

export default ImageTextComponent;
