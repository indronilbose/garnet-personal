import React from "react";

type Props = {
  tabHeadings: any;
  setSelectedTab: (tab: string) => void;
  selectedTab: string;
};

const CarouselTabs = ({ tabHeadings, setSelectedTab, selectedTab }: Props) => {
  return (
    <div className="w-full flex item-center justify-center">
      <div className="w-[80%] md:flex md:item-center items-center justify-center md:justify-center">
        {tabHeadings.map((data: any, index: number) => (
          <div
            key={index}
            className="w-full text-md font-light text-center text-gray-500 border-b border-gray-200 dark:text-gray-400 dark:border-gray-700 cursor-pointer"
          >
            <ul className="flex flex-wrap justify-around items-center -mb-px">
              <li className="me-2 flex-shrink-0">
                <p
                  onClick={() => setSelectedTab(data.title)}
                  className={`inline-block p-4 border-b-2 border-transparent rounded-t-lg ${
                    selectedTab === data.title
                      ? "text-white border-b-blue-500"
                      : "text-gray-500 hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                  } whitespace-nowrap`}
                >
                  {data.title}
                </p>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarouselTabs;
