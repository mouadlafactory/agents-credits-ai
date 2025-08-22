import React from "react";

import {
  LaptopIcon,
  CreditCardIcon,
  HandPlatterIcon,
  ChevronsUpIcon,
} from "lucide-react";



const services = [
  {
    id: 1,
    color: "bg-indigo-50",
    IconComponent: (
      <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
        <LaptopIcon className="w-8 h-8 text-indigo-600" />
      </div>
    ),
    title: "Smart Electronics",
    description:
      "Access the latest smartphones, laptops, tablets, and gaming devices. From Apple to Samsung, find all major brands with instant financing options.",
  },
  {
    id: 2,
    color: "bg-green-50",
    IconComponent: (
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
        <CreditCardIcon className="w-8 h-8 text-green-600" />
      </div>
    ),
    title: "Flexible Payments",
    description:
      "Choose from 3, 6, 12, or 24-month payment plans. Low monthly payments that fit your budget, with competitive rates and no hidden fees.",
  },
  {
    id: 3,
    color: "bg-orange-50",
    IconComponent: (
      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
        <HandPlatterIcon className="w-8 h-8 text-orange-600" />
      </div>
    ),
    title: "Instant Approval",
    description:
      "Get approved in minutes with our AI-powered credit assessment. Fast decision-making means you can walk out with your electronics today.",
  },
  {
    id: 4,
    IconComponent: (
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
        <ChevronsUpIcon className="w-8 h-8 text-blue-600" />
      </div>
    ),
    title: "Secure & Trusted",
    description:
      "Bank-level security protects your data. Trusted by thousands of customers across Morocco, with transparent terms and excellent customer support.",
  },
];

const Services = () => {
  return (
    <div className="bg-white" id="how-it-works">
      <div className="max-w-8xl mx-auto px-4 sm:px-7 lg:px-14 py-12">
        <h2 className="text-5xl font-extrabold text-gray-900 text-center text-indigo-900">
          Our Services
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg shadow-md p-6 border border-indigo-50 flex flex-col items-center"
            >
              {service.IconComponent}
              <h3 className="mt-6 text-xl font-extrabold text-gray-900">
                {service.title}
              </h3>
              <p className="mt-4 text-base text-gray-500 text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
