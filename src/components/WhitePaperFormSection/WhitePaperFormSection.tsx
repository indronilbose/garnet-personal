"use client";

import React, { useState, ChangeEvent, FormEvent, useEffect, useRef } from "react";
import Container from "../Container/Container";

import { SubmitButton } from "@/components/buttons/SubmitButton";
import { cn } from "@/lib/utils";
import { countries, getFlagUrl } from "@/utils/countries";
import Image from "next/image";
import { Suspense } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// --- Types ---

interface FormValues {
  firstName: string;
  lastName: string;
  workEmail: string;
  companyName: string;
  designation: string;
  purpose: string;
  country: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  workEmail?: string;
  companyName?: string;
  designation?: string;
  purpose?: string;
  country?: string;
}

// --- Validation ---

// More robust email regex to handle valid domain formats
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const PUBLIC_EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "yahoo.co.in",
  "yahoo.co.uk",
  "hotmail.com",
  "hotmail.co.uk",
  "outlook.com",
  "aol.com",
  "icloud.com",
  "protonmail.com",
  "proton.me",
  "mail.com",
  "zoho.com",
  "yandex.com",
  "live.com",
  "msn.com",
  "me.com",
  "mac.com",
];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.firstName.trim()) errors.firstName = "First name is required.";
  if (!values.lastName.trim()) errors.lastName = "Last name is required.";

  const workEmail = values.workEmail.trim();
  if (!workEmail) {
    errors.workEmail = "Work email is required.";
  } else if (!emailRegex.test(workEmail)) {
    errors.workEmail = "Please enter a valid email address.";
  } else {
    const domain = workEmail.split("@")[1]?.toLowerCase();
    if (domain) {
      const isPublicDomain = PUBLIC_EMAIL_DOMAINS.some(
        (publicDomain) => domain === publicDomain || domain.endsWith(`.${publicDomain}`)
      );
      if (isPublicDomain) {
        errors.workEmail = "Please provide a professional, organization-based email address.";
      }
    }
  }

  if (!values.companyName.trim()) errors.companyName = "Company name is required.";
  if (!values.designation) errors.designation = "Please select your designation.";
  if (!values.country) errors.country = "Please select your country.";

  if (!values.purpose.trim()) {
    errors.purpose = "Please describe the purpose.";
  } else if (values.purpose.trim().length < 10) {
    errors.purpose = "Please provide a bit more detail (at least 10 characters).";
  }

  return errors;
}

// --- Sub-components ---

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

const Field = ({ id, label, error, children }: FieldProps) => (
  <div className="flex flex-col gap-2 w-full">
    <label
      htmlFor={id}
      className="text-[12px] font-medium leading-[18px] tracking-normal text-[#1A1A1A] font-sans"
    >
      {label}
    </label>
    {children}
    {error && (
      <p
        className="text-[11px] text-[#ED1B24] mt-0.5 font-sans"
        role="alert"
      >
        {error}
      </p>
    )}
  </div>
);

const inputClass =
  "w-full h-[56px] px-4 bg-white border border-[#E5E5E5] rounded-[12px] text-[16px] font-normal leading-[24px] tracking-normal text-[#040404] placeholder:font-normal placeholder:text-[16px] placeholder:leading-[24px] placeholder:tracking-normal placeholder:text-[#737373] font-sans outline-none focus:border-[#ED1B24] focus:ring-1 focus:ring-[#ED1B24] transition-colors duration-200 appearance-none";

const inputStyle = {};

// --- Main Component ---

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const INITIAL_VALUES: FormValues = {
  firstName: "",
  lastName: "",
  workEmail: "",
  companyName: "",
  designation: "",
  purpose: "",
  country: "",
};

interface WhitePaperFormContentProps {
  pdfUrl?: string;
  whitepaperTitle?: string;
}

