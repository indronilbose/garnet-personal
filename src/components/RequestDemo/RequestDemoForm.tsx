"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import Container from "@/components/Container/Container";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SubmitButton } from "@/components/buttons/SubmitButton";
import { cn } from "@/lib/utils";
import { countries, validatePhoneNumber, getFlagUrl } from "@/utils/countries";
import Image from "next/image";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormValues {
  fullName: string;
  workEmail: string;
  companyName: string;
  jobTitle: string;
  countryCode: string;
  phoneNumber: string;
  companySize: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  companyName?: string;
  jobTitle?: string;
  countryCode?: string;
  phoneNumber?: string;
  companySize?: string;
  message?: string;
}



// ─── Validation ───────────────────────────────────────────────────────────────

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

  if (!values.fullName.trim()) errors.fullName = "Full name is required.";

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
  if (!values.jobTitle.trim()) errors.jobTitle = "Job title is required.";

  if (!values.countryCode.trim()) {
    errors.phoneNumber = "Country code is required.";
  } else if (!values.phoneNumber.trim()) {
    errors.phoneNumber = "Phone number is required.";
  } else if (!validatePhoneNumber(values.phoneNumber.trim(), values.countryCode)) {
    const country = countries.find(c => c.code === values.countryCode);
    errors.phoneNumber = `Invalid ${country?.name || ""} phone number.`;
  }

  if (!values.companySize) errors.companySize = "Please select a company size.";

  if (!values.message.trim()) {
    errors.message = "Please tell us about your use case.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please provide a bit more detail (at least 10 characters).";
  }

  return errors;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

const Field = ({ id, label, error, children }: FieldProps) => (
  <div className="flex flex-col gap-1 w-full">
    <label
      htmlFor={id}
      className="font-helvetica font-medium text-[12px] leading-[18px] text-[#040404] m-0 w-full max-w-[376px] h-[18px] flex items-center"
    >
      {label}
    </label>
    {children}
    {error && (
      <p
        className="text-[11px] text-[#ED1B24] mt-0.5"
        role="alert"
        style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}
      >
        {error}
      </p>
    )}
  </div>
);

const inputClass =
  "w-full h-[48px] px-3 bg-white border border-[#E5E5E5] rounded-[12px] font-helvetica font-normal text-[16px] leading-[24px] text-[#040404] placeholder-[#737373] placeholder:font-helvetica placeholder:font-normal placeholder:text-[16px] placeholder:leading-[24px] outline-none focus:border-[#ED1B24] focus:ring-1 focus:ring-[#ED1B24] transition-colors duration-200";

