"use client";
import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import PopUpCard from "@/components/PopupCard/PopUpCard";
import { NEXT_PUBLIC_STRAPI_API_URL } from "@/utils/api-helper";
import Image from "next/image";
import { LOADER } from "@/utils/image-imports";
import { X } from "lucide-react";
import { countries, validatePhoneNumber, getFlagUrl } from "@/utils/countries";

interface FormData {
    fullName: string;
    companyName: string;
    email: string;
    phoneNumber: string;
    countryCode: string;
    message: string;
}



interface SolutionsPopupFormProps {
    onClose: () => void;
    onSuccess: () => void;
}

const SolutionsPopupForm: React.FC<SolutionsPopupFormProps> = ({ onClose, onSuccess }) => {
    const initialFormData = {
        fullName: "",
        companyName: "",
        email: "",
        phoneNumber: "",
        countryCode: "IN",
        message: "",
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
        const fullPhone = `${selectedCountry?.dialCode
            }${formData.phoneNumber.replace(/\D/g, "")}`;

        setFormErrors(errors);

        if (Object.values(errors).some((error) => error)) {
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                `${NEXT_PUBLIC_STRAPI_API_URL}/api/solutions-forms`,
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
                            // subscribe: formData.subscribe || "",
                            subject: "Solutions Page Inquiry",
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

            setTimeout(() => {
                setShowCard({ show: false, status: "" });
                onSuccess();
            }, 2000);
        } catch (error) {
            console.error("Error submitting consultation:", error);
            setShowCard({ show: true, status: "error" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    const inputClass = (hasError: boolean) =>
        `mt-1 p-2 w-full rounded-md bg-transparent font-extralight text-white border ${hasError ? "border-red-500" : "border-white"
        } focus:outline-none focus:ring-1 ${hasError ? "focus:ring-red-500" : "focus:ring-blue-500"
        } placeholder:text-paragraph/40 placeholder:text-xs placeholder:font-extralight placeholder:tracking-wide text-sm`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-dark rounded-lg shadow-2xl">
                {/* <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-white hover:text-gray-300 transition-colors z-10"
                >
                    <X className="w-5 h-5" />
                </button> */}

                <div className="px-6 py-8">
                    <h2 className="text-xl md:text-2xl font-normal text-white mb-6">
                        Enquire About Our Solutions
                    </h2>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-extralight text-paragraph/80 tracking-wide mb-1">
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
                                <label className="block text-xs font-extralight text-paragraph/80 tracking-wide mb-1">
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
                                <label className="block text-xs font-extralight text-paragraph/80 tracking-wide mb-1">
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
                                <label className="block text-xs font-extralight text-paragraph/80 tracking-wide mb-1">
                                    Phone Number
                                </label>
                                <div className="relative country-dropdown-container">
                                    <div className="flex items-center">
                                        <button
                                            type="button"
                                            onClick={() => setShowCountryDropdown((prev) => !prev)}
                                            className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center gap-1 z-10 hover:opacity-80 transition-opacity"
                                        >
                                            <Image
                                                src={getFlagUrl(formData.countryCode)}
                                                alt="flag"
                                                width={18}
                                                height={13}
                                                className="rounded-sm object-cover flex-shrink-0"
                                            />
                                            <span className="font-light text-xs text-white whitespace-nowrap">
                                                {
                                                    countries.find((c) => c.code === formData.countryCode)
                                                        ?.dialCode
                                                }
                                            </span>
                                            <svg
                                                className="w-2.5 h-2.5 text-white flex-shrink-0"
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
                                            className={`${inputClass(formErrors.phoneNumber)} pl-16`}
                                            required
                                        />
                                    </div>

                                    {showCountryDropdown && (
                                        <div className="absolute z-50 mt-1 left-0 right-0 bg-dark border border-white/20 rounded-lg shadow-2xl max-h-48 overflow-y-auto">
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
                                                    className={`flex items-center gap-2 px-3 py-2 w-full text-left hover:bg-white/5 transition-colors ${formData.countryCode === country.code
                                                        ? "bg-white/10 border-l-2 border-blue-500"
                                                        : ""
                                                        }`}
                                                >
                                                    <Image
                                                        src={getFlagUrl(country.code)}
                                                        alt={country.name}
                                                        width={18}
                                                        height={12}
                                                        className="rounded-sm object-cover flex-shrink-0"
                                                    />
                                                    <span className="text-white font-medium text-xs flex-shrink-0 min-w-[40px]">
                                                        {country.dialCode}
                                                    </span>
                                                    <span className="text-paragraph/80 text-xs truncate">
                                                        {country.name}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {formErrors.phoneNumber && formData.phoneNumber.length > 0 && (
                                    <p className="text-red-500 text-[10px] mt-1 font-light">
                                        Invalid{" "}
                                        {countries.find((c) => c.code === formData.countryCode)?.name}{" "}
                                        phone number
                                    </p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-xs font-extralight text-paragraph/80 tracking-wide mb-1">
                                    Your Message
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Enter your message"
                                    className="mt-1 p-2 w-full rounded-md bg-transparent text-paragraph/60 border border-white focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none placeholder:text-paragraph/40 placeholder:text-xs placeholder:font-extralight placeholder:tracking-wide font-extralight text-sm"
                                    rows={3}
                                ></textarea>
                            </div>
                        </div>
                        <div className="mt-6">
                            <button
                                type="submit"
                                disabled={loading}
                                className={`relative w-full md:w-[120px] text-xs py-2.5 px-4 bg-white text-submit-button font-semibold rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:ring-opacity-50 transition-all ${loading ? "cursor-not-allowed opacity-70" : "hover:bg-gray-100"
                                    }`}
                            >
                                {loading ? (
                                    <Image
                                        className="h-4 w-4 mx-auto"
                                        src={`${LOADER}/loader.svg`}
                                        alt="loader"
                                        width={16}
                                        height={16}
                                    />
                                ) : (
                                    "SUBMIT"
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
            </div>
        </div>
    );
};

export default SolutionsPopupForm;