const WhitePaperFormContent = ({ pdfUrl, whitepaperTitle }: WhitePaperFormContentProps) => {

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    
    if (name === "workEmail") {
      const email = value.trim();
      let emailError: string | undefined = undefined;
      
      if (!email) {
        emailError = "Work email is required.";
      } else if (!emailRegex.test(email)) {
        emailError = "Please enter a valid email address.";
      } else {
        const domain = email.split("@")[1]?.toLowerCase();
        if (domain) {
          const isPublicDomain = PUBLIC_EMAIL_DOMAINS.some(
            (publicDomain) => domain === publicDomain || domain.endsWith(`.${publicDomain}`)
          );
          if (isPublicDomain) {
            emailError = "Please provide a professional, organization-based email address.";
          }
        }
      }
      
      setErrors((prev) => ({ ...prev, workEmail: emailError }));
    } else if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus("idle");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");
    const payload = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      workEmail: values.workEmail.trim(),
      companyName: values.companyName.trim(),
      designation: values.designation,
      purpose: values.purpose.trim(),
      country: values.country,
    };



    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://cms-node-service.assimilate.co.in";
      const response = await fetch(`${apiUrl}/api/v1/garnet/whitepaper-download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`Server responded with ${response.status}`);

      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || "Submission failed");
      }

      setStatus("success");

      // Trigger download using the CMS pdf URL passed via props
      if (pdfUrl) {
        // Create a clean filename from the title, or fallback to a default
        let fileName = "Garnet_Whitepaper.pdf";
        if (whitepaperTitle) {
           const safeTitle = whitepaperTitle.replace(/[^a-zA-Z0-9-_\s]/g, "").trim().replace(/\s+/g, "_");
           fileName = `${safeTitle}.pdf`;
        }

        try {
          if (pdfUrl.startsWith("http")) {
            // Fetch as blob to force download for cross-origin URLs
            const pdfResponse = await fetch(pdfUrl);
            if (!pdfResponse.ok) throw new Error("Failed to fetch PDF");
            
            const blob = await pdfResponse.blob();
            const blobUrl = window.URL.createObjectURL(blob);
            
            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
          } else {
            // Local fallback
            const link = document.createElement("a");
            link.href = pdfUrl;
            link.download = fileName;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }
        } catch (downloadErr) {
          console.error("PDF download failed via blob, falling back to open:", downloadErr);
          // Fallback to opening in a new tab if CORS prevents the blob fetch
          window.open(pdfUrl, "_blank", "noopener,noreferrer");
        }
      }
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("error");
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <section id="whitepaper-form" className="bg-white lg:-mt-10 relative z-10">
      <Container withGrid pt pb className="relative px-2 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 px-4 md:px-20">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col gap-[36px]">
            <h2 className="text-[#040404] font-medium text-[40px] leading-none tracking-[-0.05em] capitalize align-middle font-sans">
              Elevate Payment Security with Adaptive Automation.
            </h2>
            <p className="text-[#6F6F6F] font-normal text-[16px] leading-[26px] tracking-[-0.05em] capitalize align-middle font-sans">
              Get the whitepaper for a framework, directives, and roadmap to secure payment flows across identity, tokenization, APIs, fraud intelligence, device trust, and third-party risk.
            </p>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-6">
            {status === "success" ? (
              <div className="bg-green-50 border border-green-200 rounded-[12px] p-8 text-center">
                <h3 className="text-green-800 text-[18px] font-medium mb-2">Thank you!</h3>
                <p className="text-green-700 text-[14px]">Your request has been received. The whitepaper will be sent to your email shortly.</p>
                <button
                  onClick={handleReset}
                  className="mt-4 text-[14px] text-green-800 underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                {status === "error" && (
                  <div className="rounded-[8px] bg-red-50 border border-[#ED1B24]/30 px-6 py-4 flex items-start gap-3">
                    <svg className="shrink-0 mt-0.5 text-[#ED1B24]" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <p className="text-[15px] font-medium text-[#040404] font-sans">Something went wrong.</p>
                      <p className="text-[13px] text-[#6F6F6F] mt-0.5 font-sans">Please try again.</p>
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field id="firstName" label="First Name" error={errors.firstName}>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="Enter Name"
                      value={values.firstName}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={`${inputClass} ${errors.firstName ? "border-[#ED1B24]" : ""}`}
                      style={inputStyle}
                    />
                  </Field>
                  <Field id="lastName" label="Last Name" error={errors.lastName}>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Enter Last Name"
                      value={values.lastName}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className={`${inputClass} ${errors.lastName ? "border-[#ED1B24]" : ""}`}
                      style={inputStyle}
                    />
                  </Field>
                </div>

                <Field id="workEmail" label="Work Email" error={errors.workEmail}>
                  <input
                    id="workEmail"
                    name="workEmail"
                    type="email"
                    placeholder="Enter Work Email"
                    value={values.workEmail}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`${inputClass} ${errors.workEmail ? "border-[#ED1B24]" : ""}`}
                    style={inputStyle}
                  />
                </Field>

                <Field id="companyName" label="Company Name" error={errors.companyName}>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    placeholder="Enter Company Name"
                    value={values.companyName}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`${inputClass} ${errors.companyName ? "border-[#ED1B24]" : ""}`}
                    style={inputStyle}
                  />
                </Field>

                <Field id="designation" label="Designation" error={errors.designation}>
                  <Select
                    onValueChange={(value) => {
                      setValues((prev) => ({ ...prev, designation: value }));
                      if (errors.designation) {
                        setErrors((prev) => ({ ...prev, designation: undefined }));
                      }
                    }}
                    value={values.designation}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger
                      id="designation"
                      className={cn(inputClass, errors.designation ? "border-[#ED1B24]" : "")}
                      style={inputStyle}
                    >
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manager">Manager</SelectItem>
                      <SelectItem value="director">Director</SelectItem>
                      <SelectItem value="executive">Executive</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>

                <Field id="purpose" label="Purpose" error={errors.purpose}>
                  <textarea
                    id="purpose"
                    name="purpose"
                    rows={4}
                    placeholder="Write here"
                    value={values.purpose}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-4 bg-white border border-[#E5E5E5] rounded-[12px] text-[16px] font-normal leading-[24px] tracking-normal text-[#040404] placeholder:font-normal placeholder:text-[16px] placeholder:leading-[24px] placeholder:tracking-normal placeholder:text-[#737373] font-sans outline-none focus:border-[#ED1B24] focus:ring-1 focus:ring-[#ED1B24] transition-colors duration-200 resize-none ${errors.purpose ? "border-[#ED1B24]" : ""}`}
                    style={inputStyle}
                  />
                </Field>



                <Field id="country" label="Country" error={errors.country}>
                  <div className="relative" ref={dropdownRef}>
                    <div
                      onClick={() => !isSubmitting && setIsOpen(!isOpen)}
                      className={cn(
                        inputClass,
                        "flex items-center justify-between cursor-pointer",
                        errors.country ? "border-[#ED1B24]" : "",
                        isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                      )}
                      style={inputStyle}
                    >
                      {values.country ? (
                        <div className="flex items-center gap-2">
                          <Image
                            src={getFlagUrl(values.country)}
                            alt="flag"
                            width={20}
                            height={14}
                            className="rounded-sm object-cover"
                          />
                          <span>{countries.find((c) => c.code === values.country)?.name}</span>
                        </div>
                      ) : (
                        <span className="text-[#737373]">Select Country</span>
                      )}
                      <svg
                        className={cn("w-4 h-4 transition-transform", isOpen ? "rotate-180" : "")}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>

                    {isOpen && (
                      <div className="absolute z-50 w-full mt-1 bg-white border border-[#E5E5E5] rounded-[12px] shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="p-2 border-b border-[#F0F0F0]">
                          <input
                            type="text"
                            placeholder="Search country..."
                            className="w-full px-3 py-2 text-[14px] border border-[#E5E5E5] rounded-[8px] outline-none focus:border-[#ED1B24] transition-colors"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            autoFocus
                          />
                        </div>
                        <div className="max-h-[250px] overflow-y-auto custom-scrollbar">
                          {filteredCountries.length > 0 ? (
                            filteredCountries.map((country) => (
                              <div
                                key={country.code}
                                className={cn(
                                  "flex items-center gap-2 px-4 py-2.5 cursor-pointer hover:bg-[#F9F9F9] transition-colors",
                                  values.country === country.code ? "bg-[#FFF1F2] text-[#ED1B24]" : "text-[#040404]"
                                )}
                                onClick={() => {
                                  setValues((prev) => ({ ...prev, country: country.code }));
                                  setErrors((prev) => ({ ...prev, country: undefined }));
                                  setIsOpen(false);
                                  setSearchTerm("");
                                }}
                              >
                                <Image
                                  src={getFlagUrl(country.code)}
                                  alt={country.name}
                                  width={20}
                                  height={14}
                                  className="rounded-sm object-cover"
                                />
                                <span className="text-[14px]">{country.name}</span>
                              </div>
                            ))
                          ) : (
                            <div className="px-4 py-3 text-[14px] text-[#737373] text-center">No results found</div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </Field>

                <div className="flex justify-end mt-4">
                  <SubmitButton
                    id="whitepaper-submit-btn"
                    isLoading={isSubmitting}
                    name="Download"
                  />
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

interface WhitePaperFormSectionProps {
  pdfUrl?: string;
  whitepaperTitle?: string;
}

const WhitePaperFormSection = ({ pdfUrl, whitepaperTitle }: WhitePaperFormSectionProps) => {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading form...</div>}>
      <WhitePaperFormContent pdfUrl={pdfUrl} whitepaperTitle={whitepaperTitle} />
    </Suspense>
  );
};

export default WhitePaperFormSection;
