"use client";

import { useState, ChangeEvent, FormEvent, useEffect, useRef } from "react";
import Image from "next/image";
import { FaCalendarAlt, FaRegCalendarAlt, FaChevronDown } from "react-icons/fa";
import bgimage from "../../../public/erp-manufacturing/erpfrombgimage.png";
import { Clock } from "lucide-react";

import { NEXT_PUBLIC_STRAPI_API_URL } from "@/utils/api-helper";
import Loader from "../../../../public/images/loader/loader.svg";
import { LOADER } from "@/utils/image-imports";
import PopUpCard from "../PopupCard/PopUpCard";

interface FormData {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  countryCode: string;
  industry: string;
  turnover: string;
  erp: string;
  datetime: string;
}

interface FormErrors {
  name: boolean;
  companyName: boolean;
  email: boolean;
  phone: boolean;
  industry: boolean;
  turnover: boolean;
  erp: boolean;
  datetime: boolean;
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


const getFlagUrl = (countryCode: string) => {
  return `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`;
};


const validatePhoneNumber = (phone: string, countryCode: string): boolean => {
  const country = countries.find((c) => c.code === countryCode);
  if (!country) return false;

  const digitsOnly = phone.replace(/\D/g, "");


  if (
    digitsOnly.length < country.minLength ||
    digitsOnly.length > country.maxLength
  ) {
    return false;
  }


  return country.pattern.test(digitsOnly);
};


const formatPhoneNumber = (phone: string, countryCode: string): string => {
  const digitsOnly = phone.replace(/\D/g, "");
  const country = countries.find((c) => c.code === countryCode);

  if (!country) return digitsOnly;

  switch (country.code) {
    case "IN":
    
      if (digitsOnly.length >= 5 && digitsOnly.length <= 10) {
        return digitsOnly.replace(/(\d{5})(\d{0,5})/, "$1 $2").trim();
      }
      break;
    case "US":
    case "CA":
   
      if (digitsOnly.length >= 3 && digitsOnly.length <= 10) {
        return digitsOnly
          .replace(/(\d{3})(\d{3})(\d{0,4})/, "($1) $2-$3")
          .trim();
      }
      break;
    case "GB":
   
      if (digitsOnly.length >= 4 && digitsOnly.length <= 10) {
        return digitsOnly.replace(/(\d{4})(\d{3})(\d{0,3})/, "$1 $2 $3").trim();
      }
      break;
    default:
     
      if (digitsOnly.length > 5) {
        return digitsOnly.replace(/(\d{3})(\d{3})(\d{0,})/, "$1 $2 $3").trim();
      }
  }

  return digitsOnly;
};

export default function ErpForm() {
  const initialFormData: FormData = {
    name: "",
    companyName: "",
    email: "",
    phone: "",
    countryCode: "IN", // Default to India
    industry: "",
    turnover: "",
    erp: "",
    datetime: "",
  };

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showCard, setShowCard] = useState({ show: false, status: "" });
  const [formErrors, setFormErrors] = useState<FormErrors>({
    name: false,
    companyName: false,
    email: false,
    phone: false,
    industry: false,
    turnover: false,
    erp: false,
    datetime: false,
  });
  const [loading, setLoading] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  const selectedCountry =
    countries.find((country) => country.code === formData.countryCode) ||
    countries[0];

  const validateInput = (name: string, value: string): boolean => {
    switch (name) {
      case "name":
        return /^[a-zA-Z\s]+$/.test(value) && value.length > 0;
      case "companyName":
        return value.length > 0;
      case "email":
        return value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      case "phone":
        return validatePhoneNumber(value, formData.countryCode);
      case "industry":
        return value.length > 0;
      case "turnover":
        return value.length > 0;
      case "erp":
        return value.length > 0;
      case "datetime":
        return value.length > 0;
      default:
        return true;
    }
  };

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Remove all non-digit characters for validation
    const digitsOnly = value.replace(/\D/g, "");

    // Format the phone number based on country
    const formattedValue = formatPhoneNumber(value, formData.countryCode);

    const isValid = validatePhoneNumber(digitsOnly, formData.countryCode);

    setFormErrors((prevErrors) => ({
      ...prevErrors,
      phone: !isValid,
    }));

