import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; 
// import { FaHeart,  FaShoppingCart, FaSearchPlus } from "react-icons/fa";
import { FaHeart,  FaShoppingCart, FaSearchPlus, FaShareAlt } from "react-icons/fa";


const products = [
  {
    name: "Banarasee Handwoven Broad Border Zari Jaal Design Tissue Saree Blue Pink",
    path: "/card_detail",

    price: "₹6,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_7096_0be3f13d-aa60-4bbc-a23b-f027021ebf56.jpg?v=1703504409",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_71081.jpg?v=1703504442",
  },
  {
    name: "Banarasee Handwoven Broad Border Tissue Saree With Embroidered Floral Buta Pink",
    path: "/card_detail",

    price: "₹7,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_6877.jpg?v=1698917686",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_2307.jpg?v=1706013439",
  },
  {
    name: "Handloom MulM Cotton Hand Block Print Saree Black White",
    path: "/card_detail",

    price: "₹5,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_0151.jpg?v=1711540907",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_0145.jpg?v=1711540907",
  },
  {
    name: "Banarasee Semi Chiffon Saree With Antique Gold Zari Work Maroon",
    path: "/card_detail",

    price: "₹8,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_3598_1400x.jpg?v=1690611586",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_3603_b0b4aaa1-dce3-4790-8820-187d0cf3ca8a_1400x.jpg?v=1690611598",
  },
  {
    name: "Banarasee Handwoven Plain Tissue Skirt Border Saree Grey",
    path: "/card_detail",

    price: "₹7,999",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_3260_1400x.jpg?v=1690955457",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_3266_1400x.jpg?v=1690955457",
  },
];

const Best_Selling = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 py-12 bg-gray-50">
      {/* Title */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 sm:mb-4">
        Best Selling Sarees From Banarasee
      </h1>

      {/* Subtitle */}
      <p className="text-center text-gray-600 mb-8 sm:mb-10 text-sm sm:text-base">
        Only Community love those design !
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {products.map((product, idx) => (
          <div
            key={idx}
            onClick={() => product.path && navigate(product.path)}
            className="group cursor-pointer relative bg-white rounded-xl shadow-md 
            hover:shadow-[0_8px_30px_rgba(255,0,0,0.25)] transition-all duration-300 p-3"
          >
            {/* Heart Icon */}
            <div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-red-100 z-10">
              <FaHeart className="text-red-500 text-lg" />
            </div>

            {/* Product Image */}
            <div className="relative w-full overflow-hidden rounded-lg">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-[260px] object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
              />
              <img
                src={product.hoverImg}
                alt={`${product.name}-hover`}
                className="absolute top-0 left-0 w-full h-[330px] object-cover opacity-0 transition-opacity duration-500 rounded-xl group-hover:opacity-100"
              />
            </div>

            {/* Stars */}
            <div className="flex justify-start mt-3 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            {/* Brand Name */}
            <p className="text-red-700 font-semibold mt-2">Banarasee</p>

            {/* Product Info */}
            <p className="font-medium text-gray-900 text-sm sm:text-base">
              {product.name}
            </p>

            <p className="text-gray-700 py-1 text-xs sm:text-sm">
              {product.price}
            </p>

            {/* Action Icons Row */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-4">
                <FaShoppingCart className="text-gray-700 hover:text-red-600 cursor-pointer text-lg" />
                <FaSearchPlus className="text-gray-700 hover:text-red-600 cursor-pointer text-lg" />
                <FaShareAlt className="text-gray-700 hover:text-red-600 cursor-pointer text-lg transition" />
              </div>

              <button className="bg-red-700 text-white px-3 py-1 rounded-md text-xs hover:bg-red-800 transition">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="flex justify-center mt-8 sm:mt-10">
        <button
          onClick={() => navigate("/productspage")}
          className="bg-red-700 text-white px-6 py-2 rounded-md hover:bg-red-800 transition text-sm sm:text-base"
        >
          View All
        </button>
      </div>
    </div>
  );
};

export default Best_Selling;
