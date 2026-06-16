"use client";

import React, { useState, useRef, ChangeEvent, FormEvent } from "react";
import Container from "@/components/Container/Container";
import { SubmitButton } from "@/components/buttons/SubmitButton";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormValues {
  fullName: string;
  email: string;
  currentRole: string;
  areaOfExpertise: string;
  yearsOfExperience: string;
  portfolio: string;
  linkedIn: string;
  resume: File | null;
  whyJoin: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  currentRole?: string;
  areaOfExpertise?: string;
  yearsOfExperience?: string;
  portfolio?: string;
  linkedIn?: string;
  resume?: string;
  whyJoin?: string;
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

const phoneRegex = /^\+?[\d\s\-().]{7,20}$/;
const urlRegex = /^(https?:\/\/)?(www\.)?linkedin\.com\/.+/i;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) errors.fullName = "Full name is required.";

  const email = values.email.trim();
  if (!email) {
    errors.email = "Email is required.";
  } else if (!emailRegex.test(email)) {
    errors.email = "Please enter a valid email address.";
  } else {
    const domain = email.split("@")[1]?.toLowerCase();
    if (domain) {
      const isPublicDomain = PUBLIC_EMAIL_DOMAINS.some(
        (publicDomain) => domain === publicDomain || domain.endsWith(`.${publicDomain}`)
      );
      if (isPublicDomain) {
        errors.email = "Please provide a professional, organization-based email address.";
      }
    }
  }

  if (!values.currentRole.trim()) errors.currentRole = "Current role is required.";
  if (!values.areaOfExpertise.trim()) errors.areaOfExpertise = "Area of expertise is required.";
  if (!values.yearsOfExperience.trim()) errors.yearsOfExperience = "Years of experience is required.";

  if (values.linkedIn.trim() && !urlRegex.test(values.linkedIn.trim())) {
    errors.linkedIn = "Please enter a valid LinkedIn profile URL.";
  }

  if (!values.resume) {
    errors.resume = "Please upload your resume.";
  }

  if (!values.whyJoin.trim()) {
    errors.whyJoin = "Please tell us why you want to join Garnet.";
  } else if (values.whyJoin.trim().length < 10) {
    errors.whyJoin = "Please provide a bit more detail.";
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
  <div className="flex flex-col gap-2 w-full">
    <label
      htmlFor={id}
      className="font-helvetica font-medium text-[12px] leading-[18px] text-[#1A1A1A] m-0 w-full max-w-[376px] h-[18px] flex items-center"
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

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const CareerForm = () => {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    currentRole: "",
    areaOfExpertise: "",
    yearsOfExperience: "",
    portfolio: "",
    linkedIn: "",
    resume: null,
    whyJoin: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "yearsOfExperience" && value !== "" && !/^\d+$/.test(value)) {
      return;
    }

    setValues((prev) => ({ ...prev, [name]: value }));
    
    if (name === "email") {
      const email = value.trim();
      let emailError: string | undefined = undefined;
      
      if (!email) {
        emailError = "Email is required.";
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
      
      setErrors((prev) => ({ ...prev, email: emailError }));
    } else if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(file.type)) {
      setErrors((prev) => ({ ...prev, resume: "Only PDF or Word documents are accepted." }));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, resume: "File size must be under 10 MB." }));
      return;
    }
    setValues((prev) => ({ ...prev, resume: file }));
    setErrors((prev) => ({ ...prev, resume: undefined }));
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0] ?? null;
    handleFileChange(file);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");

    const formData = new FormData();
    formData.append("fullName", values.fullName.trim());
    formData.append("email", values.email.trim());
    formData.append("currentRole", values.currentRole.trim());
    formData.append("expertise", values.areaOfExpertise.trim());
    formData.append("experience", values.yearsOfExperience.trim());
    if (values.portfolio.trim()) formData.append("portfolio", values.portfolio.trim());
    if (values.linkedIn.trim()) formData.append("linkedin", values.linkedIn.trim());
    formData.append("message", values.whyJoin.trim());
    if (values.resume) {
      formData.append("file", values.resume);
    }

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://cms-node-service.assimilate.co.in";
      const response = await fetch(`${apiUrl}/api/v1/garnet/career-applications`, {
        method: "POST",
        body: formData,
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
      email: "",
      currentRole: "",
      areaOfExpertise: "",
      yearsOfExperience: "",
      portfolio: "",
      linkedIn: "",
      resume: null,
      whyJoin: "",
    });
    setErrors({});
    setStatus("idle");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const isSubmitting = status === "submitting";

  return (
    <section className="bg-white">
      <Container withGrid pb pt className="relative px-2 md:px-10">
        <div className="flex flex-col items-center text-center gap-6 md:gap-3 pb-8">
          <p
            className="font-helvetica font-normal text-[24px] leading-none tracking-[-0.05em] capitalize text-[#6F6F6F] m-0 w-full max-w-[141px] h-auto md:h-[29px] flex items-center justify-center"
          >
            Join Our Team
          </p>
          <h2
            className="font-helvetica font-medium text-[40px] leading-none tracking-[-0.05em] capitalize text-[#040404] m-0 w-full max-w-[455px] h-auto md:h-[49px] flex items-center justify-center mx-auto"
          >
            Tell Us About Yourself
          </h2>
          <p
            className="font-helvetica font-normal text-[16px] leading-[26px] tracking-[-0.05em] capitalize text-[#6F6F6F] m-0 w-full max-w-[697px] h-auto md:h-[52px] flex items-center justify-center mx-auto"
          >
            We're Always Looking For Passionate Individuals Who Are Driven To Make An Impact. If You're Excited About Shaping The Future Of Identity Security, We'd Love To Hear From You.
          </p>
        </div>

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
                Application submitted successfully!
              </p>
              <p className="text-[13px] text-green-700 mt-0.5" style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}>
                Thank you for your interest in joining Garnet. We'll be in touch shortly.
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

        {status !== "success" && (
          <form
            id="career-form"
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto w-full max-w-[764px] flex flex-col gap-8 py-10"
          >
            <div className="flex flex-col sm:flex-row gap-6">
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
              <Field id="email" label="Email Address" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter Email Address"
                  value={values.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.email}
                  className={`${inputClass} ${errors.email ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                  style={inputStyle}
                />
              </Field>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <Field id="currentRole" label="Current Role" error={errors.currentRole}>
                <input
                  id="currentRole"
                  name="currentRole"
                  type="text"
                  placeholder="Current Role"
                  value={values.currentRole}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.currentRole}
                  className={`${inputClass} ${errors.currentRole ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                  style={inputStyle}
                />
              </Field>
              <Field id="areaOfExpertise" label="Area of Expertise" error={errors.areaOfExpertise}>
                <input
                  id="areaOfExpertise"
                  name="areaOfExpertise"
                  type="text"
                  placeholder="Expertise"
                  value={values.areaOfExpertise}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.areaOfExpertise}
                  className={`${inputClass} ${errors.areaOfExpertise ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                  style={inputStyle}
                />
              </Field>
            </div>
            <Field id="yearsOfExperience" label="Years of Experience" error={errors.yearsOfExperience}>
              <input
                id="yearsOfExperience"
                name="yearsOfExperience"
                type="text"
                placeholder="Experience"
                value={values.yearsOfExperience}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={!!errors.yearsOfExperience}
                className={`${inputClass} ${errors.yearsOfExperience ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                style={inputStyle}
              />
            </Field>

            <Field id="portfolio" label="Portfolio / Work Samples" error={errors.portfolio}>
              <input
                id="portfolio"
                name="portfolio"
                type="text"
                placeholder="URL"
                value={values.portfolio}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={!!errors.portfolio}
                className={`${inputClass} ${errors.portfolio ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                style={inputStyle}
              />
            </Field>

            <Field id="linkedIn" label="LinkedIn Profile URL" error={errors.linkedIn}>
              <input
                id="linkedIn"
                name="linkedIn"
                type="url"
                placeholder="URL"
                value={values.linkedIn}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={!!errors.linkedIn}
                className={`${inputClass} ${errors.linkedIn ? "border-[#ED1B24] focus:ring-[#ED1B24]" : ""}`}
                style={inputStyle}
              />
            </Field>

            <div className="flex flex-col gap-2 w-full">
              <label
                className="font-helvetica font-medium text-[12px] leading-[18px] text-[#1A1A1A] m-0 w-full max-w-[376px] h-[18px] flex items-center"
              >
                Upload your Resume
              </label>
              <div
                role="button"
                tabIndex={0}
                aria-label="Upload resume — click or drag and drop"
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click(); }}
                className={`
                  flex flex-col items-center justify-center gap-3 px-6 py-10
                  bg-white border rounded-[12px] cursor-pointer transition-colors duration-200
                  ${dragOver ? "border-[#ED1B24] bg-red-50" : "border-[#E5E5E5] hover:border-[#CCCCCC]"}
                  ${errors.resume ? "border-[#ED1B24]" : ""}
                `}
              >
                <div className="w-10 h-10 flex items-center justify-center border border-[#E5E5E5] rounded-[8px] shadow-[0px_1px_2px_rgba(16,24,40,0.05)]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#737373" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 16 12 12 8 16" />
                    <line x1="12" y1="12" x2="12" y2="21" />
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                  </svg>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <p className="text-[14px] text-center" style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}>
                    {values.resume ? (
                      <span className="font-medium text-[#040404]">{values.resume.name}</span>
                    ) : (
                      <>
                        <span className="text-[#1570EF] font-normal">Click to upload</span>
                        <span className="text-[#737373]"> or drag and drop</span>
                      </>
                    )}
                  </p>
                  <p className="text-[12px] text-[#737373] text-center" style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}>
                    Accepted formats: PDF/DOC • Max size: 10MB
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  id="resume"
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  disabled={isSubmitting}
                  onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                />
              </div>

              <p className="text-[12px] text-[#737373]" style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}>
                Accepted formats: PDF/DOC • Max size: 10MB
              </p>

              {errors.resume && (
                <p
                  className="text-[11px] text-[#ED1B24] mt-0.5"
                  role="alert"
                  style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}
                >
                  {errors.resume}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2 w-full">
              <label
                htmlFor="whyJoin"
                className="font-helvetica font-medium text-[12px] leading-[18px] text-[#1A1A1A] m-0 w-full max-w-[376px] h-[18px] flex items-center"
              >
                Why do you want to join Garnet?
              </label>
              <textarea
                id="whyJoin"
                name="whyJoin"
                rows={6}
                placeholder="Write here"
                value={values.whyJoin}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={!!errors.whyJoin}
                className={`
                  w-full px-4 py-3 bg-white border rounded-[12px]
                  font-helvetica font-normal text-[16px] leading-[24px] text-[#040404]
                  placeholder-[#737373] placeholder:font-helvetica placeholder:font-normal placeholder:text-[16px] placeholder:leading-[24px]
                  outline-none focus:border-[#ED1B24] focus:ring-1 focus:ring-[#ED1B24]
                  transition-colors duration-200 resize-none
                  ${errors.whyJoin ? "border-[#ED1B24]" : "border-[#E5E5E5]"}
                `}
                style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif", fontSize: "16px", lineHeight: "24px" }}
              />
              {errors.whyJoin && (
                <p
                  className="text-[11px] text-[#ED1B24] mt-0.5"
                  role="alert"
                  style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif" }}
                >
                  {errors.whyJoin}
                </p>
              )}
            </div>
            <div className="flex justify-end pt-2">
              <SubmitButton
                id="career-submit-btn"
                isLoading={isSubmitting}
                name="Submit Application"
              />
            </div>
          </form>
        )}
      </Container>
    </section>
  );
};

export default CareerForm;
