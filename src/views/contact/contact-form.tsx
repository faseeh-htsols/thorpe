"use client";

import React, { useState } from "react";
import Container from "@/components/container";
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";
import HeadingTwo from "@/components/heading-two";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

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

const serviceOptions = [
  " Replace Missing Teeth",
  "Replace My Dentures",
  "Have Whiter Teeth",
  " Replace My Silver Fillings",
  "Fix My Broken Teeth",
];
const ContactFormSection = () => {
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
    const formSelector = "#contactPageForm";

    emailjs.sendForm(serviceId, templateId, formSelector, publicKey).then(
      () => {
        setIsLoading(false);
        setIsSubmitted(true);
        setStatus("success");
        helpers.resetForm();
      },
      () => {
        setSubmitMsg("Failed to send, please try again. ");
        setStatus("error");
        setIsSubmitted(true);
        setIsLoading(false);
      }
    );
  };

  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="">
          <div className="text-center">
            <HeadingTwo className="text-center">Get In Touch!</HeadingTwo>
            <div className="h-[2px] bg-secondary w-full mt-4" />
          </div>

          <Formik<FormValues>
            initialValues={{
              name: "",
              email: "",
              phone: "",
              service: "",
              message: "",
            }}
            validationSchema={validationSchema}
            onSubmit={sendEmail}>
            {() => (
              <Form
                id="contactPageForm"
                className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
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

                <div>
                  <label htmlFor="service" className="sr-only">
                    What Service are you interested in?
                  </label>
                  <Field
                    as="select"
                    id="service"
                    name="service"
                    className="w-full rounded-md border border-[#262626] bg-white px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary">
                    <option value="">
                      What Service are you interested in?
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage
                    name="service"
                    component="p"
                    className="text-red-600 text-sm mt-1"
                  />
                </div>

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

                <div className="sm:col-span-2 flex justify-center">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center rounded-full bg-primary px-16 py-3 font-semibold text-white shadow-sm hover:bg-secondary transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary disabled:opacity-60">
                    {isLoading ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>

          {isSubmitted && (
            <div
              className="fixed inset-0 z-[1000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setIsSubmitted(false)}>
              <div
                className="bg-white rounded-2xl w-full max-w-md shadow-xl p-6 relative"
                onClick={(e) => e.stopPropagation()}>
                <button
                  aria-label="Close"
                  className="absolute top-3 right-3 text-black/70 hover:text-black"
                  onClick={() => setIsSubmitted(false)}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}>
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
                    }`}>
                    {status === "success" ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        viewBox="0 0 20 20"
                        fill="currentColor">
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
                        fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M8.257 3.099c.765-1.36 2.721-1.36 3.486 0l6.516 11.59c.75 1.335-.213 3.011-1.742 3.011H3.483c-1.53 0-2.492-1.676-1.743-3.011L8.257 3.1zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-2a1 1 0 01-1-1V7a1 1 0 112 0v3a1 1 0 01-1 1z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </span>
                  <h3 className="text-xl font-semibold text-black">
                    {status === "success"
                      ? "Message Sent"
                      : "Submission Failed"}
                  </h3>
                </div>

                <p className="text-black mt-3">{submitMsg}</p>

                <div className="mt-6 flex justify-end">
                  <button
                    className="inline-flex items-center rounded-full bg-primary px-6 py-2 font-semibold text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
                    onClick={() => setIsSubmitted(false)}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default ContactFormSection;
