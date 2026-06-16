
"use client";
import React, { ChangeEvent, FormEvent, useEffect, useState } from "react";
import Container from "../Container/Container";
import GetInTouchHeading from "./GetInTouchHeading";
import PopUpCard from "../PopupCard/PopUpCard";
import { NEXT_PUBLIC_STRAPI_API_URL } from "@/utils/api-helper";
import Image from "next/image";
import { LOADER } from "@/utils/image-imports";

interface FormData {
  fullName: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  companyName: string;
  message: string;
}

interface Country {
  code: string;
  name: string;
  dialCode: string;
  minLength: number;
  maxLength: number;
  pattern: RegExp;
}

const countries: Country[] = [
  {
    code: "IN",
    name: "India",
    dialCode: "+91",
    minLength: 10,
    maxLength: 10,
    pattern: /^[6-9]\d{9}$/,
  },
  {
    code: "US",
    name: "United States",
    dialCode: "+1",
    minLength: 10,
    maxLength: 10,
    pattern: /^[2-9]\d{9}$/,
  },
  {
    code: "GB",
    name: "United Kingdom",
    dialCode: "+44",
    minLength: 9,
    maxLength: 10,
    pattern: /^[1-9]\d{8,9}$/,
  },
  {
    code: "AE",
    name: "UAE",
    dialCode: "+971",
    minLength: 8,
    maxLength: 9,
    pattern: /^[5-9]\d{7,8}$/,
  },

  {
    code: "CA",
    name: "Canada",
    dialCode: "+1",
    minLength: 10,
    maxLength: 10,
    pattern: /^[2-9]\d{9}$/,
  },
  {
    code: "AU",
    name: "Australia",
    dialCode: "+61",
    minLength: 9,
    maxLength: 9,
    pattern: /^[2-9]\d{8}$/,
  },
  {
    code: "DE",
    name: "Germany",
    dialCode: "+49",
    minLength: 10,
    maxLength: 11,
    pattern: /^[1-9]\d{9,10}$/,
  },
  {
    code: "FR",
    name: "France",
    dialCode: "+33",
    minLength: 9,
    maxLength: 9,
    pattern: /^[1-9]\d{8}$/,
  },
  {
    code: "IT",
    name: "Italy",
    dialCode: "+39",
    minLength: 9,
    maxLength: 10,
    pattern: /^[3-9]\d{8,9}$/,
  },
  {
    code: "ES",
    name: "Spain",
    dialCode: "+34",
    minLength: 9,
    maxLength: 9,
    pattern: /^[6-9]\d{8}$/,
  },
  {
    code: "BR",
    name: "Brazil",
    dialCode: "+55",
    minLength: 10,
    maxLength: 11,
    pattern: /^[1-9]\d{9,10}$/,
  },
  {
    code: "JP",
    name: "Japan",
    dialCode: "+81",
    minLength: 9,
    maxLength: 10,
    pattern: /^[1-9]\d{8,9}$/,
  },
  {
    code: "CN",
    name: "China",
    dialCode: "+86",
    minLength: 10,
    maxLength: 11,
    pattern: /^[1-9]\d{9,10}$/,
  },
  {
    code: "KR",
    name: "South Korea",
    dialCode: "+82",
    minLength: 9,
    maxLength: 10,
    pattern: /^[1-9]\d{8,9}$/,
  },
  {
    code: "SG",
    name: "Singapore",
    dialCode: "+65",
    minLength: 8,
    maxLength: 8,
    pattern: /^[6-9]\d{7}$/,
  },

  {
    code: "AE",
    name: "United Arab Emirates",
    dialCode: "+971",
    minLength: 8,
    maxLength: 9,
    pattern: /^[5-9]\d{7,8}$/,
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    dialCode: "+966",
    minLength: 9,
    maxLength: 9,
    pattern: /^[1-9]\d{8}$/,
  },
  {
    code: "QA",
    name: "Qatar",
    dialCode: "+974",
    minLength: 8,
    maxLength: 8,
    pattern: /^[3-9]\d{7}$/,
  },
  {
    code: "KW",
    name: "Kuwait",
    dialCode: "+965",
    minLength: 8,
    maxLength: 8,
    pattern: /^[569]\d{7}$/,
  },
  {
    code: "OM",
    name: "Oman",
    dialCode: "+968",
    minLength: 8,
    maxLength: 8,
    pattern: /^[79]\d{7}$/,
  },
  {
    code: "BH",
    name: "Bahrain",
    dialCode: "+973",
    minLength: 8,
    maxLength: 8,
    pattern: /^[3-9]\d{7}$/,
  },
  
  // Other Middle Eastern Countries
  {
    code: "IQ",
    name: "Iraq",
    dialCode: "+964",
    minLength: 10,
    maxLength: 10,
    pattern: /^[7-9]\d{9}$/,
  },
  {
    code: "IR",
    name: "Iran",
    dialCode: "+98",
    minLength: 10,
    maxLength: 10,
    pattern: /^[1-9]\d{9}$/,
  },
  {
    code: "JO",
    name: "Jordan",
    dialCode: "+962",
    minLength: 8,
    maxLength: 9,
    pattern: /^[7-9]\d{7,8}$/,
  },
  {
    code: "LB",
    name: "Lebanon",
    dialCode: "+961",
    minLength: 7,
    maxLength: 8,
    pattern: /^[3-9]\d{6,7}$/,
  },
  {
    code: "YE",
    name: "Yemen",
    dialCode: "+967",
    minLength: 9,
    maxLength: 9,
    pattern: /^[7]\d{8}$/,
  },
  {
    code: "SY",
    name: "Syria",
    dialCode: "+963",
    minLength: 9,
    maxLength: 9,
    pattern: /^[9]\d{8}$/,
  },


];

