import React, { useEffect } from "react";
import { VscChromeClose } from "react-icons/vsc";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";

type PopupCardProps = {
  onClose: () => void;
  status: string;
};

const PopUpCard: React.FC<PopupCardProps> = ({ onClose, status }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      document.getElementById("popup-card")?.classList.remove("scale-95");
      document.getElementById("popup-card")?.classList.add("scale-100");
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 transition-opacity duration-500 ease-in-out z-[9999]">
      <div
        id="popup-card"
        className="bg-background-card md:py-4 px-8 rounded-lg shadow-lg md:w-[450px] md:h-[350px] relative w-[350px] h-[300px] py-2 transform scale-95 transition-transform duration-300 ease-in-out"
      >
        <VscChromeClose
          className="text-white font-semibold text-xl absolute right-4 cursor-pointer"
          onClick={onClose}
        />
        <div className="flex flex-col justify-center items-center mt-10">
          {status === "success" ? (
            <>
              <FiCheckCircle
                className="text-green-500 text-4xl mb-4"
                size={60}
              />
              <p className="text-xl font-semibold mb-2 text-white">Thank You</p>
              <p className="text-sm text-center font-extralight mb-4 text-paragraph/60">
                Your query has been recorded. We will be in touch and contact
                you soon!
              </p>
            </>
          ) : (
            <>
              <FiAlertCircle className="text-red-500 text-4xl mb-4" size={60} />
              <p className="text-xl font-semibold mb-2 text-white">
                Submission Failed
              </p>
              <p className="text-sm text-center font-extralight mb-4 text-paragraph/60">
                Something went wrong. Please try again later.
              </p>
            </>
          )}
          <button
            onClick={onClose}
            className="w-[100px] text-sm py-3 px-5 bg-white text-btn-primary font-semibold rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 cursor-pointer"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopUpCard;
