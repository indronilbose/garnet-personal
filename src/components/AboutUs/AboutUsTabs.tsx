"use client";
import React from "react";
import Container from "../Container/Container";

type Props = {
  tabsData: any;
  setSection: (tab: string) => void;
};

const AboutUsTabs = ({ tabsData, setSection }: Props) => {
  return (
    <section className="w-full  bg-experties-background xl:block md:hidden lg:block block">
      <Container className="xl:flex lg:flex justify-around">
        <div className="w-[80%] md:flex md:item-center md:justify-center">
          {tabsData.map((item: any, index: number) => (
            <div
              key={index}
              className="w-full text-md font-light text-center  text-gray-500 dark:text-gray-400 dark:border-gray-700 cursor-pointer"
            >
              <ul className="flex flex-wrap justify-between items-center -mb-px">
                <li className="me-2 flex-shrink-0">
                  <p
                    onClick={() => setSection(item.id)}
                    className={`inline-block p-4 border-b-2 border-transparent rounded-t-lg ${
                      setSection === item.id
                        ? "text-white border-b-blue-500"
                        : "text-gray-500 hover:text-gray-600 hover:border-gray-300"
                    } hover:text-gray-600 hover:border-blue-500 dark:hover:text-gray-300 whitespace-nowrap`}
                  >
                    {item.data}
                  </p>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AboutUsTabs;
