import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { AiOutlineHeart } from "react-icons/ai";
import { FiShare2 } from "react-icons/fi";
import { IoIosArrowRoundForward } from "react-icons/io";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { addToWishlist } from "../Services/wishlistService";


const Recommendation = ({ books = [] }) => {
  const navigate = useNavigate();

 
  const handleWishlist = async (bookItem) => {
    try {
      await addToWishlist(bookItem.id);
      toast.success("Added to wishlist");
    } catch (err) {
      console.error(err);
      toast.error("Unable to add to wishlist");
    }
  };

  
  const handleAddToCart = async (bookItem) => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:8080/cart/add",
        {
          book_id: bookItem.id,
          items: 1,
          discountPercent: 0,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Added to cart successfully");
    } catch (err) {
      console.error(err);
      toast.error("Try again!");
    }
  };

  return (
    <div className="recommendation-section p-8">
    
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Recommendations for you</h1>
        <button
          onClick={() => navigate("/shop")}
          className="hidden md:flex text-[#AD7D42] border border-[#AD7D42] px-4 py-2 rounded-2xl items-center gap-2 hover:bg-[#AD7D42] hover:text-white transition"
        >
          View All <IoIosArrowRoundForward className="text-2xl" />
        </button>
      </div>

    
      {books.length > 0 && (
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          loop={books.length > 1}
          navigation
          autoplay={{ delay: 3000, disableOnInteraction: true }}
          breakpoints={{
            640: { slidesPerView: 2, loop: books.length > 2 },
            1024: { slidesPerView: 4, loop: books.length > 4 },
          }}
        >
          {books.map((book) => (
            <SwiperSlide key={book.id}>
              <div className="border-2 h-[420px] mx-auto rounded-xl shadow-md p-4 flex flex-col items-center mt-2 relative bg-white">
                
                <img
                  src={book.imageUrl}
                  
                  alt={book.title}
                  className="w-full h-56 object-cover rounded-md"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/150";
                  }}
                />

                <h2 className="mt-3 text-center text-lg font-medium text-gray-700 line-clamp-1">
                  {book.title}
                </h2>
                <h3 className="text-md font-semibold text-gray-900 mt-1">₹ {book.price}</h3>

                {/* Quick Action Overlay Buttons */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button
                    className="bg-white p-2 rounded-full shadow-md hover:scale-110 hover:bg-pink-100 transition"
                    onClick={() => handleWishlist(book)}
                    title="Add to Wishlist"
                  >
                    <AiOutlineHeart className="w-5 h-5 text-red-500" />
                  </button>

                  <button 
                    className="bg-white p-2 rounded-full shadow-md hover:scale-110 hover:bg-blue-100 transition"
                    title="Share"
                  >
                    <FiShare2 className="w-5 h-5 text-blue-500" />
                  </button>
                </div>

              
                <button
                  onClick={() => handleAddToCart(book)}
                  className="bg-blue-600 text-white mt-auto w-full py-2 rounded-xl hover:bg-blue-700 transition-all duration-200 font-medium"
                >
                  Add to Cart
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {/* Mobile View All Button */}
      <button
        onClick={() => navigate("/shop")}
        className="flex md:hidden items-center justify-center bg-[#AD7D42] h-10 w-full text-white rounded-2xl mt-6"
      >
        View All <IoIosArrowRoundForward className="ml-2 text-2xl" />
      </button>
    </div>
  );
};

export default Recommendation;