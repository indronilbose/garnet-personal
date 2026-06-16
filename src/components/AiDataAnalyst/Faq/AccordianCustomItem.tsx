import React from 'react';
import { AccordionItem as Item } from "@szhsin/react-accordion";
import ChevronDown from "./chevron-down.svg"
import styles from "./styles.module.css";
import Image from 'next/image';

interface AccordionItemProps {
    header: React.ReactNode;
    [key: string]: any;
}

const AccordionCustomItem: React.FC<AccordionItemProps> = ({ header, ...rest }) => (
    <Item
        {...rest}
        header={
            <>
                {header}
                <Image className={styles.chevron} src={ChevronDown} alt="" />
            </>
        }
        className={styles.item}
        buttonProps={{
            className: ({ isEnter }: { isEnter: boolean }) =>
                `${styles.itemBtn} ${isEnter ? styles.itemBtnExpanded : ''}`,
        }}
        contentProps={{ className: styles.itemContent }}
        panelProps={{ className: styles.itemPanel }}
    />
);

export default AccordionCustomItem;
