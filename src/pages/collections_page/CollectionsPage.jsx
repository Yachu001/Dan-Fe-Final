import React, { useEffect, useState, useRef } from 'react';
import Nav from '../../components/nav/Nav';
import MobileNav from '../../components/nav/MobileNav';
import listicon from "../../assets/images/collections_page/listicon.png";
import listiconcenter from "../../assets/images/collections_page/listiconcenter.png";
import searchicon from "../../assets/images/collections_page/searchicon.png";
import ProductList from './ProductList';
import CategoryList from './CategoryList';
import { getCategorybasedProduct, getSearch } from '../../API/userApi';
import { useNavigate } from "react-router-dom";
import Footer from '../home/homeitems/Footer';

function CollectionsPage() {
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const [products, setProducts] = useState([]);
  const [firstCategoryId, setFirstCategoryId] = useState("");
  const [totalProducts, setTotalProducts] = useState(0);
  const [selectedCategoryName, setSelectedCategoryName] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("");

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  const dropDownRef = useRef(null);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortOptions = ["Popularity", "Newest", "Best Rated", "Price: High to Low", "Price: Low to High"];

  // 🔹 Fetch initial category (first one)
  useEffect(() => {
    const fetchInitialCategory = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}users/getcategory`);
        const data = await res.json();
        if (data && data.length > 0) {
          setFirstCategoryId(data[0]._id);
          setSelectedCategoryName(data[0].categoryName);
        }
      } catch (error) {
        console.error("Error fetching initial category:", error);
      }
    };

    fetchInitialCategory();
  }, []);

  // 🔹 Fetch products when category changes
  useEffect(() => {
    if (firstCategoryId) {
      const fetchProducts = async () => {
        try {
          const data = await getCategorybasedProduct(firstCategoryId);
          setProducts(data);
        } catch (error) {
          console.error("Error fetching category products:", error);
        }
      };
      fetchProducts();
    }
  }, [firstCategoryId]);

  // 🔹 Handle category select from child
  const handleCategoryId = (id, name) => {
    setFirstCategoryId(id);
    setSelectedCategoryName(name);
  };

  // 🔹 Handle search input
  const handleChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      return;
    }
    try {
      const res = await getSearch(value);
      setResults(res || []);
    } catch (error) {
      console.error("Error searching:", error);
    }
  };

  // 🔹 Sort dropdown toggle
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    setSelectedFilter(option);
  };

  // 🔹 Responsive category open/close
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsCategoryOpen(true);
      } else {
        setIsCategoryOpen(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const categoryToggle = () => setIsCategoryOpen((prev) => !prev);

  return (
    <>
      <div className='relative w-full aspect-[1440/1663] pt-[10.9%] mb-[3vw]'>
        {/*  Responsive Navbar */}
        <div className="hidden lg:block">
          <Nav />
        </div>
        <div className="block lg:hidden">
          <MobileNav />
        </div>

        <div className="w-full h-full flex flex-col justify-between">
          {/* 🔹 Top bar */}
          <div className={`w-full h-[4.98%] flex justify-between ${isCategoryOpen ? 'pl-[29.5%] pr-[3%]' : 'pl-[3.6%] pr-[6.6%]'}`}>
            <div className="h-full w-[22.43%] flex justify-between gap-[1vw] items-start">
              <button
                onClick={categoryToggle}
                className="w-[23%] aspect-[52/50] bg-[#F2ECEC] rounded-[.5vw] flex justify-center items-center shadow-md"
              >
                <img src={listicon} alt="" className='w-[100%] md:w-[60%] aspect-square' />
              </button>

              <div ref={dropDownRef} className="w-full  md:w-[79%] aspect-[226/60] flex flex-col justify-between">
                <div className={`h-[51.6%]  ${isCategoryOpen ? 'w-[150%]' : ' w-[120%] md:w-full'} flex items-center`}>
                  <h5 className={`text-[#803314] font-semibold ${isCategoryOpen ? 'text-[1.9vw] hidden md:block' : 'text-[2vw] md:text-[1.8vw]'}`}>
                    {selectedCategoryName || "Categories"}
                  </h5>
                </div>
                <div className={`w-full ${ isCategoryOpen ? "hidden md:block": null } h-[30%] bg-white flex items-center`}>
                  <p className={`text-[1.5vw] md:text-[1.1vw] font-semibold`}>
                    Showing all {totalProducts || 0} results
                  </p>
                </div>
              </div>
            </div>

            {/* 🔹 Search + Sort */}
            <div className="relative h-full w-[39.3%] flex justify-between items-center">
              <div className="w-[87.4%] h-full flex justify-center items-center">
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="w-full h-[75%] px-[3.5%] flex rounded-[.5vw] shadow-xl text-black"
                >
                  <button
                    type="submit"
                    className="w-[7.75%] h-full flex justify-center items-center"
                  >
                    <img src={searchicon} alt="" className="w-[90%] aspect-square" />
                  </button>
                  <div className="w-[92.25%] h-full flex justify-start items-center px-[1vw]">
                    <input
                      type="text"
                      placeholder="Search"
                      value={query}
                      onChange={handleChange}
                      className="text-[1.4vw] text-black px-[1vw] w-full outline-none"
                    />
                  </div>
                </form>

                {/* 🔹 Search Results */}
                {results.length > 0 && (
                  <ul className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto z-10">
                    {results.map((item) => (
                      <li
                        key={item._id}
                        onClick={() => navigate(`/product/${item._id}`)}
                        className="p-3 hover:bg-gray-100 cursor-pointer flex justify-between border-b last:border-b-0"
                      >
                        <span className="text-gray-900 flex justify-center">
                          <img src={item?.images[0]} className="w-[45px] h-[25px] rounded-md object-cover" />
                        </span>
                        <span className="text-gray-900">
                          {item.productName.length > 16 ? item.productName.slice(0, 16) + "..." : item.productName}
                        </span>
                        <span className="text-gray-500 text-sm">
                          {item.brandName.length > 13 ? item.brandName.slice(0, 13) + "..." : item.brandName}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* 🔹 Sort Section */}
              <button
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="w-[9.23%] h-[67.21%] flex justify-center items-center shadow-xl rounded-[.5vw]"
              >
                <img src={listiconcenter} alt="" className='w-[70%] h-[70%]' />
              </button>

              {isSortOpen && (
                <div className="absolute right-[3.5vw] top-[.5vw] w-[54.1%] aspect-[275/314] bg-white shadow-2xl rounded-[1.5vw] z-10 flex items-center justify-center">
                  <ul className="py-2 w-[92%] h-[87.5%] flex flex-col justify-between">
                    {sortOptions.map((option) => (
                      <li
                        key={option}
                        onClick={() => handleSelect(option)}
                        className={`px-4 py-2 cursor-pointer hover:bg-gray-100 font-semibold text-[1.3vw] ${
                          selectedFilter === option ? "shadow shadow-black/10 rounded-[1vw] text-[#BC7050]" : ""
                        }`}
                      >
                        {option}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* 🔹 Products + Category */}
          {!isCategoryOpen ? (
            <div className="w-full h-[92.89%] flex justify-end pl-[3.6%] pr-[6.6%]">
              <div className="h-full w-[95.1%]">
                <ProductList productLengthdata={setTotalProducts} productData={products} />
              </div>
            </div>
          ) : (
            <div className="w-full h-[92.89%] flex justify-end pl-[2.77%] pr-[2.77%]">
              <div className="w-full flex justify-between">
                <div className="relative w-[30.65%] h-full">
                  <div className="absolute top-[-1.3vw] left-1/2 -translate-x-1/2 w-[27.64%] aspect-[115/36]">
                    <h5 className='text-[#6C090E] text-[1.7vw] font-semibold'>Categories</h5>
                  </div>
                  <div className="w-full h-[2.9%]" />
                  <div className="w-full h-[97.1%] bg-[#f4f4f4] rounded-[1.5vw]">
                    <CategoryList
                      onFirstCategorySelect={handleCategoryId}
                      isCategoryOpen={isCategoryOpen}
                    />
                  </div>
                </div>

                <div className="w-[66.75%] h-full">
                  <ProductList productLengthdata={setTotalProducts} productData={products} isOpen={isCategoryOpen} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className='ml-5 mr-5'>
        <Footer />
      </div>
    </>
  );
}

export default CollectionsPage;
