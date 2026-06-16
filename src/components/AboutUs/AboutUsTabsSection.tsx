"use client"
import React, { useEffect, useState } from 'react'
import AboutUsTabs from './AboutUsTabs'
import dynamic from 'next/dynamic';

const NumbersSpeakSection = dynamic(() => import('./NumbersSpeakSection'), { ssr: false });
const Container = dynamic(() => import('../Container/Container'));
const WhoWeAre = dynamic(() => import('./WhoWeAre'), { ssr: false });
const VisionAndMissionSection = dynamic(() => import('./VisionAndMissionSection'), { ssr: false });
const OurCoreValuesSection = dynamic(() => import('./OurCoreValuesSection'), { ssr: false });
const AboutUsTechnicalStack = dynamic(() => import('./AboutUsTechnicalStack'), { ssr: false });

type Props = {}

const tabsData = [
  {
    data: "Number Speak",
    id: "number-speak"
  },
  {
    data: "Who we are",
    id: "who-we-are"
  },
  {
    data: "Our Vision and Mission",
    id: "vision-and-mission"
  },
  {
    data: "Our Core Values",
    id: "our-core-value"
  },
  {
    data: "Partner Ecosystem",
    id: "partner-ecosystem"
  }
];

const numberDataTitle = {
  title: "Driven By A Dedicated Team Across Multiple Countries, We Deliver Tailored IT Solutions That Make A Significant Impact"
}

const numbersData = [
  {
    number: 10,
    count: "",
    name: "Countries",
    sign: "+"
  },
  {
    number: 300,
    count: "",
    name: "Satisfied Enterprise Customers",
    sign: "+"
  },
  {
    number: 250,
    count: "",
    name: "Successful Projects",
    sign: "+"
  },
  {
    number: 7,
    count: "",
    name: "Years of Experience",
    sign: "+"
  },
  {
    number: 1,
    count: "M",
    name: "Lives Impacted",
    sign: "+"
  }
]

const AboutUsTabsSection = (props: Props) => {
  const [section, setSection] = useState('');

  useEffect(() => {
    if (section) {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [section]);

  return (
    <>
      <AboutUsTabs tabsData={tabsData} setSection={setSection} />
      <Container>
        <NumbersSpeakSection id="number-speak" onClick={() => setSection('number-speak')} numbersData={numbersData} numberDataTitle={numberDataTitle} />

        <WhoWeAre id="who-we-are" onClick={() => setSection('who-we-are')} />

        <VisionAndMissionSection id="vision-and-mission" onClick={() => setSection('vision-and-mission')} />
      </Container>

      <OurCoreValuesSection id="our-core-value" onClick={() => setSection('our-core-value')} />

      <AboutUsTechnicalStack id="partner-ecosystem" onClick={() => setSection('partner-ecosystem')} />
    </>
  )
}

export default AboutUsTabsSection