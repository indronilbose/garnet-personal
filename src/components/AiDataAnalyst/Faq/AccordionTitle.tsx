import React from "react";

type Props = {
    titleData: any;
};

const AccordionTitle = ({ titleData }: Props) => {
    return (
        <div className="mt-20 flex flex-col items-center text-center">
            <h2 className="text-white text-3xl font-semibold tracking-wide">
                {titleData.title}
            </h2>
            <p className="text-paragraph/60 pt-2 text-sm font-light md:w-[70%] hover:text-white transition-all duration-300">
                {titleData.desc}
            </p>
        </div>
    );
};

export default AccordionTitle;
