import React, { useState } from "react";

/**
 * DivorcedBrides.jsx
 * ---------------------------------------------------------
 * Listing page for divorced bride profiles - Compact Card Approach
 * Brand Colors:
 *   - Maroon  (#6B0F2B)  -> headers, buttons, primary text
 *   - Gold    (#F2C14E)  -> accents, highlighted CTAs
 *   - Cream   (#FBF1DC)  -> page background
 * ---------------------------------------------------------
 */

const divorcedBridesData = [
  {
    id: "FD113102",
    surname: "SHARMA",
    photo: "https://placehold.co/240x320/6B0F2B/F2C14E?text=Photo",
    dor: "21/06/26",
    birthDate: "18/05/1992",
    height: "5.04",
    residence: "DELHI",
    nativeDistrict: "DELHI",
    education: "M.A. ENGLISH LITERATURE",
    occupation: "Content Writer, Delhi / 9 Lakh PA",
  },
  {
    id: "FD113101",
    surname: "VERMA",
    photo: "https://placehold.co/240x320/6B0F2B/F2C14E?text=Photo",
    dor: "21/06/26",
    birthDate: "22/09/1991",
    height: "5.02",
    residence: "MUMBAI",
    nativeDistrict: "BIHAR",
    education: "B.Sc. IT",
    occupation: "IT Analyst, Mumbai / 12 Lakh PA",
  },
  {
    id: "FD113100",
    surname: "REDDY",
    photo: "https://placehold.co/240x320/6B0F2B/F2C14E?text=Photo",
    dor: "20/06/26",
    birthDate: "08/11/1990",
    height: "5.06",
    residence: "HYDERABAD",
    nativeDistrict: "HYDERABAD",
    education: "MBA FINANCE",
    occupation: "Financial Analyst, Hyderabad / 11 Lakh PA",
  },
  {
    id: "FD113099",
    surname: "SINGH",
    photo: "https://placehold.co/240x320/6B0F2B/F2C14E?text=Photo",
    dor: "19/06/26",
    birthDate: "15/03/1989",
    height: "5.05",
    residence: "PUNE",
    nativeDistrict: "RAJASTHAN",
    education: "B.E. CIVIL",
    occupation: "Civil Engineer, Pune / 10 Lakh PA",
  },
  {
    id: "FD113098",
    surname: "GUPTA",
    photo: "https://placehold.co/240x320/6B0F2B/F2C14E?text=Photo",
    dor: "18/06/26",
    birthDate: "02/07/1993",
    height: "5.07",
    residence: "BENGALURU",
    nativeDistrict: "MADHYA PRADESH",
    education: "M.SC COMPUTER SCIENCE",
    occupation: "Software Developer, Bengaluru / 14 Lakh PA",
  },
  {
    id: "FD113097",
    surname: "RAO",
    photo: "https://placehold.co/240x320/6B0F2B/F2C14E?text=Photo",
    dor: "17/06/26",
    birthDate: "28/12/1988",
    height: "5.03",
    residence: "CHENNAI",
    nativeDistrict: "TAMIL NADU",
    education: "B.Pharm",
    occupation: "Pharmacist, Chennai / 7 Lakh PA",
  },
  {
    id: "FD113096",
    surname: "JOSHI",
    photo: "https://placehold.co/240x320/6B0F2B/F2C14E?text=Photo",
    dor: "16/06/26",
    birthDate: "10/08/1991",
    height: "5.04",
    residence: "NAGPUR",
    nativeDistrict: "NAGPUR",
    education: "M.COM",
    occupation: "Accountant, Nagpur / 6.5 Lakh PA",
  },
  {
    id: "FD113095",
    surname: "KULKARNI",
    photo: "https://placehold.co/240x320/6B0F2B/F2C14E?text=Photo",
    dor: "15/06/26",
    birthDate: "05/04/1990",
    height: "5.06",
    residence: "NASHIK",
    nativeDistrict: "NASHIK",
    education: "B.A. PSYCHOLOGY",
    occupation: "HR Executive, Nashik / 8 Lakh PA",
  },
];

/* ---------- Compact UI Components ---------- */

function CompactInfoBadge({ icon, label, value }) {
  return (
    <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded-md border border-gray-200 hover:border-amber-300 transition-colors">
      <span className="text-[#6B0F2B] text-sm">{icon}</span>
      <div className="flex items-center gap-1">
        <span className="text-[10px] text-gray-500">{label}:</span>
        <span className="text-xs font-medium text-gray-800">{value}</span>
      </div>
    </div>
  );
}

