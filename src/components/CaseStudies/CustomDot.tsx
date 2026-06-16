import React from 'react'

type Props = {
    onClick: any;
    active: any;
}

const CustomDot = ({ onClick, ...rest }: Props) => {
    const { active } = rest;
    return (
        <button
            className={`block md:w-20 w-10 h-1 mx-1 md:my-5 rounded ${active ? 'bg-selected-dot' : 'bg-background-dot'}`}
            onClick={onClick}
        />
    );
}

export default CustomDot