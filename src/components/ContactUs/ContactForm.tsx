"use client";

import Container from "@/components/Container/Container";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";
import { SubmitButton } from "@/components/buttons/SubmitButton";
import { cn } from "@/lib/utils";
import React, { ChangeEvent, FormEvent, useState } from "react";

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  requirement: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  companyName?: string;
  requirement?: string;
  message?: string;
}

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

  const email = values.email.trim();
  if (!email) {
    errors.email = "Work email is required.";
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

  if (!values.companyName.trim()) errors.companyName = "Company name is required.";
  if (!values.requirement) errors.requirement = "Please select a requirement.";
  if (!values.message.trim()) errors.message = "Message is required.";

  return errors;
}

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
      className="font-helvetica font-medium text-[12px] leading-[18px] text-[#040404] m-0 w-full max-w-[262px] h-[18px] flex items-center"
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
  "w-full h-[56px] px-4 bg-white border border-[#E5E5E5] rounded-[12px] font-helvetica font-normal text-[16px] leading-[24px] text-[#040404] placeholder-[#737373] placeholder:font-helvetica placeholder:font-normal placeholder:text-[16px] placeholder:leading-[24px] outline-none focus:border-[#ED1B24] focus:ring-1 focus:ring-[#ED1B24] transition-colors duration-200 appearance-none";

const inputStyle = { fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif", fontSize: "16px", lineHeight: "24px" };

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const ContactForm = () => {
  const [values, setValues] = useState<FormValues>({
    firstName: "",
    lastName: "",
    email: "",
    companyName: "",
    requirement: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    
    if (name === "email") {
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
      
      setErrors((prev) => ({ ...prev, email: emailError }));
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

    console.log("Contact form payload:", values);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://cms-node-service.assimilate.co.in";
      const response = await fetch(`${apiUrl}/api/v1/garnet/contact-us`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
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
      firstName: "",
      lastName: "",
      email: "",
      companyName: "",
      requirement: "",
      message: "",
    });
    setErrors({});
    setStatus("idle");
  };

  const isSubmitting = status === "submitting";

  return (
    <section className="bg-white lg:-mt-10 relative z-10">
      <Container withGrid pt pb className="relative px-2 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-6 md:gap-2 pb-10 lg:pb-14">
          <p
            className="font-helvetica font-normal text-[24px] leading-none tracking-[-0.05em] capitalize text-[#8A8A8A] m-0 w-full max-w-[261px] h-[29px] flex items-center justify-center"
          >
            Let's Help You Get Started.
          </p>
          <h2
            className="font-helvetica font-medium text-[40px] leading-none tracking-[-0.05em] capitalize text-[#040404] m-0 w-full max-w-[455px] h-[49px] flex items-center justify-center mx-auto"
          >
            Tell Us How We Can Help
          </h2>
        </div>

        <div className="flex justify-evenly flex-col lg:flex-row gap-1">
          {/* Left Column - Contact Info */}
          <div className="w-full lg:w-[35%] pb-4">
            <div className="p-4 lg:p-10 border border-[#E5E5E5] bg-white h-fit">
              <h3
                className="font-helvetica font-medium text-[24px] leading-[32px] tracking-normal text-[#040404] mb-6 w-full max-w-[192px] h-[32px] flex items-center"
              >
                Where to Find Us
              </h3>
              <div className="flex flex-col gap-6 w-full max-w-[424px] min-h-[78px] justify-center">
                <p className="font-helvetica font-normal text-[16px] leading-[26px] tracking-[-0.05em] text-[#6F6F6F] m-0">
                  Email : sales@garnet.security
                </p>
                <p className="font-helvetica font-normal text-[16px] leading-[26px] tracking-[-0.05em] capitalize text-[#6F6F6F] m-0">
                  Phone: +91 7208769677
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:w-[55%]">
            {status === "success" ? (
              <div className="bg-green-50 border border-green-200 rounded-[16px] p-8 text-center">
                <h3 className="text-xl font-medium text-green-800 mb-2">Message Sent Successfully!</h3>
                <p className="text-green-700 mb-6">Thank you for reaching out. We'll get back to you shortly.</p>
                <button
                  onClick={handleReset}
                  className="text-[#ED1B24] font-medium hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form id="contact-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {status === "error" && (
                  <p className="text-red-500 text-sm mb-4 text-center">Something went wrong. Please try again.</p>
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
                      className={inputClass}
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
                      className={inputClass}
                      style={inputStyle}
                    />
                  </Field>
                </div>

                <Field id="email" label="Work Email" error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter Work Email"
                    value={values.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={inputClass}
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
                    className={inputClass}
                    style={inputStyle}
                  />
                </Field>

                <Field id="requirement" label="Requirement" error={errors.requirement}>
                  <Select
                    onValueChange={(value) => {
                      setValues((prev) => ({ ...prev, requirement: value }));
                      if (errors.requirement) {
                        setErrors((prev) => ({ ...prev, requirement: undefined }));
                      }
                    }}
                    value={values.requirement}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className={cn(inputClass, errors.requirement ? "border-[#ED1B24]" : "")}>
                      <SelectValue placeholder="Requirement" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Demo">Request a Demo</SelectItem>
                      <SelectItem value="Expert">Talk to an Expert</SelectItem>
                      <SelectItem value="Pricing">Get Pricing Details</SelectItem>
                      <SelectItem value="Support">Customer Support</SelectItem>
                      <SelectItem value="General">General Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>

                <Field id="message" label="Message" error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Write here"
                    value={values.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={cn(
                      "w-full px-3 py-3 bg-white border border-[#E5E5E5] rounded-[12px] font-helvetica font-normal text-[16px] leading-[24px] text-[#040404] placeholder-[#737373] placeholder:font-helvetica placeholder:font-normal placeholder:text-[16px] placeholder:leading-[24px] outline-none focus:border-[#ED1B24] focus:ring-1 focus:ring-[#ED1B24] transition-colors duration-200 resize-none",
                      errors.message ? "border-[#ED1B24]" : ""
                    )}
                    style={{ fontFamily: "var(--font-helvetica-neue), Helvetica, Arial, sans-serif", fontSize: "16px", lineHeight: "24px" }}
                  />
                </Field>

                <div className="flex justify-end pt-2">
                  <SubmitButton
                    id="contact-form-submit-btn"
                    isLoading={isSubmitting}
                    name="Submit"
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

export default ContactForm;