const getFlagUrl = (code: string) =>
  `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

const validatePhoneNumber = (phone: string, countryCode: string): boolean => {
  const country = countries.find((c) => c.code === countryCode);
  if (!country) return false;
  const digitsOnly = phone.replace(/\D/g, "");
  if (
    digitsOnly.length < country.minLength ||
    digitsOnly.length > country.maxLength
  )
    return false;
  return country.pattern.test(digitsOnly);
};

const GetInTouch = () => {
  const initialFormData: FormData = {
    fullName: "",
    countryCode: "IN",
    phoneNumber: "",
    email: "",
    companyName: "",
    message: "",
  };

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [formErrors, setFormErrors] = useState({
    fullName: false,
    phoneNumber: false,
    email: false,
    companyName: false,
  });
  const [showCard, setShowCard] = useState({ show: false, status: "" });
  const [loading, setLoading] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".country-dropdown-container")) {
        setShowCountryDropdown(false);
      }
    };
    if (showCountryDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCountryDropdown]);

  const validateInput = (name: string, value: string) => {
    switch (name) {
      case "fullName":
        return /^[a-zA-Z\s]+$/.test(value);
      case "phoneNumber":
        return validatePhoneNumber(value, formData.countryCode);
      case "email":
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      case "companyName":
        return value.length > 0;
      default:
        return true;
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    if (name === "phoneNumber") {
      const digitsOnly = value.replace(/[^\d]/g, "");
      const isValid = validatePhoneNumber(digitsOnly, formData.countryCode);
      setFormErrors((prev) => ({
        ...prev,
        phoneNumber: !isValid && digitsOnly.length > 0,
      }));
      setFormData({
        ...formData,
        [name]: digitsOnly,
      });
    } else {
      const isValid = validateInput(name, value);
      setFormErrors((prev) => ({
        ...prev,
        [name]: !isValid,
      }));
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleCountrySelect = (countryCode: string) => {
    setFormData({ 
      ...formData, 
      countryCode: countryCode,
      phoneNumber: "" // Reset phone number when country changes
    });
    setFormErrors((prev) => ({
      ...prev,
      phoneNumber: false,
    }));
    setShowCountryDropdown(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const errors = {
      fullName: !validateInput("fullName", formData.fullName),
      phoneNumber: !validateInput("phoneNumber", formData.phoneNumber),
      email: !validateInput("email", formData.email),
      companyName: !validateInput("companyName", formData.companyName),
    };

    const selectedCountry = countries.find(
      (c) => c.code === formData.countryCode
    );
    const fullPhone = `${
      selectedCountry?.dialCode
    }${formData.phoneNumber.replace(/\D/g, "")}`;

    setFormErrors(errors);

    if (Object.values(errors).some((error) => error)) {
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `${NEXT_PUBLIC_STRAPI_API_URL}/api/get-in-touches`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: {
              fullName: formData.fullName,
              phoneNumber: fullPhone,
              professionalEmail: formData.email,
              companyName: formData.companyName,
              yourMessage: formData.message,
            },
          }),
        }
      );

      if (!response.ok) throw new Error("Failed to submit form");

      setShowCard({ show: true, status: "success" });
      setFormData(initialFormData);
    } catch (error) {
      console.error("Error:", error);
      setShowCard({ show: true, status: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = showCard.show ? "hidden" : "auto";
  }, [showCard]);

  const inputClass = (hasError: boolean) =>
    `mt-1 block p-3 w-full rounded-lg bg-transparent font-extralight text-white border ${
      hasError ? "border-red-500" : "border-form-border-color"
    } font-extralight tracking-wide text-white placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 ${
      hasError ? "focus:ring-red-500" : "focus:ring-blue-500"
    } sm:text-sm`;

  return (
    <section className="bg-gradient-to-r from-[#000715] via-[#04122c] to-transparent opacity-95 mt-20">
      <Container className="py-4">
        <GetInTouchHeading />
        <form onSubmit={handleSubmit}>
          <div className="grid xl:grid-cols-2 xl:gap-x-10 lg:gap-x-5 lg:grid-cols-2 grid-cols-1">
            {/* Full Name */}
            <div className="mb-4">
              <label className="block text-lg font-extralight tracking-wide text-paragraph p-1">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={inputClass(formErrors.fullName)}
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Phone Number with Country Code Selector */}
            <div className="mb-4">
              <label className="block text-lg font-extralight tracking-wide text-paragraph p-1 mb-1">
                Phone Number
              </label>
              <div className="relative country-dropdown-container">
                <div className="flex items-center">
                  {/* Country Code Selector Button */}
                  <button
                    type="button"
                    onClick={() => setShowCountryDropdown((prev) => !prev)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 z-10 hover:opacity-80 transition-opacity"
                  >
                    <Image
                      src={getFlagUrl(formData.countryCode)}
                      alt="flag"
                      width={20}
                      height={15}
                      className="rounded-sm object-cover flex-shrink-0"
                    />
                    <span className="font-light text-xs text-white whitespace-nowrap">
                      {
                        countries.find((c) => c.code === formData.countryCode)
                          ?.dialCode
                      }
                    </span>
                    <svg
                      className="w-3 h-3 text-white flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Phone Input */}
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className={`${inputClass(formErrors.phoneNumber)} pl-24`}
                    required
                  />
                </div>

                {/* Dropdown Menu */}
                {showCountryDropdown && (
                  <div className="absolute z-50 mt-1 left-0 bg-[#0d1528] border border-white/20 rounded-lg shadow-2xl w-full sm:w-80 max-h-64 overflow-y-auto">
                    {countries.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => handleCountrySelect(country.code)}
                        className={`flex items-center gap-3 px-4 py-3 w-full text-left hover:bg-white/5 transition-colors ${
                          formData.countryCode === country.code
                            ? "bg-white/10 border-l-4 border-blue-500"
                            : ""
                        }`}
                      >
                        <Image
                          src={getFlagUrl(country.code)}
                          alt={country.name}
                          width={24}
                          height={16}
                          className="rounded-sm object-cover flex-shrink-0"
                        />
                        <span className="text-white font-medium text-sm flex-shrink-0 min-w-[50px]">
                          {country.dialCode}
                        </span>
                        <span className="text-paragraph/80 text-sm truncate">
                          {country.name}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Error Message */}
              {formErrors.phoneNumber && formData.phoneNumber.length > 0 && (
                <p className="text-red-500 text-xs mt-1.5 font-light">
                  Invalid{" "}
                  {countries.find((c) => c.code === formData.countryCode)?.name}{" "}
                  phone number (requires{" "}
                  {
                    countries.find((c) => c.code === formData.countryCode)
                      ?.minLength
                  }
                  -
                  {
                    countries.find((c) => c.code === formData.countryCode)
                      ?.maxLength
                  }{" "}
                  digits)
                </p>
              )}
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-lg font-extralight tracking-wide text-paragraph p-1">
                Professional Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass(formErrors.email)}
                placeholder="Enter your email id"
                required
              />
            </div>

            {/* Company Name */}
            <div className="mb-4">
              <label className="block text-lg font-extralight tracking-wide text-paragraph p-1">
                Company Name
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className={inputClass(formErrors.companyName)}
                placeholder="Enter your company name"
                required
              />
            </div>
          </div>

          {/* Message */}
          <div className="md:col-span-2">
            <label className="block text-lg font-extralight tracking-wide text-paragraph">
              Your Message
            </label>
            <textarea
              name="message"
              placeholder="Enter your message"
              value={formData.message}
              onChange={handleChange}
              className="mt-1 p-3 w-full bg-transparent font-extralight tracking-wide text-paragraph border border-form-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={4}
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="xl:pb-14">
                  <button
              type="submit"
           className={`overflow-hidden relative p-3 border-none cursor-pointer z-10 group hover:text-white w-[163px] px-4 uppercase py-2 mt-5 xl:pb bg-white text-submit-button text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 h-[52px] font-semibold ${
             loading ? "cursor-wait" : ""
            }`}
             disabled={loading}
           >
             {loading ? (
               <span className="flex items-center justify-center">
                 <Image
                   src={`${LOADER}/loader.svg`}
                   alt="Loading..."
                   width={25}
                   height={25}
                 />
               </span>
             ) : (
               "Get a quote"
             )}
             <span className="group-hover:opacity-100 group-hover:duration-1000 duration-100 opacity-0 absolute text-sm top-4 left-9 z-10 text-center place-content-center text-btn-primary">
               {loading ? "" : "Get a quote"}
             </span>
           </button>
         </div>
       </form>

        {showCard.show && (
          <PopUpCard
            onClose={() => setShowCard({ show: false, status: "" })}
            status={showCard.status}
          />
        )}
      </Container>
    </section>
  );
};

export default GetInTouch;