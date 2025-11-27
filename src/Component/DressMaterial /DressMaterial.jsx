

import React from "react";
import { FaStar, FaHeart, FaTruck, FaTags, FaFire } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DressMaterial = () => {
  const navigate = useNavigate();

  const products = [
    {
      name: "Handloom khadi cotton hand dyed batik pattern salwar kameez dupatta set beige yellow",
      price: "₹6,499",
      path: "/card_detail",
      stock: true,
      badge: "New Arrival",
      img: "https://www.banarasee.in/cdn/shop/products/DSC_0885_47db8e91-9380-4ced-8d2a-c31c7980ec82_720x.jpg?v=1641557097",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/products/DSC_0886_b4de85a5-bc68-452a-b03d-f86230ae47f7_720x.jpg?v=1641557097",
    },
    {
      name: "Banarasee salwar kameez cotton silk resham buti woven fabric peach",
      price: "₹7,499",
      path: "/card_detail",
      stock: false,
      badge: "Trending",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_0947_e2b783f3-264e-499c-8576-9c57bbc2ede5_720x.jpg?v=1690285987",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/files/IMG_0948_995ecc3c-5f9e-41f9-a6a3-1d3676d71a5b_720x.jpg?v=1690285986",
    },
    {
      name: "Banarasee semi katan silk salwar kameez fabric with dupatta zari work grey",
      price: "₹5,499",
      path: "/card_detail",
      stock: true,
      badge: "Bestseller",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_0268_720x.jpg?v=1712657574",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/files/IMG_0258_7f6dae99-c383-4fe5-8308-fb2ebc52c0b0_720x.jpg?v=1712657574",
    },
    {
      name: "Banarasee chanderi cotton stripes salwar kameez fabric with dupatta yellow",
      price: "₹8,499",
      path: "/card_detail",
      stock: true,
      badge: "New Arrival",
      img: "https://www.banarasee.in/cdn/shop/products/DSC_0340_4b558c0e-9865-4784-ad9d-9fc855c5b24f_600x.jpg?v=1631277555",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/products/DSC_0341_2209734f-abaf-40ae-a251-defed113be49_600x.jpg?v=1631277555",
    },
    {
      name: "banarasee chanderi cotton stripes salwar kameez fabric with dupatta pink",
      price: "₹7,999",
      path: "/card_detail",
      stock: false,
      badge: "Trending",
      img: "https://www.banarasee.in/cdn/shop/products/DSC_0326_0fc4d027-b663-46e2-96c2-190c2eaa8227_600x.jpg?v=1631277113",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/products/DSC_0327_deb916bd-13d0-41e7-abe7-f0ff63d16bad_600x.jpg?v=1631277113",
    },
  ];

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 py-12 bg-gray-50">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-2 text-black">
        Best Selling Dress Material
      </h1>

      <p className="text-center text-gray-600 mb-10">
        Style Yourself with trendiest of the lot
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {products.map((product, idx) => (
          <div
            key={idx}
            onClick={() => navigate(product.path)}
            className="group cursor-pointer bg-white relative rounded-lg shadow hover:shadow-2xl transition-all p-2"
          >
            {/* ⭐ TOP BADGES */}
            {product.badge && (
              <div className="absolute left-3 top-3 z-10 bg-black text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                {product.badge === "Trending" ? <FaFire /> : <FaTags />}
                {product.badge}
              </div>
            )}

            {/* ❤️ HEART ICON */}
            <div className="absolute right-3 top-3 z-10 bg-white rounded-full p-1 shadow">
              <FaHeart className="text-gray-500 group-hover:text-black transition" />
            </div>

            {/* PRODUCT IMAGES */}
            <div className="relative w-full overflow-hidden rounded-md">
              <img
                src={product.img}
                className="w-full h-[330px] object-cover duration-500 group-hover:scale-105"
              />
              <img
                src={product.hoverImg}
                className="absolute w-full h-[330px] top-0 left-0 opacity-0 duration-500 group-hover:opacity-100"
              />
            </div>

            {/* STOCK */}
            <span
              className={`inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full ${
                product.stock
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {product.stock ? "In Stock" : "Out of Stock"}
            </span>

            {/* BRAND + STARS */}
            <div className="flex items-center gap-2 mt-2">
              <p className="text-gray-400 text-xs">Banarasee</p>
              <div className="flex text-yellow-500 text-sm">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
            </div>

            {/* NAME */}
            <p className="font-medium text-gray-900 text-sm mt-2 line-clamp-2">
              {product.name}
            </p>

            {/* PRICE + DELIVERY */}
            <div className="flex justify-between items-center mt-3">
              <p className="text-black font-bold">{product.price}</p>
              <FaTruck className="text-gray-700 text-lg" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={() => navigate("/productspage")}
          className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition"
        >
          View All
        </button>
      </div>
    </div>
  );
};

export default DressMaterial;
