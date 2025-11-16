"use client";

import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import {
  Formik,
  Form,
  Field,
  ErrorMessage,
  FormikHelpers,
  useField,
} from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";

const ContactUs = () => {
  return (
    <div className="overflow-x-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-14">
          {/* Left: Photo + Emergency CTA */}
          <div className="w-full lg:w-[35%] shrink-0 flex flex-col rounded-lg overflow-hidden">
            <div className="w-full bg-tertiary grow">
              <Image
                src={"/get-in-touch.png"}
                width={800}
                height={800}
                alt="Contact us"
                className="w-full h-full object-cover"
                quality={100}
              />
            </div>
            <div className="bg-secondary pb-6 pt-8 relative">
              <div className="flex justify-center">
                <div className="bg-primary p-4 rounded-full -mt-12 ">
                  <Image
                    src={"/white-teeth.svg"}
                    width={43}
                    height={43}
                    alt="teeth"
                    className="w-[40px] h-[40px]"
                  />
                </div>
              </div>
              <p className="text-[22px] leading-tight text-white text-center font-semibold mt-2">
                Have An Emergency?
              </p>
              <div className="flex justify-center mt-4">
                <a
                  href="tel:0114 245 7561"
                  className="group bg-white py-3 px-8 rounded-full flex items-center gap-3 shadow-md text-black hover:bg-primary hover:text-white transition-colors duration-300"
                >
                  <div className="rounded-full p-2 transition-all duration-300  group-hover:bg-white">
                    <Image
                      src={"/call.svg"}
                      width={21}
                      height={21}
                      alt="call"
                      className="w-[21px] h-[21px]"
                    />
                  </div>
                  <span className="font-semibold tracking-wide">
                    0114 245 7561
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form + Contact Details */}
          <div className="grow ">
            <HeadingTwo className="mb-7 lg:text-left text-center">
              Get In Touch!
            </HeadingTwo>
            <div className="h-[2px] bg-secondary mt-3 mb-6" />

            {/* Formik Form */}
            <ContactForm />

            {/* Contact Details */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center border-2 border-primary text-primary">
                  <Image src="/call.svg" width={24} height={24} alt="phone" />
                </div>
                <div>
                  <p className="text-primary text-lg font-semibold">Phone No</p>
                  <a
                    href="tel:0114 245 7561"
                    className="text-black text-sm hover:underline focus:underline"
                  >
                    0114 245 7561
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center border-2 border-primary text-primary">
                  <Image src="/Email.svg" width={24} height={24} alt="email" />
                </div>
                <div>
                  <p className="text-primary text-lg font-semibold">E-Mail</p>
                  <a
                    href="mailto:enquiries@thorpehesleydp.co.uk"
                    className="text-black break-all hover:underline text-sm focus:underline"
                  >
                    enquiries@thorpehesleydp.co.uk
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center border-2 border-primary text-primary">
                  <Image
                    src="/location.svg"
                    width={24}
                    height={24}
                    alt="location"
                  />
                </div>
                <div>
                  <p className="text-primary text-lg font-semibold">Location</p>
                  <p className="text-black text-sm">
                    Sough Hall Avenue,
                    <br /> Thorpe Hesley,
                    <br /> Rotherham South Yorkshire, S61 2QP
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center border-2 border-primary text-primary">
                  <Image src="/clock.svg" width={24} height={24} alt="hours" />
                </div>
                <div>
                  <p className="text-primary text-lg font-semibold">
                    Business Hours
                  </p>
                  <p className="text-black text-sm">
                    Mon - Fri: 08:00am - 05:30pm
                  </p>
                  <p className="text-black text-sm">
                    Bank Holidays & Weekends: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactUs;

// --------------------
// Contact Form (Formik)
// --------------------

type FormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type ServiceOption = {
  label: string;
  value: string;
};

const SERVICE_OPTIONS: ServiceOption[] = [
  { label: "Replace Missing Teeth", value: "Replace Missing Teeth" },
  { label: "Replace My Dentures", value: "Replace My Dentures" },
  { label: "Have Whiter Teeth", value: "Have Whiter Teeth" },
  { label: "Straighten My Teeth", value: "Straighten My Teeth" },
  { label: "Replace My Silver Fillings", value: "Replace My Silver Fillings" },
  { label: "Fix My Broken Teeth", value: "Fix My Broken Teeth" },
];

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(
      /^(?:\+?44)?(?:\d\s?){11}$/,
      "Phone number must contain exactly 11 digits (spaces allowed)"
    ),
  service: Yup.string().required("Service is required"),
  message: Yup.string().min(5, "Please enter a few words"),
});

