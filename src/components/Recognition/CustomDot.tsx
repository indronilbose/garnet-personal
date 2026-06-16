import React from 'react';

type Props = {
  onClick: () => void;
  active: boolean;
  type: string; // Used for accessibility
};

const CustomDot = ({ onClick, active, type }: Props) => {
  return (
    <button
      className={`block xl:w-44 md:w-20 lg:w-36 w-10 h-0.5 mx-1 md:my-5 rounded ${
        active ? 'bg-selected-dot' : 'bg-recognition-dot'
      }`}
      onClick={onClick}
      aria-label={`Go to ${type} slide`}
      title={`Go to ${type} slide`}
    />
  );
};

export default CustomDot;