const inputStyle = { fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif", fontSize: "16px", lineHeight: "24px" };

// ─── Main Component ───────────────────────────────────────────────────────────

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const RequestDemoForm = () => {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    workEmail: "",
    companyName: "",
    jobTitle: "",
    countryCode: "IN",
    phoneNumber: "",
    companySize: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  // ── Handlers ─────────────────────────────────────────────────────────────

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    // Phone Number: Only allow numeric input
    if (name === "phoneNumber" && value !== "" && !/^\d+$/.test(value)) {
      return;
    }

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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");

    const selectedCountry = countries.find(c => c.code === values.countryCode);
    const payload = {
      fullName: values.fullName.trim(),
      workEmail: values.workEmail.trim(),
      companyName: values.companyName.trim(),
      jobTitle: values.jobTitle.trim(),
      countryCode: selectedCountry?.dialCode || "",
      phoneNumber: values.phoneNumber.trim(),
      companySize: values.companySize,
      message: values.message.trim(),
    };

    console.log("Request Demo payload:", payload);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://cms-node-service.assimilate.co.in";
      const response = await fetch(`${apiUrl}/api/v1/garnet/request-demo`, {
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
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("error");
    }
  };

  const handleReset = () => {
    setValues({
      fullName: "",
      workEmail: "",
      companyName: "",
      jobTitle: "",
      countryCode: "IN",
      phoneNumber: "",
      companySize: "",
      message: "",
    });
    setErrors({});
    setStatus("idle");
  };

  const isSubmitting = status === "submitting";

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <section className="bg-white lg:-mt-10 relative z-10">
      <Container withGrid pt pb className="relative px-2 md:px-10">
        {/* ── Section header ─────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center gap-6 md:gap-3 pb-8">
          <p
            className="font-helvetica font-normal text-[24px] leading-none tracking-[-0.05em] capitalize text-[#6F6F6F] m-0 w-full max-w-[167px] h-auto md:h-[29px] flex items-center justify-center"
          >
            Request A Demo
          </p>
          <h2
            className="font-helvetica font-medium text-[40px] leading-none tracking-[-0.05em] capitalize text-[#040404] m-0 w-full max-w-[455px] h-auto md:h-[49px] flex items-center justify-center mx-auto"
          >
            Tell Us About Your Needs
          </h2>
          <p
            className="font-helvetica font-normal text-[16px] leading-[26px] tracking-[-0.05em] capitalize text-[#6F6F6F] m-0 w-full max-w-[697px] h-auto md:h-[52px] flex items-center justify-center mx-auto"
          >
            Fill Out The Form Below And Our Team Will Schedule A Personalized Demo <br className="hidden md:block" />Tailored To Your Goals.
          </p>
        </div>

        {/* ── Success Message ──────────────────────────────────────── */}
        {status === "success" && (
          <div
            className="mt-8 mx-auto max-w-[764px] rounded-[8px] bg-green-50 border border-green-200 px-6 py-4 flex items-start gap-3"
            role="alert"
          >
            <svg className="shrink-0 mt-0.5 text-green-600" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="text-[15px] font-medium text-green-800" style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}>
                Demo request submitted successfully!
              </p>
              <p className="text-[13px] text-green-700 mt-0.5" style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}>
                Thank you for your interest in Garnet. Our team will reach out shortly to schedule your demo.
              </p>
            </div>
            <button
              onClick={handleReset}
              className="ml-auto text-[13px] text-green-700 underline hover:no-underline transition-all"
              style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}
            >
              Submit another
            </button>
          </div>
        )}

        {/* ── Error Message ────────────────────────────────────────── */}
        {status === "error" && (
          <div
            className="mt-8 mx-auto max-w-[764px] rounded-[8px] bg-red-50 border border-[#ED1B24]/30 px-6 py-4 flex items-start gap-3"
            role="alert"
          >
            <svg className="shrink-0 mt-0.5 text-[#ED1B24]" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="text-[15px] font-medium text-[#040404]" style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}>
                Something went wrong.
              </p>
              <p className="text-[13px] text-[#6F6F6F] mt-0.5" style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}>
                Please try again or email us directly.
              </p>
            </div>
            <button
              onClick={() => setStatus("idle")}
              className="ml-auto text-[13px] text-[#ED1B24] underline hover:no-underline transition-all"
              style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}
            >
              Retry
            </button>
          </div>
        )}

        {/* ── Form ───────────────────────────────────────────────────── */}
        {status !== "success" && (
          <form
            id="request-demo-form"
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto w-full max-w-[764px] flex flex-col gap-8 py-10"
          >
            {/* Row 1 — Full Name / Work Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field id="fullName" label="Full Name" error={errors.fullName}>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter Full Name"
                  value={values.fullName}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.fullName}
                  className={`${inputClass} ${errors.fullName ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                  style={inputStyle}
                />
              </Field>
              <Field id="workEmail" label="Work Email" error={errors.workEmail}>
                <input
                  id="workEmail"
                  name="workEmail"
                  type="email"
                  placeholder="Enter Work Email"
                  value={values.workEmail}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.workEmail}
                  className={`${inputClass} ${errors.workEmail ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                  style={inputStyle}
                />
              </Field>
            </div>

            {/* Row 2 — Company Name / Job Title */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field id="companyName" label="Company Name" error={errors.companyName}>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  placeholder="Enter Company Name"
                  value={values.companyName}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.companyName}
                  className={`${inputClass} ${errors.companyName ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                  style={inputStyle}
                />
              </Field>
              <Field id="jobTitle" label="Job Title" error={errors.jobTitle}>
                <input
                  id="jobTitle"
                  name="jobTitle"
                  type="text"
                  placeholder="Enter Job Title"
                  value={values.jobTitle}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.jobTitle}
                  className={`${inputClass} ${errors.jobTitle ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                  style={inputStyle}
                />
              </Field>
            </div>

            {/* Row 3 — Phone Number / Company Size */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field id="phoneNumber" label="Phone Number" error={errors.phoneNumber}>
                <div className={cn("flex w-full items-center bg-white border rounded-[12px] focus-within:border-[#ED1B24] focus-within:ring-1 focus-within:ring-[#ED1B24] transition-colors duration-200 overflow-hidden", errors.phoneNumber ? "border-[#ED1B24] ring-1 ring-[#ED1B24]" : "border-[#E5E5E5]")}>
                  <Select
                    onValueChange={(value) => {
                      setValues((prev) => ({ ...prev, countryCode: value }));
                      if (errors.phoneNumber) {
                        setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
                      }
                    }}
                    value={values.countryCode}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger
                      className="w-fit h-[48px] pl-3 pr-2 gap-1.5 border-0 rounded-none focus:ring-0 shadow-none bg-transparent text-[#737373] font-helvetica font-normal text-[16px]"
                    >
                      <div className="flex items-center gap-2">
                        <Image
                          src={getFlagUrl(values.countryCode)}
                          alt="flag"
                          width={20}
                          height={14}
                          className="rounded-sm object-cover"
                        />
                        <span>{countries.find(c => c.code === values.countryCode)?.dialCode}</span>
                      </div>
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px]">
                      {countries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          <div className="flex items-center gap-2">
                            <Image
                              src={getFlagUrl(country.code)}
                              alt={country.name}
                              width={20}
                              height={14}
                              className="rounded-sm object-cover"
                            />
                            <span className="min-w-[40px]">{country.dialCode}</span>
                            <span className="text-gray-500 text-[13px]">{country.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="w-[1px] h-[20px] bg-[#E5E5E5] mx-1"></div>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    inputMode="numeric"
                    placeholder="Enter Phone Number"
                    value={values.phoneNumber}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="flex-1 h-[48px] pl-2 pr-3 bg-transparent border-0 outline-none font-helvetica font-normal text-[16px] leading-[24px] text-[#040404] placeholder-[#737373] placeholder:font-helvetica placeholder:font-normal placeholder:text-[16px] placeholder:leading-[24px]"
                    style={inputStyle}
                    onKeyDown={(e) => {
                      // Allow: backspace, delete, tab, escape, enter, arrows
                      const allowedKeys = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
                      if (allowedKeys.includes(e.key)) return;
                      // Allow Ctrl/Cmd + A, C, V, X
                      if ((e.ctrlKey || e.metaKey) && ["a", "c", "v", "x"].includes(e.key.toLowerCase())) return;
                      // Block non-numeric keys
                      if (!/^\d$/.test(e.key)) {
                        e.preventDefault();
                      }
                    }}
                  />
                </div>
              </Field>
              <Field id="companySize" label="Company Size" error={errors.companySize}>
                <Select
                  onValueChange={(value) => {
                    setValues((prev) => ({ ...prev, companySize: value }));
                    if (errors.companySize) {
                      setErrors((prev) => ({ ...prev, companySize: undefined }));
                    }
                  }}
                  value={values.companySize}
                  disabled={isSubmitting}
                >
                  <SelectTrigger
                    id="companySize"
                    className={cn(inputClass, errors.companySize ? "border-[#ED1B24]" : "")}
                  >
                    <SelectValue placeholder="Select Company Size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-50">1–50 employees</SelectItem>
                    <SelectItem value="51-200">51–200 employees</SelectItem>
                    <SelectItem value="201-500">201–500 employees</SelectItem>
                    <SelectItem value="501-1000">501–1,000 employees</SelectItem>
                    <SelectItem value="1001-5000">1,001–5,000 employees</SelectItem>
                    <SelectItem value="5001+">5,001+ employees</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <Field id="message" label="Tell us more about your use case or specific requirements" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Write here"
                value={values.message}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={!!errors.message}
                className={`
                  w-full px-4 py-3 bg-white border rounded-[12px]
                  font-helvetica font-normal text-[16px] leading-[24px] text-[#040404]
                  placeholder-[#737373] placeholder:font-helvetica placeholder:font-normal placeholder:text-[16px] placeholder:leading-[24px]
                  outline-none focus:border-[#ED1B24] focus:ring-1 focus:ring-[#ED1B24]
                  transition-colors duration-200 resize-none
                  ${errors.message ? "border-[#ED1B24]" : "border-[#E5E5E5]"}
                `}
                style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif", fontSize: "16px", lineHeight: "24px" }}
              />
            </Field>

            {/* ── Submit CTA ─────────────────────────────────────────── */}
            <div className="flex justify-end pt-2">
              <SubmitButton
                id="request-demo-submit-btn"
                isLoading={isSubmitting}
                name="Request Demo"
              />
            </div>
          </form>
        )}
      </Container>
    </section>
  );
};

export default RequestDemoForm;
