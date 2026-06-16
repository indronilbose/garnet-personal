// import Image from "next/image";
// import React from "react";

// type Props = {
//   servicesData: {
//     id: number;
//     icon: string;
//     title: string;
//     alt: string;
//     text: string;
//   }[];
//   heading: { title: string; content: string };
// };

// const AiMethodologyCard = ({ servicesData, heading }: Props) => {
//   return (
//     <div className="w-full">
//       <div className="text-center mb-10">
//         <h2 className="text-white text-3xl font-semibold">{heading.title}</h2>
//         {heading.content && (
//           <h2 className="text-white text-3xl font-semibold">
//             {heading.content}
//           </h2>
//         )}
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
//         {servicesData.map((item) => (
//           <div
//             key={item.id}
//             className="bg-[#0d1829] border border-white/10 rounded-xl p-6 
//             h-[340px] flex flex-col justify-between hover:border-white/20 
//             hover:shadow-xl transition-all duration-300"
//           >
//             <div className="flex items-center">
//               <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
//                 <Image
//                   src={item.icon}
//                   alt={item.title}
//                   width={40}
//                   height={40}
//                   className="w-10 h-10 opacity-90"
//                 />
//               </div>
//             </div>

//             <h3 className="text-white text-lg font-semibold mt-4">
//               {item.title}
//             </h3>

//             <p className="text-white/60 text-sm mt-2 leading-6">
//               {item.text}
//             </p>

//             <div className="flex justify-start mt-3">
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AiMethodologyCard;


import Image from "next/image";
import React from "react";

type Props = {
  servicesData: {
    id: number;
    icon: any;
    title: string;
    alt: string;
    text: string;
  }[];
  heading: { title: string; content: string };
};

const AiMethodologyCard = ({ servicesData, heading }: Props) => {
  return (
    <div className="w-full">
      <div className="text-center mb-10">
        <h2 className="text-white text-3xl font-semibold">{heading.title}</h2>
        {heading.content && (
          <h2 className="text-white text-3xl font-semibold">
            {heading.content}
          </h2>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-4">
        {servicesData.map((item, index) => (
          <div
            key={item.id}
            className="group relative bg-[#0d121f] border border-white/5 rounded-2xl p-8 
            min-h-[340px] flex flex-col hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 
            transition-all duration-300 overflow-hidden"
          >
            {/* Watermark Number */}
            <div className="absolute top-4 right-6 text-[4rem] font-bold text-white/5 font-display select-none pointer-events-none group-hover:text-white/10 transition-colors duration-300">
              0{index + 1}
            </div>

            <div className="flex-shrink-0 mb-6 relative z-10">
              <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={28}
                  height={28}
                  className="w-7 h-7"
                />
              </div>
            </div>

            <h3 className="text-white text-xl font-bold mb-4 flex-shrink-0 relative z-10">
              {item.title}
            </h3>

            <p className="text-white/60 text-sm leading-relaxed flex-grow relative z-10">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AiMethodologyCard;