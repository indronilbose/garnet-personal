
"use client";

import { useState, ChangeEvent, useEffect, useRef, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaRegCalendarAlt } from "react-icons/fa";
import { LOGO } from "@/utils/image-imports";
import { NEXT_PUBLIC_STRAPI_API_URL } from "@/utils/api-helper";
import LazyLoadWrapper from "../LazyLoadWrapper";
import Companies from "../Hero/Companies";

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
    { code: "IN", name: "India", dialCode: "+91", minLength: 10, maxLength: 10, pattern: /^[6-9]\d{9}$/ },
    { code: "US", name: "United States", dialCode: "+1", minLength: 10, maxLength: 10, pattern: /^[2-9]\d{9}$/ },
    { code: "GB", name: "United Kingdom", dialCode: "+44", minLength: 9, maxLength: 10, pattern: /^[1-9]\d{8,9}$/ },
    { code: "AE", name: "UAE", dialCode: "+971", minLength: 8, maxLength: 9, pattern: /^[5-9]\d{7,8}$/ },
    { code: "SA", name: "Saudi Arabia", dialCode: "+966", minLength: 9, maxLength: 9, pattern: /^[1-9]\d{8}$/ },
    { code: "CA", name: "Canada", dialCode: "+1", minLength: 10, maxLength: 10, pattern: /^[2-9]\d{9}$/ },
];

const getFlagUrl = (countryCode: string) => `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`;

const validatePhoneNumber = (phone: string, countryCode: string): boolean => {
    const country = countries.find((c) => c.code === countryCode);
    if (!country) return false;
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < country.minLength || digitsOnly.length > country.maxLength) return false;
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
                return digitsOnly.replace(/(\d{3})(\d{3})(\d{0,4})/, "($1) $2-$3").trim();
            }
            break;
        default:
            if (digitsOnly.length > 5) {
                return digitsOnly.replace(/(\d{3})(\d{3})(\d{0,})/, "$1 $2 $3").trim();
            }
    }
    return digitsOnly;
};

