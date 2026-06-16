"use client";
import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import PopUpCard from "@/components/PopupCard/PopUpCard";
import { NEXT_PUBLIC_STRAPI_API_URL } from "@/utils/api-helper";
import Image from "next/image";
import Loader from "../../../../public/images/loader/loader.svg";
import { LOADER } from "@/utils/image-imports";
import { SubmitButton } from "@/components/buttons/SubmitButton";

type Props = {};

interface FormData {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  countryCode: string;
  message: string;
  subscribe: boolean;
  subject: string;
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
    code: "SA",
    name: "Saudi Arabia",
    dialCode: "+966",
    minLength: 9,
    maxLength: 9,
    pattern: /^[1-9]\d{8}$/,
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

const RightSection = (props: Props) => {
  const initialFormData = {
    fullName: "",
    companyName: "",
    email: "",
    phoneNumber: "",
    countryCode: "IN",
    message: "",
    subscribe: false,
    subject: "",
  };

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showCard, setShowCard] = useState({ show: false, status: "" });
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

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

  const [formErrors, setFormErrors] = useState({
    fullName: false,
    phoneNumber: false,
    email: false,
    companyName: false,
  });
  const [loading, setLoading] = useState(false);

  const validateInput = (name: string, value: string) => {
    switch (name) {
      case "fullName":
        return /^[a-zA-Z\s]+$/.test(value);
      case "phoneNumber":
        return /^[0-9]{10}$/.test(value);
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
    const { name, value, type } = e.target;

    const isValid = validateInput(name, value);
    setFormErrors((prevErrors) => ({
      ...prevErrors,
      [name]: !isValid,
    }));

    if (type === "checkbox") {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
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
        `${NEXT_PUBLIC_STRAPI_API_URL}/api/consultation-forms`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: {
              fullName: formData.fullName || "",
              companyName: formData.companyName || "",
              email: formData.email || "",
              phoneNumber: fullPhone || "", 
              message: formData.message || "",
              subscribe: formData.subscribe || "",
              subject: formData.subject || "",
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit consultation");
      }

      const result = await response.json();
      console.log("Consultation submitted:", result);
      setShowCard({ show: true, status: "success" });
      setFormData(initialFormData);
    } catch (error) {
      console.error("Error submitting consultation:", error);
      setShowCard({ show: true, status: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (showCard.show) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [showCard]);

  const inputClass = (hasError: boolean) =>
    `mt-1 p-3 w-full rounded-lg bg-transparent font-extralight text-white border ${
      hasError ? "border-red-500" : "border-white"
    } focus:outline-none focus:ring-2 ${
      hasError ? "focus:ring-red-500" : "focus:ring-blue-500"
    } placeholder:text-paragraph/40 placeholder:text-sm placeholder:font-extralight placeholder:tracking-wide`;

  return (
    <div className="relative">
      <div className="w-full px-8 py-10 xl:py-0 bg-dark rounded-lg shadow-lg">
        <h2 className="text-3xl font-normal text-white mb-6 xl:mb-12">
          Schedule A Consultation
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-md font-extralight text-paragraph/80 tracking-wide">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={inputClass(formErrors.fullName)}
                required
              />
            </div>
            <div>
              <label className="block text-md font-extralight text-paragraph/80 tracking-wide">
                Company Name
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Enter your company name"
                className={inputClass(formErrors.companyName)}
                required
              />
            </div>
            <div>
              <label className="block text-md font-extralight text-paragraph/80 tracking-wide">
                Professional Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email id"
                className={inputClass(formErrors.email)}
                required
              />
            </div>
            <div>
              <label className="block text-md font-extralight text-paragraph/80 tracking-wide mb-1">
                Phone Number
              </label>
              <div className="relative country-dropdown-container">
                <div className="flex items-center">
              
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

            
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^\d]/g, "");
                      const isValid = validatePhoneNumber(
                        value,
                        formData.countryCode
                      );
                      setFormErrors((prev) => ({
                        ...prev,
                        phoneNumber: !isValid && value.length > 0,
                      }));
                      setFormData({ ...formData, phoneNumber: value });
                    }}
                    placeholder="Enter phone number"
                    className={`${inputClass(formErrors.phoneNumber)} pl-24`}
                    required
                  />
                </div>

        
                {showCountryDropdown && (
                  <div className="absolute z-50 mt-1 left-0 right-0 bg-dark border border-white/20 rounded-lg shadow-2xl max-h-64 overflow-y-auto">
                    {countries.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => {
                          setFormData({
                            ...formData,
                            countryCode: country.code,
                            phoneNumber: "",
                          });
                          setFormErrors((prev) => ({
                            ...prev,
                            phoneNumber: false,
                          }));
                          setShowCountryDropdown(false);
                        }}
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

            <div className="md:col-span-2">
              <label className="block text-md font-light text-paragraph/60">
                Select Subject?
              </label>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="subject-general"
                    name="subject"
                    value="general"
                    checked={formData.subject === "general"}
                    onChange={handleChange}
                    className="h-4 w-4 text-blue-500 border-gray-300 focus:ring-blue-500"
                    required
                  />
                  <label
                    htmlFor="subject-general"
                    className="ml-2 text-sm font-extralight text-paragraph/60"
                  >
                    General Enquiry
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="subject-sales"
                    name="subject"
                    value="sales"
                    checked={formData.subject === "sales"}
                    onChange={handleChange}
                    className="h-4 w-4 text-blue-500 border-gray-300 focus:ring-blue-500"
                    required
                  />
                  <label
                    htmlFor="subject-sales"
                    className="ml-2 text-sm font-extralight text-paragraph/60"
                  >
                    Sales Enquiry
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="subject-consultation"
                    name="subject"
                    value="consultation"
                    checked={formData.subject === "consultation"}
                    onChange={handleChange}
                    className="h-4 w-4 text-blue-500 border-gray-300 focus:ring-blue-500"
                    required
                  />
                  <label
                    htmlFor="subject-consultation"
                    className="ml-2 text-sm font-extralight text-paragraph/60"
                  >
                    Consultation Enquiry
                  </label>
                </div>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-md font-extralight text-paragraph/80 tracking-wide">
                Your Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter your message"
                className="mt-1 p-3 w-full rounded-md bg-transparent text-paragraph/60 border border-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-paragraph/40 placeholder:text-sm placeholder:font-extralight placeholder:tracking-wide font-extralight"
                rows={4}
              ></textarea>
            </div>
            <div className="md:col-span-2 flex items-start">
              <input
                type="checkbox"
                name="subscribe"
                checked={formData.subscribe}
                onChange={handleChange}
                className="h-4 w-4 text-blue-500 border-form-border-color border rounded focus:ring-blue-500 mt-1"
                required
              />
              <label className="ml-2 text-md font-extralight tracking-wide text-paragraph/60">
                I would like to receive Assimilate communication updates,
                valuable resources and useful tips.
              </label>
            </div>
          </div>
          <div className="mt-6 flex justify-start">
            <SubmitButton
              isLoading={loading}
              name="Submit"
            />
          </div>
        </form>
      </div>
      {showCard.show && (
        <PopUpCard
          onClose={() => setShowCard({ show: false, status: "" })}
          status={showCard.status}
        />
      )}
    </div>
  );
};

export default RightSection;
