import React, { useEffect, useRef, useState } from 'react';
import { useParams } from "react-router-dom";
import Nav from "../../components/nav/Nav";
import MobileNav from '../../components/nav/MobileNav';
import ProductSmallImageCard from './ProductSmallImageCard';
import RelatedItemsCard from './RelatedItemsCard';
import Footer from '../home/homeitems/Footer';
import carticon from "../../assets/images/productdetail/carticon.png";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { addCart, checkoutSession, getRelatedProduct, getSingleProduct } from '../../API/userApi';
import { loadStripe } from '@stripe/stripe-js';

function ProductDetail() {

  const { id } = useParams();
  const [products, setProducts] = useState({});
  const [categoryId, setCategoryId] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const scrollContainerRef = useRef(null);
  const userId = localStorage.getItem("userId");

  const stripePromise = loadStripe("pk_test_51SKvYGENUDBxwMcPbACxGGAhWGMgVOUPiDCgJxNYOIHe49kHrxp3i3spJM5B3XXo1b2APUejMdPMqwradlutXfZo00I4FbGhTc");

  useEffect(() => {
    if (id) {
      const fetchProducts = async () => {
        try {
          const data = await getSingleProduct(id);
          setProducts(data);
          setCategoryId(data.categoryId);
          if (data.images && data.images.length > 0) {
            setSelectedImage(data.images[0]);
          }
        } catch (error) {
          console.error("Error fetching product:", error);
        }
      };
      fetchProducts();
    }
  }, [id]);

  useEffect(() => {
    if (categoryId) {
      const fetchRelatedProducts = async () => {
        try {
          const data = await getRelatedProduct(categoryId);
          setRelatedProducts(data.data);
        } catch (error) {
          console.error("Error fetching related products:", error);
        }
      };
      fetchRelatedProducts();
    }
  }, [categoryId]);

  const addToCart = async (productId) => {
    try {
      const data = await addCart(userId, productId, quantity);
      console.log("Cart updated:", data);
      alert("Product added to cart!");
    } catch (error) {
      alert("Failed to add to cart.");
    }
  };

  const decrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  const increase = () => setQuantity((prev) => prev + 1);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.children[0]?.offsetWidth + 14;
      container.scrollBy({ left: -cardWidth * 3, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.children[0]?.offsetWidth + 14;
      container.scrollBy({ left: cardWidth * 3, behavior: 'smooth' });
    }
  };

  const makePayment = async (product, quantity) => {
    try {
      const stripe = await stripePromise;
      const productData = {
        productId: product._id,
        productName: product.productName,
        rate: product.rate,
        discountedRate: product.discountedRate,
        quantity: quantity,
        totalDiscountValue: product.discountedRate,
      };
      const body = { products: [productData] };
      const response = await checkoutSession(body);
      const sessionUrl = response.data.url;
      if (sessionUrl) window.location.href = sessionUrl;
      else console.error("No session URL returned");
    } catch (error) {
      console.error("Payment error:", error);
      alert("Something went wrong with payment. Please try again.");
    }
  };

  return (
    <>
      {/* ✅ Navbar fixed on top */}
      <header className=" top-0 left-0 w-full z-50 bg-white shadow-md">
        <div className="hidden lg:block">
          <Nav />
        </div>
        <div className="block lg:hidden">
          <MobileNav />
        </div>
      </header>

      {/* ✅ Main Section below Navbar */}
      <main className="pt-[10vh] md:pt-[13vh] px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between w-full">
          {/* Left Side - Product Images */}
          <div className="md:w-[50%] w-full mb-8 md:mb-0">
            <div className="relative w-full">
              <div
                className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md cursor-pointer"
                onClick={() => addToCart(products._id)}
              >
                <img src={carticon} alt="Add to cart" className="w-8 h-8" />
              </div>

              <img
                src={selectedImage}
                alt={products.productName}
                className="w-full rounded-lg object-cover"
              />

              {/* Thumbnails */}
              <div className="flex justify-center gap-3 mt-4 flex-wrap">
                {products.images?.map((img, idx) => (
                  <ProductSmallImageCard
                    key={idx}
                    image={img}
                    isSelected={selectedImage === img}
                    onClick={() => setSelectedImage(img)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Product Details */}
          <div className="md:w-[45%] w-full flex flex-col gap-6">
            <div>
              <p className="text-gray-500 font-semibold text-base md:text-lg">
                {products.brandName}
              </p>
              <h1 className="text-2xl md:text-3xl font-semibold mt-2">
                {products.productName}
              </h1>
              <p className="text-gray-600 mt-2 text-sm md:text-base">
                {products.subTitle}
              </p>
              <p className="text-gray-500 mt-2 text-sm">(4.5/5 • 120 reviews)</p>

              <div className="flex items-center gap-3 mt-4">
                <p className="line-through text-gray-500 text-sm">
                  AED {products.rate}
                </p>
                <p className="text-[#7C0101] text-3xl font-bold">
                  AED {products.discountedRate}
                </p>
              </div>
            </div>

            {/* Quantity & Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <div className="flex items-center border rounded-lg w-full sm:w-1/2 justify-between px-4 py-2">
                <button onClick={decrease} disabled={quantity === 1}>
                  <FaMinus />
                </button>
                <p className="text-lg font-semibold">{quantity}</p>
                <button onClick={increase}>
                  <FaPlus />
                </button>
              </div>

              <button
                onClick={() => addToCart(products._id)}
                className="bg-gray-200 hover:bg-gray-300 rounded-lg px-4 py-2 w-full sm:w-1/2 flex justify-center items-center gap-2"
              >
                <img src={carticon} alt="" className="h-5 w-5" />
                <span className="font-semibold">Add to Cart</span>
              </button>
            </div>

            <button
              onClick={() => makePayment(products, quantity)}
              className="bg-black text-white rounded-lg py-3 mt-3 font-semibold w-full"
            >
              Buy Now
            </button>

            {/* Description */}
            <div className="mt-5">
              <h3 className="font-semibold text-lg">Description</h3>
              <p
                className={`text-gray-700 text-sm mt-2 transition-all duration-300 ${
                  expanded ? "" : "line-clamp-3"
                }`}
              >
                {products.discription}
              </p>
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-blue-600 underline text-sm mt-1"
              >
                {expanded ? "Show Less" : "Read More"}
              </button>
            </div>
          </div>
        </div>

        {/* Related Items Section */}
        <section className="mt-12">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg md:text-xl">
              You may also like
            </h2>
            <div className="flex gap-2">
              <button
                onClick={scrollLeft}
                className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
              >
                ◀
              </button>
              <button
                onClick={scrollRight}
                className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
              >
                ▶
              </button>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide"
          >
            {relatedProducts.map((product) => (
              <div key={product._id} className="flex-shrink-0 w-1/3 sm:w-1/4">
                <RelatedItemsCard
                  image={product.images[0]}
                  title={product.productName}
                  itemLink={product._id}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div className="mt-16">
          <Footer />
        </div>
      </main>
    </>
  );
}

export default ProductDetail;