const ErpManufacturingBanner = () => {
    const initialFormData: FormData = {
        name: "",
        companyName: "",
        email: "",
        phone: "",
        countryCode: "IN",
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
    const [minDateTime, setMinDateTime] = useState("");
    const [showCountryDropdown, setShowCountryDropdown] = useState(false);

    const countryDropdownRef = useRef<HTMLDivElement>(null);
    const dateTimeRef = useRef<HTMLInputElement>(null);
    const formRef = useRef<HTMLDivElement>(null);

    const handleScrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const selectedCountry = countries.find((country) => country.code === formData.countryCode) || countries[0];

    const validateInput = (name: string, value: string): boolean => {
        switch (name) {
            case "name": return /^[a-zA-Z\s]+$/.test(value) && value.length > 0;
            case "companyName": return value.length > 0;
            case "email": return value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            case "phone": return validatePhoneNumber(value, formData.countryCode);
            case "industry": case "turnover": case "erp": return value.length > 0;
            case "datetime":
                if (!value) return false;
                const selectedDate = new Date(value);
                const now = new Date();
                const fiveMinutesAgo = new Date(now.getTime() - 5 * 60000);
                return selectedDate > fiveMinutesAgo;
            default: return true;
        }
    };

    const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const digitsOnly = value.replace(/\D/g, "");
        const formattedValue = formatPhoneNumber(value, formData.countryCode);
        const isValid = validatePhoneNumber(digitsOnly, formData.countryCode);
        setFormErrors((prev) => ({ ...prev, phone: !isValid }));
        setFormData({ ...formData, phone: formattedValue });
    };

    const handleCountrySelect = (country: Country) => {
        const currentDigits = formData.phone.replace(/\D/g, "");
        const formattedPhone = formatPhoneNumber(currentDigits, country.code);
        setFormData({ ...formData, countryCode: country.code, phone: formattedPhone });
        const isValid = validatePhoneNumber(currentDigits, country.code);
        setFormErrors((prev) => ({ ...prev, phone: !isValid }));
        setShowCountryDropdown(false);
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const isValid = validateInput(name, value);
        setFormErrors((prev) => ({ ...prev, [name]: !isValid }));
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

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

        if (Object.values(errors).some((error) => error)) {
            setLoading(false);
            return;
        }

        try {
            const phoneDigitsOnly = formData.phone.replace(/\D/g, "");
            const fullPhoneNumber = `${selectedCountry.dialCode}${phoneDigitsOnly}`;

            const response = await fetch(`${NEXT_PUBLIC_STRAPI_API_URL}/api/erp-forms`, {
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
            });

            if (response.ok) {
                setShowCard({ show: true, status: "success" });
                setFormData(initialFormData);
            } else {
                setShowCard({ show: true, status: "error" });
            }
        } catch (error) {
            console.error(error);
            setShowCard({ show: true, status: "error" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
                setShowCountryDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        setMinDateTime(now.toISOString().slice(0, 16));
    }, []);



    const inputClass = (hasError: boolean) =>
        `w-full h-12 px-4 rounded-lg border ${hasError ? "border-red-500" : "border-gray-600"} text-white bg-gray-700 focus:outline-none focus:ring-2 ${hasError ? "focus:ring-red-500" : "focus:ring-blue-500"} focus:border-transparent text-sm placeholder:text-gray-400 transition-colors`;

    const selectClass = (hasError: boolean) =>
        `w-full h-12 px-4 pr-10 rounded-lg border ${hasError ? "border-red-500" : "border-gray-600"} text-white bg-gray-700 appearance-none focus:outline-none focus:ring-2 ${hasError ? "focus:ring-red-500" : "focus:ring-blue-500"} focus:border-transparent text-sm cursor-pointer transition-colors`;

    return (
        <section className="relative w-full min-h-screen py-16 md:py-20 lg:py-24 bg-gray-900 transition-colors duration-300">
            <header className="absolute top-0 left-0 w-full z-20 border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="w-[140px] md:w-[160px]">
                        <Link href="/">
                            <Image
                                src={`${LOGO}/assimilate-technologies-logo.svg`}
                                alt="Assimilate Technologies logo"
                                width={160}
                                height={40}
                                priority
                                className="w-full h-auto block"
                            />
                        </Link>
                    </div>
                    <div className="flex items-center gap-4">
                        {/* <ThemeToggle /> */}
                        <button
                            onClick={handleScrollToForm}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-sm hover:shadow-md"
                        >
                            Schedule Free ERP Audit
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div className="text-center lg:text-left">
                        <h1 className="text-4xl md:text-3xl lg:text-5xl font-bold text-white leading-tight mb-6 transition-colors duration-300">
                            Manufacturers Save Every Month with the Right ERP
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed transition-colors duration-300">
                            Streamline production, cut inventory costs, and scale faster with ERPNext, Microsoft Dynamics 365, or SAP Business One and trusted solutions for growing manufacturers.
                        </p>

                        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
                            <div className="text-center lg:text-left">
                                <p className="text-3xl md:text-4xl font-bold text-blue-400 mb-2 transition-colors duration-300">150+</p>
                                <p className="text-sm text-gray-400 transition-colors duration-300">Happy Clients</p>
                            </div>
                            <div className="text-center lg:text-left">
                                <p className="text-3xl md:text-4xl font-bold text-blue-400 mb-2 transition-colors duration-300">24/7</p>
                                <p className="text-sm text-gray-400 transition-colors duration-300">Support</p>
                            </div>
                            <div className="text-center lg:text-left">
                                <p className="text-3xl md:text-4xl font-bold text-blue-400 mb-2 transition-colors duration-300">80%</p>
                                <p className="text-sm text-gray-400 transition-colors duration-300">Cost Reduction</p>
                            </div>
                        </div>

                        <LazyLoadWrapper placeholderHeight="200px">
                            <Companies title="" />
                        </LazyLoadWrapper>
                    </div>

                    <div className="w-full" ref={formRef} id="erp-audit-form">
                        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-lg transition-colors duration-300">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-white mb-2 transition-colors duration-300">Book a Free Consultation</h2>
                                <p className="text-sm text-gray-400 transition-colors duration-300">Discover how much time & money you can save with a custom ERP</p>
                            </div>

                            <div className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2 transition-colors duration-300">Name *</label>
                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Your Name"
                                            className={inputClass(formErrors.name)}
                                        />
                                        {formErrors.name && <p className="text-red-500 text-xs mt-1.5">Valid name required</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="companyName" className="block text-sm font-medium text-gray-300 mb-2 transition-colors duration-300">Company Name *</label>
                                        <input
                                            id="companyName"
                                            type="text"
                                            name="companyName"
                                            value={formData.companyName}
                                            onChange={handleChange}
                                            placeholder="Company Name"
                                            className={inputClass(formErrors.companyName)}
                                        />
                                        {formErrors.companyName && <p className="text-red-500 text-xs mt-1.5">Company name required</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2 transition-colors duration-300">Work Email</label>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="your@email.com"
                                            className={inputClass(formErrors.email)}
                                        />
                                        {formErrors.email && <p className="text-red-500 text-xs mt-1.5">Valid email required</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2 transition-colors duration-300">Phone / WhatsApp *</label>
                                        <div className="flex gap-2">
                                            <div className="relative flex-shrink-0" ref={countryDropdownRef}>
                                                <button
                                                    type="button"
                                                    aria-label="Select Country"
                                                    onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                                                    className="flex items-center justify-between h-12 px-3 rounded-lg border border-gray-600 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[100px] hover:border-gray-500 transition-colors"
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <Image src={getFlagUrl(selectedCountry.code)} alt={selectedCountry.name} width={20} height={14} className="w-5 h-3.5 object-cover rounded-sm" />
                                                        <span className="text-sm font-medium">{selectedCountry.dialCode}</span>
                                                    </div>
                                                    <svg className={`w-3.5 h-3.5 text-gray-500 transition-transform ${showCountryDropdown ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </button>

                                                {showCountryDropdown && (
                                                    <div className="absolute top-full left-0 mt-2 w-64 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto">
                                                        {countries.map((country) => (
                                                            <button
                                                                key={country.code}
                                                                type="button"
                                                                onClick={() => handleCountrySelect(country)}
                                                                className={`flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-gray-700 transition-colors ${country.code === formData.countryCode ? "bg-blue-900/20 text-blue-400" : "text-white"}`}
                                                            >
                                                                <Image src={getFlagUrl(country.code)} alt={country.name} width={24} height={16} className="w-6 h-4 object-cover rounded-sm flex-shrink-0" />
                                                                <span className="text-sm font-medium w-12 flex-shrink-0">{country.dialCode}</span>
                                                                <span className="text-sm flex-1 truncate">{country.name}</span>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex-1">
                                                <input
                                                    id="phone"
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handlePhoneChange}
                                                    placeholder={selectedCountry.code === "IN" ? "98765 43210" : "(555) 123-4567"}
                                                    className={inputClass(formErrors.phone)}
                                                />
                                            </div>
                                        </div>
                                        {formErrors.phone && (
                                            <p className="text-red-500 text-xs mt-1.5">
                                                Valid {selectedCountry.name} phone required
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="industry" className="block text-sm font-medium text-gray-300 mb-2 transition-colors duration-300">Industry *</label>
                                        <div className="relative">
                                            <select
                                                id="industry"
                                                name="industry"
                                                value={formData.industry}
                                                onChange={handleChange}
                                                className={selectClass(formErrors.industry)}
                                                aria-label="Select Industry"
                                            >
                                                <option value="">Select Industry</option>
                                                <option value="Manufacturing">Manufacturing</option>
                                                <option value="Retail">Retail</option>
                                                <option value="Trading">Trading</option>
                                                <option value="Imports/Exports">Imports/Exports</option>
                                                <option value="Logistic">Logistic</option>
                                                <option value="Consulting">Consulting</option>
                                                <option value="IT">Information Technology</option>
                                                <option value="Real Estate">Real Estate</option>
                                            </select>
                                            <svg className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                        {formErrors.industry && <p className="text-red-500 text-xs mt-1.5">Industry required</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="turnover" className="block text-sm font-medium text-gray-300 mb-2 transition-colors duration-300">Turnover Range *</label>
                                        <div className="relative">
                                            <select
                                                id="turnover"
                                                name="turnover"
                                                value={formData.turnover}
                                                onChange={handleChange}
                                                className={selectClass(formErrors.turnover)}
                                                aria-label="Select Turnover Range"
                                            >
                                                <option value="">Select Range</option>
                                                <option value="Range 0-1Cr">0 - 1 Cr</option>
                                                <option value="Range 1Cr-10Cr">1 Cr - 10 Cr</option>
                                                <option value="Range 10Cr+">10 Cr+</option>
                                            </select>
                                            <svg className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                        {formErrors.turnover && <p className="text-red-500 text-xs mt-1.5">Turnover required</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="erp" className="block text-sm font-medium text-gray-300 mb-2 transition-colors duration-300">Current ERP *</label>
                                        <div className="relative">
                                            <select
                                                id="erp"
                                                name="erp"
                                                value={formData.erp}
                                                onChange={handleChange}
                                                className={selectClass(formErrors.erp)}
                                                aria-label="Select Current ERP"
                                            >
                                                <option value="">Select ERP</option>
                                                <option value="ERP Next">ERP Next</option>
                                                <option value="Microsoft Dynamics">Microsoft Dynamics</option>
                                                <option value="Oracle">Oracle</option>
                                                <option value="SAP">SAP</option>
                                                <option value="Custom">Custom</option>
                                                <option value="None">None</option>
                                            </select>
                                            <svg className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                        {formErrors.erp && <p className="text-red-500 text-xs mt-1.5">ERP selection required</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="datetime" className="block text-sm font-medium text-gray-300 mb-2 transition-colors duration-300">Available Date & Time *</label>
                                        <div className="relative">
                                            <input
                                                id="datetime"
                                                ref={dateTimeRef}
                                                type="datetime-local"
                                                name="datetime"
                                                min={minDateTime}
                                                value={formData.datetime}
                                                onChange={handleChange}
                                                onFocus={() => {
                                                    const now = new Date();
                                                    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
                                                    setMinDateTime(now.toISOString().slice(0, 16));
                                                }}
                                                onClick={() => {
                                                    const now = new Date();
                                                    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
                                                    setMinDateTime(now.toISOString().slice(0, 16));
                                                }}
                                                className={`${inputClass(formErrors.datetime)} [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute`}
                                                aria-label="Select Date and Time"
                                            />
                                            <FaRegCalendarAlt
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 cursor-pointer hover:text-blue-600 transition-colors"
                                                onClick={() => dateTimeRef.current?.showPicker()}
                                            />
                                        </div>
                                        {formErrors.datetime && <p className="text-red-500 text-xs mt-1.5">Date & time required</p>}
                                    </div>
                                </div>

                                <div className="pt-3">
                                    <button
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        className={`w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-base transition-all shadow-sm hover:shadow-md ${loading ? "cursor-not-allowed opacity-70" : ""}`}
                                    >
                                        {loading ? (
                                            <div className="flex items-center justify-center gap-2">
                                                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                <span>Submitting...</span>
                                            </div>
                                        ) : (
                                            " Book a Free Consultation"
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showCard.show && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl transition-colors duration-300">
                        {showCard.status === "success" ? (
                            <>
                                <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                                <p className="text-gray-300 mb-6">Your consultation has been booked successfully. We&apos;ll contact you soon.</p>
                            </>
                        ) : (
                            <>
                                <div className="w-16 h-16 bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Oops!</h3>
                                <p className="text-gray-300 mb-6">Something went wrong. Please try again.</p>
                            </>
                        )}
                        <button
                            onClick={() => setShowCard({ show: false, status: "" })}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all shadow-sm hover:shadow-md"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default ErpManufacturingBanner;