const ServiceSelectField = ({
  name,
  placeholder,
  options,
}: {
  name: string;
  placeholder: string;
  options: ServiceOption[];
}) => {
  const [field, , helpers] = useField(name);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = options.find((option) => option.value === field.value);
  const labelId = `${name}-label`;
  const listboxId = `${name}-listbox`;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (value: string) => {
    helpers.setValue(value);
    helpers.setTouched(true);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={containerRef}>
      <input type="hidden" name={name} value={field.value} />
      <button
        type="button"
        id={name}
        className={`flex w-full items-center justify-between rounded-md border bg-white px-4 py-3 text-left text-black focus:outline-none focus:ring-2 focus:ring-secondary ${
          isOpen ? "border-secondary" : "border-primary"
        }`}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-labelledby={labelId}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={selectedOption ? "" : "text-black/60"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-5 w-5 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.25 8.29a.75.75 0 01-.02-1.08z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          className="absolute z-10 mt-2 w-full overflow-hidden rounded-md border border-primary bg-white shadow-lg"
          role="listbox"
          aria-labelledby={labelId}
        >
          {options.map((option) => {
            const isActive = option.value === field.value;

            return (
              <li
                key={option.value}
                className="border-b border-primary last:border-b-0"
              >
                <button
                  type="button"
                  className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors ${
                    isActive
                      ? "bg-secondary/10 font-semibold text-primary"
                      : "text-black hover:bg-secondary/10"
                  }`}
                  role="option"
                  aria-selected={isActive}
                  onClick={() => handleSelect(option.value)}
                >
                  {option.label}
                  {isActive && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 5.29a1 1 0 010 1.415l-7.25 7.25a1 1 0 01-1.415 0l-3-3A1 1 0 116.753 9.54l2.293 2.293 6.543-6.543a1 1 0 011.115-.216z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
const ContactForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitMsg, setSubmitMsg] = useState(
    "Thank you! We will be in touch soon."
  );
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const sendEmail = (
    values: FormValues,
    helpers: FormikHelpers<FormValues>
  ) => {
    setIsLoading(true);
    const serviceId = "service_2cnqd96";
    const templateId = "template_82uc9tk";
    const publicKey = "nQBJzdhm_0rQ4QbLv";
    const formSelector = "#contactFormContact";

    emailjs.sendForm(serviceId, templateId, formSelector, publicKey).then(
      () => {
        setIsLoading(false);
        setIsSubmitted(true);
        setStatus("success");
        helpers.resetForm();
      },
      () => {
        setSubmitMsg("Failed to send, please try again.");
        setStatus("error");
        setIsSubmitted(true);
        setIsLoading(false);
      }
    );
  };

  return (
    <>
      <Formik<FormValues>
        initialValues={{
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        }}
        validationSchema={validationSchema}
        onSubmit={sendEmail}
      >
        {() => (
          <Form
            id="contactFormContact"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {/* Name */}
            <div>
              <label htmlFor="name" className="sr-only">
                Your Name
              </label>
              <Field
                id="name"
                name="name"
                type="text"
                placeholder="Your Name"
                className="w-full rounded-md border border-[#262626] bg-white px-4 py-3 text-black placeholder:text-black focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
              />
              <ErrorMessage
                name="name"
                component="p"
                className="text-red-600 text-sm mt-1"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <Field
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                className="w-full rounded-md border border-[#262626] bg-white px-4 py-3 text-black placeholder:text-black focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
              />
              <ErrorMessage
                name="email"
                component="p"
                className="text-red-600 text-sm mt-1"
              />
            </div>

            {/* Service Interested */}
            <div>
              <label htmlFor="service" id="service-label" className="sr-only">
                What Service are you interested in?
              </label>
              <ServiceSelectField
                name="service"
                placeholder="What Service are you interested in?"
                options={SERVICE_OPTIONS}
              />
              <ErrorMessage
                name="service"
                component="p"
                className="text-red-600 text-sm mt-1"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="sr-only">
                Phone
              </label>
              <Field
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone"
                className="w-full rounded-md border border-[#262626] bg-white px-4 py-3 text-black placeholder:text-black focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
              />
              <ErrorMessage
                name="phone"
                component="p"
                className="text-red-600 text-sm mt-1"
              />
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <label htmlFor="message" className="sr-only">
                Message
              </label>
              <Field
                as="textarea"
                id="message"
                name="message"
                rows={5}
                placeholder="Message"
                className="w-full rounded-md border border-[#262626] bg-white px-4 py-3 text-black placeholder:text-black focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
              />
              <ErrorMessage
                name="message"
                component="p"
                className="text-red-600 text-sm mt-1"
              />
            </div>

            {/* Submit */}
            <div className="lg:block flex justify-center">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center rounded-full bg-primary px-20 py-3 font-semibold text-white shadow-sm hover:bg-secondary cursor-pointer transition-all duration-200 disabled:opacity-60"
              >
                {isLoading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
      {isSubmitted && (
        <div
          className="fixed inset-0 z-[1000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsSubmitted(false)}
        >
          <div
            className="bg-white rounded-2xl w-full max-w-md shadow-xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close"
              className="absolute top-3 right-3 text-black/70 hover:text-black"
              onClick={() => setIsSubmitted(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex items-center gap-3">
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  status === "success"
                    ? "bg-primary text-white"
                    : "bg-red-600 text-white"
                }`}
              >
                {status === "success" ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3-3a1 1 0 111.414-1.414l2.293 2.293 6.543-6.543a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.721-1.36 3.486 0l6.516 11.59c.75 1.335-.213 3.011-1.742 3.011H3.483c-1.53 0-2.492-1.676-1.743-3.011L8.257 3.1zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-2a1 1 0 01-1-1V7a1 1 0 112 0v3a1 1 0 01-1 1z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </span>
              <h3 className="text-xl font-semibold text-black">
                {status === "success" ? "Message Sent" : "Submission Failed"}
              </h3>
            </div>

            <p className="text-black mt-3">{submitMsg}</p>

            <div className="mt-6 flex justify-end">
              <button
                className="inline-flex items-center rounded-full bg-primary px-6 py-2 font-semibold text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
                onClick={() => setIsSubmitted(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
