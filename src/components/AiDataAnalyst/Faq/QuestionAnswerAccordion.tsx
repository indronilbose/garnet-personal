"use client";
import React, { useState } from "react";
import { Accordion } from "@szhsin/react-accordion";
import styles from "./styles.module.css";
import dynamic from "next/dynamic";

const AccordionCustomItem = dynamic(() => import("./AccordianCustomItem"), { ssr: false })

type Props = {
    questionAndAnswers: Array<{
        question: string;
        answer: string | string[];
    }>;
};

const QuestionAnswerAccordion = ({ questionAndAnswers }: Props) => {
    const [expandedItems, setExpandedItems] = useState<string | null>(null);

    const handleChange = (itemKey: string) => {
        setExpandedItems(itemKey);
    };

    return (
        <div className="mt-[30px]">
            <div className={styles.accordion}>
                <Accordion transition transitionTimeout={250}>
                    {questionAndAnswers.map((item, index) => (
                        <AccordionCustomItem
                            key={index}
                            header={item.question}
                            className="my-5"
                            onClick={() => handleChange(`item${index}`)}
                        >
                            <div>
                                {Array.isArray(item.answer) ? (
                                    <ul className="space-y-2 pb-3">
                                        {item.answer.map((text, idx) => (
                                            <li key={idx}>{text}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="pb-3">{item.answer}</p>
                                )}
                            </div>
                        </AccordionCustomItem>
                    ))}
                </Accordion>
            </div>
        </div>
    );
};

export default QuestionAnswerAccordion;
