import React, { useState } from "react";
import CategoryList from "./CategoryList";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import listicon from "../../assets/images/collections_page/listicon.png";

function CategorySection({ handleCategoryId, isCategoryOpen, selectedCategoryName }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // ✅ Handle category select
  const handleCategorySelect = (id, name) => {
    handleCategoryId(id, name);
    setIsDropdownOpen(false);
  };

  return (
    <div className="relative w-[60%] min-h-[70vh]  md:w-[45%] lg:w-[30.65%] lg:min-h-[150vh] shadow-xl rounded-[1vw]">
      {/* ✅ Header Section */}

      {/* ✅ Category List Section (Responsive) */}
      <div
        className="transition-all  w-full  mt-[2%] py-[5%] duration-300 overflow-hidden  lg:max-h-full"
      >
        <div className="w-[95%] h-full bg-[#f4f4f4] mx-auto rounded-[2vw] lg:rounded-[1.5vw]  p-[4vw] lg:p-[1.2vw] shadow-sm overflow-y-auto lg:overflow-visible">
          <div className="flex justify-center">
            <h5 className="text-[#6C090E] text-[5vw] md:text-[4vw] lg:text-[2.5vw] font-semibold mb-[3vw] lg:mb-[1vw] text-center lg:text-left">
            Categories
          </h5>
          </div>

          <CategoryList
            onFirstCategorySelect={handleCategorySelect}
            isCategoryOpen={isCategoryOpen || isDropdownOpen}
            hideSubCategories={!isDropdownOpen && window.innerWidth < 1024}
          />
        </div>
      </div>
    </div>
  );
}

export default CategorySection;
