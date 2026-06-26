import React, { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";

// ---- Dropdown option lists (swap these for your real data / API results) ----

const ageOptions = Array.from({ length: 43 }, (_, i) => String(18 + i)); // 18 - 60

const heightOptions = (() => {
  const list = [];
  for (let feet = 4; feet <= 6; feet++) {
    for (let inch = 0; inch <= 11; inch++) {
      if (feet === 6 && inch > 6) break;
      list.push(`${feet}'${String(inch).padStart(2, "0")}"`);
    }
  }
  return list;
})();

const educationOptions = [
  "Below SSC",
  "SSC",
  "HSC",
  "Diploma",
  "Graduate",
  "Post Graduate",
  "Doctorate / Ph.D",
  "Other",
];

const occupationTypeOptions = [
  "Govt Service",
  "Private Service",
  "Business",
  "Self Employed",
  "Professional",
  "Not Working",
  "Other",
];

const cityOptions = [
  "A.NAGAR",
  "AMRAVATI",
  "AURANGABAD",
  "BEED",
  "BHANDARA",
  "BULDHANA",
  "CHANDRAPUR",
  "DHULE",
  "JALGAON",
  "JALNA",
  "KOLHAPUR",
  "LATUR",
  "MUMBAI",
  "NAGPUR",
  "NANDED",
  "NASHIK",
  "OSMANABAD",
  "PALGHAR",
  "PUNE",
  "RAIGAD",
  "RATNAGIRI",
  "SANGLI",
  "SATARA",
  "SOLAPUR",
  "THANE",
  "WARDHA",
  "YAVATMAL",
];

const incomeOptions = [
  "Below 2 Lakh",
  "2 - 4 Lakh",
  "4 - 8 Lakh",
  "8 - 16 Lakh",
  "16 - 25 Lakh",
  "25 Lakh & Above",
];

const initialFormData = {
  gender: "Female",
  maritalStatus: "Unmarried",
  ageFrom: "20",
  ageTo: "27",
  heightFrom: "4'00\"",
  heightTo: "",
  mangalik: true,
  education: "Post Graduate",
  occupationType: "Private Service",
  occupationPlace: "A.NAGAR",
  incomeRange: "8 - 16 Lakh",
  nativePlace: "AMRAVATI",
};

// ---- Reusable field components ----

function RadioGroup({ label, name, options, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-bold text-slate-800 mb-2.5">
        {label}
      </label>
      <div className="flex items-center gap-6">
        {options.map((opt) => (
          <label
            key={opt}
            className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
          >
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={onChange}
              className="w-4 h-4 accent-blue-600 cursor-pointer"
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

function TextField({ label, name, value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-sm font-bold text-slate-800 mb-2.5">
        {label}
      </label>

      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-white border border-gray-300 rounded-sm px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-shadow"
      />
    </div>
  );
}

function CheckboxField({ sectionLabel, label, name, checked, onChange }) {
  return (
    <div>
      <label className="block text-sm font-bold text-slate-800 mb-2.5">
        {sectionLabel}
      </label>
      <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          className="w-4 h-4 accent-blue-600 rounded-sm cursor-pointer"
        />
        {label}
      </label>
    </div>
  );
}

// ---- Main page ----

export default function SingleIdSearch() {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Hook this up to your search / results API or route
    console.log("Matching search submitted:", formData);
  };

  const handleReset = () => {
    setFormData(initialFormData);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white border border-gray-200 px-6 py-8 sm:px-10 sm:py-10">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-800">
          Single Id <span className="text-slate-400 font-normal">/</span>{" "}Search
        </h1>
        <hr className="mt-4 mb-8 border-gray-200" />

        <form onSubmit={handleSubmit} className="space-y-7">
         

          <div className=" w-[1000px] grid lg:grid-cols-2 gap-x-10 gap-y-7 flex justify-center">
            <TextField
  label="Single Registration ID Search"
  name="singleIdSearch"
  onChange={handleChange}
  placeholder="Single Registration ID Search"
/>
            <div />
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <button
              type="submit"
              className="bg-gradient-to-b from-[#ffdf7e] to-[#f0b429] text-[#3a0613] font-bold py-3 rounded-sm shadow-lg hover:shadow-xl transition-all"
            >
              Submit Form
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="bg-gradient-to-b from-[#ffdf7e] to-[#f0b429] text-[#3a0613] font-bold py-3 rounded-sm shadow-lg hover:shadow-xl transition-all"
            >
              Reset Form
            </button>
          </div>
        </form>
      </div>

      {/* Floating chat button */}
      <button
        type="button"
        aria-label="Chat with us"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-b from-[#a0552c] to-[#7a3f1f] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
}