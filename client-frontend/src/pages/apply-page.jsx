import React, { useState } from "react";
import axios from "axios";
import { LaptopMinimalCheck } from "lucide-react";

const steps = [
  { id: 1, title: "Employment" },
  { id: 2, title: "Loan" },
  { id: 3, title: "Credit" },
  { id: 4, title: "Motivation" },
  { id: 5, title: "Review" },
  { id: 6, title: "Success" },
];

const categories = [
  { id: 1, title: "Smartphones" },
  { id: 2, title: "TVs & Audio" },
  { id: 3, title: "Laptops" },
  { id: 4, title: "Home Appliances" },
  { id: 5, title: "Gaming" },
  { id: 6, title: "Other" },
];

const employmentTypes = [
  { id: 1, title: "Full-time" },
  { id: 2, title: "Part-time" },
  { id: 3, title: "Self-employed" },
  { id: 4, title: "Unemployed" },
  { id: 5, title: "Student" },
];
const ApplyPage = () => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date_of_birth: "",
    gender: "",
    location: "",
    zip_code: "",
    cin: "",
    monthly_income: "",
    employment_type: "",
    employment_duration: "",
    requested_amount: "",
    duration: "",
    purpose: "",
    category: "",
    credit_history: "",
    existing_debts: "",
    motivation: "",
  });

  const totalSteps = steps.length;
  const progressPercent = ((step - 1) / (totalSteps - 1)) * 100;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const next = () => setStep((s) => Math.min(totalSteps, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:8080/api/applications",
        {
          ...formData,
        },
        {
          withCredentials: true,
        }
      );

      if (response.status === 200 || response.status === 201) {
        setStep((prev) => prev + 1);
        setIsLoading(false);
      } else {
        console.log(response);
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen flex flex-col gap-6 justify-start items-center max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-center animate-fade-in-up">
        Fast & Paperless, Your Loan in Minutes!
      </h1>
      <p className="text-lg text-gray-500 text-center animate-fade-in-up-delay max-w-2xl">
        Fill out your credit application online in minutes and walk away with
        your dream electronics in just 15 minutes. Fast, secure, and 100%
        digital!
      </p>

      {/* Stepper */}
      <div className="w-full">
        <div className="flex items-center justify-between mb-2">
          {steps.map((s) => (
            <div key={s.id} className="flex-1 text-center">
              <div
                className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold ${
                  s.id <= step
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {s.id}
              </div>
              <div className="mt-2 text-xs text-gray-600">{s.title}</div>
            </div>
          ))}
        </div>
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border border-zinc-100 rounded-xl p-6 md:p-8 bg-zinc-50 w-full shadow-md animate-fade-in-up-delay-2"
      >
        {step === 1 && (
          <div className="flex flex-col gap-6 animate-fade-right">
            <h2 className="text-2xl font-semibold">Employment & Income</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  Monthly income (USD)
                </label>
                <input
                  name="monthly_income"
                  type="number"
                  value={formData.monthly_income}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">Employment type</label>
               <select
                  name="employment_type"
                  value={formData.employment_type}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
                >
                  {employmentTypes.map((type) => (
                    <option key={type.id} value={type.title}>
                      {type.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-semibold">
                  Employment duration
                </label>
                <input
                  name="employment_duration"
                  value={formData.employment_duration}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
                  placeholder="e.g., 2 years"
                  required
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-6 animate-fade-in-up">
            <h2 className="text-2xl font-semibold">Loan Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  Requested amount (USD)
                </label>
                <input
                  name="requested_amount"
                  type="number"
                  value={formData.requested_amount}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">
                  Duration (months)
                </label>
                <input
                  name="duration"
                  type="number"
                  value={formData.duration}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
                  required
                />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-semibold">Purpose</label>
                <textarea
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-3 min-h-[90px] focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
                  placeholder="Tell us how you'll use the funds"
                  required
                />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-semibold">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.title}>
                      {category.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6 animate-fade-right">
            <h2 className="text-2xl font-semibold">Credit Background</h2>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">Credit history</label>
                <textarea
                  name="credit_history"
                  value={formData.credit_history}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-3 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">Existing debts</label>
                <textarea
                  name="existing_debts"
                  value={formData.existing_debts}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-3 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
                />
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col gap-6 animate-fade-in-up">
            <h2 className="text-2xl font-semibold">Motivation</h2>
            <textarea
              name="motivation"
              value={formData.motivation}
              onChange={handleChange}
              className="border border-gray-300 rounded-md p-3 min-h-[300px] focus:outline-none focus:ring-2 focus:ring-indigo-500 form-input-effect"
              placeholder="Share your goal and how this financing helps"
            />
          </div>
        )}

        {step === 5 && (
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold mb-2">Quick Review</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700">
              <div>
                <span className="font-medium">Income:</span> $
                {formData.monthly_income}
              </div>
              <div>
                <span className="font-medium">Employment:</span>{" "}
                {formData.employment_type}
              </div>
              <div>
                <span className="font-medium">Duration:</span>{" "}
                {formData.employment_duration}
              </div>
              <div>
                <span className="font-medium">Amount:</span> $
                {formData.requested_amount}
              </div>
              <div>
                <span className="font-medium">Term:</span> {formData.duration}{" "}
                months
              </div>
              <div>
                <span className="font-medium">Purpose:</span> {formData.purpose}
              </div>
              <div>
                <span className="font-medium">Credit history:</span>{" "}
                {formData.credit_history}
              </div>
              <div>
                <span className="font-medium">Existing debts:</span>{" "}
                {formData.existing_debts}
              </div>
              <div>
                <span className="font-medium">Motivation:</span>{" "}
                {formData.motivation}
              </div>
            </div>
          </div>
        )}

        {step === 6 && <SuccessComponent />}

        {/* Navigation */}
        <div className="flex items-center justify-between gap-3 mt-8">
          {step === 6 ? null : (
            <span
              onClick={prev}
              className={`rounded-md px-4 py-2 border text-indigo-700 border-indigo-200 bg-white hover:bg-indigo-50 button-hover-effect ${
                step === 1 ? "opacity-40 cursor-not-allowed" : ""
              }`}
              disabled={step === 1}
            >
              Previous
            </span>
          )}
          {step < totalSteps - 1 ? (
            <span
              onClick={next}
              className="rounded-md px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 button-hover-effect"
            >
              Next
            </span>
          ) : step === 5 ? (
            <button
              type="submit"
              className="rounded-md px-4 py-2 bg-green-600 text-white hover:bg-green-700 button-hover-effect"
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Submit Application"}
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
};

const SuccessComponent = () => {
  return (
    <div className="flex flex-col gap-6 animate-fade-in-up">
      <div className="flex flex-col items-center justify-center gap-2">
        <LaptopMinimalCheck className="text-green-500 w-[100px] h-[100px]" />
        <h1 className="text-2xl font-bold text-center">
          Application submitted successfully
        </h1>
      </div>
      <p className="text-center">
        Your application has been submitted successfully. You will receive an
        email with the status of your application.
      </p>
    </div>
  );
};

export default ApplyPage;