    setFormData({
      ...formData,
      phone: formattedValue,
    });
  };

  const handleCountrySelect = (country: Country) => {
    // When country changes, re-validate the phone number
    const currentDigits = formData.phone.replace(/\D/g, "");
    const formattedPhone = formatPhoneNumber(currentDigits, country.code);

    setFormData({
      ...formData,
      countryCode: country.code,
      phone: formattedPhone,
    });

    // Re-validate phone for new country
    const isValid = validatePhoneNumber(currentDigits, country.code);
    setFormErrors((prevErrors) => ({
      ...prevErrors,
      phone: !isValid,
    }));

    setShowCountryDropdown(false);
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const isValid = validateInput(name, value);
    setFormErrors((prevErrors) => ({
      ...prevErrors,
      [name]: !isValid,
    }));

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validate all fields
    const errors = {
      name: !validateInput("name", formData.name),
      companyName: !validateInput("companyName", formData.companyName),
      email: !validateInput("email", formData.email),
      phone: !validateInput("phone", formData.phone),
      industry: !validateInput("industry", formData.industry),
      turnover: !validateInput("turnover", formData.turnover),
      erp: !validateInput("erp", formData.erp),
      datetime: !validateInput("datetime", formData.datetime),
    };

    setFormErrors(errors);

    // Check if any errors exist
    if (Object.values(errors).some((error) => error)) {
      setLoading(false);
      return;
    }

    try {
      // Remove formatting from phone number before sending
      const phoneDigitsOnly = formData.phone.replace(/\D/g, "");
      const fullPhoneNumber = `${selectedCountry.dialCode}${phoneDigitsOnly}`;

      const response = await fetch(
        `${NEXT_PUBLIC_STRAPI_API_URL}/api/erp-forms`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: {
              name: formData.name,
              companyName: formData.companyName,
              email: formData.email || null,
              phone: fullPhoneNumber,
              countryCode: formData.countryCode,
              industry: formData.industry,
              turnover: formData.turnover,
              erp: formData.erp,
              datetime: formData.datetime,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit ERP form");
      }

      const result = await response.json();
      console.log("ERP form submitted:", result);
      setShowCard({ show: true, status: "success" });
      setFormData(initialFormData);
    } catch (error) {
      console.error("Error submitting ERP form:", error);
      setShowCard({ show: true, status: "error" });
    } finally {
      setLoading(false);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(event.target as Node)
      ) {
        setShowCountryDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (showCard.show) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [showCard]);

  const inputClass = (hasError: boolean) =>
    `w-full h-[45px] px-3 rounded-md border ${
      hasError ? "border-red-500" : "border-gray-300"
    } text-black focus:outline-none focus:ring-2 ${
      hasError ? "focus:ring-red-500" : "focus:ring-blue-500"
    } focus:border-transparent text-sm`;

  const selectClass = (hasError: boolean) =>
    `w-full h-[45px] px-3 pr-10 rounded-md border ${
      hasError ? "border-red-500" : "border-gray-300"
    } text-black appearance-none focus:outline-none focus:ring-2 ${
      hasError ? "focus:ring-red-500" : "focus:ring-blue-500"
    } focus:border-transparent text-sm`;

  return (
    <section
      id="contact-us"
      className="relative w-full min-h-screen md:h-full flex items-center justify-center text-white"
      style={{
        backgroundImage: `url(${bgimage.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16, 40, 155, 0.85) 0%, rgba(16, 31, 101, 0.85) 50.3%, rgba(12, 26, 94, 0.85) 100%)",
        }}
      ></div>

      <div className="relative z-10 w-full max-w-3xl px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-2 mt-4 md:mt-0">
          Stop Losing Time & Money in Manual Processes — See ERP in Action
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4"
        >
          {/* Name Field */}
          <div>
            <label className="block text-sm mb-1">Name*</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Please Type Your Name"
              className={inputClass(formErrors.name)}
              required
            />
            {formErrors.name && (
              <p className="text-red-500 text-xs mt-1">
                Please enter a valid name
              </p>
            )}
          </div>

          {/* Company Name Field */}
          <div>
            <label className="block text-sm mb-1">Company Name*</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Please Type Your Company Name"
              className={inputClass(formErrors.companyName)}
              required
            />
            {formErrors.companyName && (
              <p className="text-red-500 text-xs mt-1">
                Company name is required
              </p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm mb-1">Work Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Please Type Your Email"
              className={inputClass(formErrors.email)}
            />
            {formErrors.email && (
              <p className="text-red-500 text-xs mt-1">
                Please enter a valid email
              </p>
            )}
          </div>

          {/* Phone Field with Country Code */}
          <div>
            <label className="block text-sm mb-1">
              Phone / WhatsApp Number*
            </label>
            <div className="flex gap-2">
              {/* Country Code Selector */}
              <div className="relative flex-shrink-0" ref={countryDropdownRef}>
                <button
                  type="button"
                  onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                  className="flex items-center justify-between h-[45px] px-3 rounded-md border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[100px]"
                >
                  <div className="flex items-center gap-2">
                    <Image
                      src={getFlagUrl(selectedCountry.code)}
                      alt={selectedCountry.name}
                      width={20}
                      height={15}
                      className="w-5 h-3.5 object-cover rounded-sm"
                    />
                    <span className="text-sm font-medium">
                      {selectedCountry.dialCode}
                    </span>
                  </div>
                  <FaChevronDown
                    className={`w-3 h-3 text-gray-500 transition-transform ${
                      showCountryDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Country Dropdown */}
                {showCountryDropdown && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-300 rounded-md shadow-lg z-20 max-h-60 overflow-y-auto">
                    {countries.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => handleCountrySelect(country)}
                        className={`flex items-center gap-3 w-full px-3 py-2 text-left hover:bg-gray-100 ${
                          country.code === formData.countryCode
                            ? "bg-blue-50 text-blue-600"
                            : "text-black"
                        }`}
                      >
                        <Image
                          src={getFlagUrl(country.code)}
                          alt={country.name}
                          width={24}
                          height={18}
                          className="w-6 h-4.5 object-cover rounded-sm flex-shrink-0"
                        />
                        <span className="text-sm font-medium w-12 flex-shrink-0">
                          {country.dialCode}
                        </span>
                        <span className="text-sm flex-1 truncate">
                          {country.name}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>


              <div className="flex-1">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  placeholder={
                    selectedCountry.code === "IN"
                      ? "98765 43210"
                      : selectedCountry.code === "US"
                      ? "(555) 123-4567"
                      : "Phone number"
                  }
                  className={`w-full h-[45px] px-3 rounded-md border ${
                    formErrors.phone ? "border-red-500" : "border-gray-300"
                  } text-black focus:outline-none focus:ring-2 ${
                    formErrors.phone
                      ? "focus:ring-red-500"
                      : "focus:ring-blue-500"
                  } focus:border-transparent text-sm`}
                  required
                />
              </div>
            </div>
            {formErrors.phone ? (
              <p className="text-red-500 text-xs mt-1">
                Please enter a valid {selectedCountry.name} phone number (
                {selectedCountry.minLength}-{selectedCountry.maxLength} digits)
              </p>
            ) : (
              <p className="text-gray-300 text-xs mt-1">
                Format: {selectedCountry.dialCode}{" "}
                {selectedCountry.code === "IN"
                  ? "XXXXX XXXXX"
                  : selectedCountry.code === "US"
                  ? "(XXX) XXX-XXXX"
                  : "phone number"}
              </p>
            )}
          </div>

          {/* Industry Field */}
          <div>
            <label className="block text-sm mb-1">Industry*</label>
            <div className="relative">
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className={selectClass(formErrors.industry)}
                required
              >
                <option value="">Please Select Industry</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Retail">Retail</option>
                <option value="Trading">Trading</option>
                <option value="Imports/Exports">Imports/Exports</option>
                <option value="Logistic">Logistic</option>
                <option value="Consulting">Consulting</option>
                <option value="Distributorship">Distributorship</option>
                <option value="Transport">Transport</option>
                <option value="Service Provider">Service Provider</option>
                <option value="Retailer">Retailer</option>
                <option value="Wholesaler">Wholesaler</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Construction">Construction</option>
                <option value="Information Technology">
                  Information Technology
                </option>
                <option value="Trainer/Coaches">Trainer/Coaches</option>
                <option value="Education Institute">Education Institute</option>
                <option value="Insurance">Insurance</option>
              </select>

              <span className="absolute right-8 top-1/2 -translate-y-1/2 h-4 w-px bg-gray-300"></span>

              <svg
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
            {formErrors.industry && (
              <p className="text-red-500 text-xs mt-1">
                Please select an industry
              </p>
            )}
          </div>

          {/* Turnover Field */}
          <div>
            <label className="block text-sm mb-1">Turnover Range*</label>
            <div className="relative">
              <select
                name="turnover"
                value={formData.turnover}
                onChange={handleChange}
                className={selectClass(formErrors.turnover)}
                required
              >
                <option value="">Please Select Range</option>
                <option value="Range 0-1Cr">0 - 1 Cr</option>
                <option value="Range 1Cr-10Cr">1 Cr - 10 Cr</option>
                <option value="Range 10Cr+">10 Cr+</option>
              </select>

              <span className="absolute right-8 top-1/2 -translate-y-1/2 h-4 w-px bg-gray-300"></span>

              <svg
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
            {formErrors.turnover && (
              <p className="text-red-500 text-xs mt-1">
                Please select a turnover range
              </p>
            )}
          </div>

          {/* ERP Field */}
          <div>
            <label className="block text-sm mb-1">Current ERP*</label>
            <div className="relative">
              <select
                name="erp"
                value={formData.erp}
                onChange={handleChange}
                className={selectClass(formErrors.erp)}
                required
              >
                <option value="">Please Select ERP</option>
                <option value="ERP Next">ERP Next</option>
                   <option value="Microsoft Dynamics 365 Business Central">
                  Microsoft Dynamics 365 Business Central
                </option>
                <option value="LS Retail">LS Retail</option>

             
                <option value="Microsoft Dynamics 365 Finance Operation">
                  Microsoft Dynamics 365 Finance Operation
                </option>

                <option value="Oracle">Oracle</option>
                <option value="SAP">SAP</option>

                <option value="Custom">Custom</option>
              </select>

              <span className="absolute right-8 top-1/2 -translate-y-1/2 h-4 w-px bg-gray-300"></span>

              <svg
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
            {formErrors.erp && (
              <p className="text-red-500 text-xs mt-1">Please select an ERP</p>
            )}
          </div>

          {/* Date & Time Field */}
          <div>
            <label className="block text-sm mb-1">Available Date & Time*</label>
            <div className="relative">
              <input
                type="datetime-local"
                name="datetime"
                value={formData.datetime}
                onChange={handleChange}
                className={`w-full h-[45px] px-3 pr-10 rounded-md border ${
                  formErrors.datetime ? "border-red-500" : "border-gray-300"
                } text-black focus:outline-none focus:ring-2 ${
                  formErrors.datetime
                    ? "focus:ring-red-500"
                    : "focus:ring-blue-500"
                } focus:border-transparent text-sm [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute`}
                required
              />

              <span className="absolute right-8 top-1/2 -translate-y-1/2 h-4 w-px bg-gray-300"></span>

              <FaRegCalendarAlt
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 cursor-pointer"
                onClick={() =>
                  document
                    .querySelector<HTMLInputElement>('input[name="datetime"]')
                    ?.showPicker?.()
                }
              />
            </div>
            {formErrors.datetime && (
              <p className="text-red-500 text-xs mt-1">
                Please select a date and time
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="col-span-1 md:col-span-2 flex justify-center mt-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-[180px] h-[45px] bg-white text-black hover:bg-gray-100 transition rounded-full font-medium text-sm flex items-center justify-center ${
                loading ? "cursor-not-allowed opacity-70" : ""
              }`}
            >
              {loading ? (
                <Image
                  className="h-5 w-5 mx-auto"
                  src={`${LOADER}/loader.svg`}
                  alt="loader"
                  width={20}
                  height={20}
                />
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </form>
      </div>


      {showCard.show && (
        <PopUpCard
          onClose={() => setShowCard({ show: false, status: "" })}
          status={showCard.status}
        />
      )}
    </section>
  );
}