function DivorcedBrideCardCompact({ bride, onViewDetails }) {
  return (
    <div className="group relative bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-amber-100 hover:border-amber-300">
      {/* Gold accent bar */}
      <div className="h-1 bg-gradient-to-r from-amber-300 via-amber-500 to-amber-300" />

      <div className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Photo Section - Smaller */}
          <div className="relative flex-shrink-0 self-center sm:self-auto">
            <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-lg overflow-hidden shadow-md">
              <img
                src={bride.photo}
                alt={`${bride.id} ${bride.surname} profile`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#6B0F2B]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            {/* ID badge - smaller */}
            <div className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 bg-[#6B0F2B] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md whitespace-nowrap">
              {bride.id}
            </div>
            {/* Divorced Badge */}
            <div className="absolute top-1 right-1 bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow-md">
              Divorced
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 min-w-0">
            {/* Header - Compact */}
            <div className="flex flex-wrap items-start justify-between gap-1 mb-2">
              <div>
                <h3 className="text-lg font-bold text-[#6B0F2B] flex items-center gap-1.5">
                  {bride.surname}
                  <span className="text-xs font-normal text-gray-500">
                    ({bride.id})
                  </span>
                </h3>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <span className="text-[#F2C14E] text-[8px]">◆</span> 
                  Registered: {bride.dor}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onViewDetails?.(bride)}
                className="bg-[#6B0F2B] hover:bg-[#8B1538] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-105"
              >
                View Profile
              </button>
            </div>

            {/* Info Grid - Compact */}
            <div className="flex flex-wrap gap-1.5 mb-2">
              <CompactInfoBadge icon="🎂" label="Birth" value={bride.birthDate} />
              <CompactInfoBadge icon="📏" label="Height" value={`${bride.height}ft`} />
              <CompactInfoBadge icon="📍" label="Residence" value={bride.residence} />
              <CompactInfoBadge icon="🏠" label="Native" value={bride.nativeDistrict} />
              <CompactInfoBadge icon="🎓" label="Education" value={bride.education} />
              <CompactInfoBadge icon="💼" label="Occupation" value={bride.occupation} />
            </div>

            {/* Action Buttons - Compact */}
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <button
                type="button"
                className="bg-[#F2C14E] hover:bg-amber-400 text-[#6B0F2B] text-xs font-semibold px-3 py-1 rounded-full transition-colors shadow-sm hover:shadow-md"
              >
                Express Interest
              </button>
              <span className="text-xs text-gray-300">|</span>
              <button className="text-[10px] text-gray-400 hover:text-[#6B0F2B] transition-colors">
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Main Page Component ---------- */

export default function DivorcedBrides({ brides = divorcedBridesData, onViewDetails }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBy, setFilterBy] = useState("all");

  // Filter brides based on search
  const filteredBrides = brides.filter((bride) => {
    const searchLower = searchTerm.toLowerCase();
    const matchSearch = 
      bride.id.toLowerCase().includes(searchLower) ||
      bride.surname.toLowerCase().includes(searchLower) ||
      bride.residence.toLowerCase().includes(searchLower) ||
      bride.education.toLowerCase().includes(searchLower);
    
    if (filterBy === "all") return matchSearch;
    if (filterBy === "pune") return matchSearch && bride.residence === "PUNE";
    if (filterBy === "mumbai") return matchSearch && bride.residence === "MUMBAI";
    if (filterBy === "delhi") return matchSearch && bride.residence === "DELHI";
    if (filterBy === "bengaluru") return matchSearch && bride.residence === "BENGALURU";
    return matchSearch;
  });

  const visibleBrides = filteredBrides.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-[#FBF1DC]">
      {/* Compact Header */}
      <div className="relative bg-gradient-to-br from-[#6B0F2B] via-[#8B1538] to-[#4A0A1E] text-white">
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
                <span className="text-[#F2C14E] text-sm">●</span>
                Divorced Brides
                <span className="text-[#F2C14E] text-sm">●</span>
              </h1>
              <p className="text-amber-200/80 text-xs mt-0.5">
                Find your perfect life partner
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <span className="text-amber-300 text-xs font-medium">
                {filteredBrides.length} Profiles
              </span>
            </div>
          </div>

          {/* Search & Filter - Compact */}
          <div className="mt-4 flex flex-col sm:flex-row gap-2">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search by ID, Name, City..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 pl-9 rounded-full bg-white/95 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#F2C14E] transition-all"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
                🔍
              </span>
            </div>
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="px-4 py-2 rounded-full bg-white/95 text-gray-800 text-sm border-0 focus:outline-none focus:ring-2 focus:ring-[#F2C14E] transition-all cursor-pointer"
            >
              <option value="all">All Locations</option>
              <option value="pune">Pune</option>
              <option value="mumbai">Mumbai</option>
              <option value="delhi">Delhi</option>
              <option value="bengaluru">Bengaluru</option>
              <option value="others">Others</option>
            </select>
          </div>
        </div>

        {/* Decorative Gold Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 16C240 32 480 0 720 16C960 32 1200 0 1440 16V32H0V16Z" fill="#FBF1DC" />
          </svg>
        </div>
      </div>

      {/* Instruction Note - Compact */}
      <div className="relative max-w-7xl mx-auto px-4 mt-1">
        <div className="bg-white rounded-xl shadow-sm p-3 border-l-4 border-[#F2C14E]">
          <div className="flex items-start gap-2">
            <span className="text-lg text-[#F2C14E]">💡</span>
            <div className="text-xs text-gray-600 leading-relaxed">
              <p>
                Reference list of divorced bride profiles. Use <strong className="text-[#6B0F2B]">Simple Search</strong> to find matching profiles. 
                Click <strong className="text-[#6B0F2B]">Express Interest</strong> for contact details after login.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Grid - Compact Cards */}
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
        {visibleBrides.length > 0 ? (
          visibleBrides.map((bride) => (
            <DivorcedBrideCardCompact key={bride.id} bride={bride} onViewDetails={onViewDetails} />
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-lg font-semibold text-[#6B0F2B]">No Profiles Found</h3>
            <p className="text-sm text-gray-500 mt-1">Try adjusting your search criteria</p>
          </div>
        )}
      </div>

      {/* Load More Section - Compact */}
      {visibleCount < filteredBrides.length && (
        <div className="flex flex-col items-center gap-2 pb-10">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 6)}
            className="group relative bg-white border-2 border-[#6B0F2B] text-[#6B0F2B] hover:bg-[#6B0F2B] hover:text-white px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-xl transform hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              अधिक प्रोफाइल पाहा
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </button>
          <span className="text-[10px] text-gray-400">
            Showing {visibleCount} of {filteredBrides.length} profiles
          </span>
        </div>
      )}
    </div>
  );
}