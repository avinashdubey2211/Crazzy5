import React, { useRef } from "react";

const products = [
  {
    name: "Aaradhya-Pink with Maroon Dual Tone Kanchipuram Silk Saree",
    price: "₹8,959.00",
    detail: "Pure Kanchipuram Silk • Handwoven • Perfect for Festive Wear",
    img: "https://www.nalli.com/cdn/shop/files/Copy_of_Nalli_Diwali_2025_0061.jpg?v=1758277152&width=1946",
  },
  {
    name: "Rekha-Off White Kanchipuram Silk Saree",
    price: "₹17,762.00",
    detail: "Rich Zari Border • Pure Silk • Wedding Special Collection",
    img: "https://www.nalli.com/cdn/shop/files/Copy_of_Nalli_Diwali_2025_0982.jpg?v=1758281746&width=1946",
  },
  {
    name: "Aabha-Pink with Green Half and Half Kanchipuram Silk Saree",
    price: "₹26,219.00",
    detail: "Dual Tone Texture • Soft Silk • Premium Festive Edition",
    img: "https://www.nalli.com/cdn/shop/files/Copy_of_Nalli_Diwali_2025_0990.jpg?v=1758278793&width=1946",
  },
  {
    name: "Rukmini-Off White Kanchipuram Silk Saree",
    price: "₹21,145.00",
    detail: "Elegant Off White • Handloom Silk • Temple Border Design",
    img: "https://www.nalli.com/cdn/shop/files/Copy_of_Nalli_Diwali_2025_0829.jpg?v=1758281612&width=1946",
  },
  {
    name: "Vaani-Mustard Yellow Kanchipuram Silk Saree",
    price: "₹18,500.00",
    detail: "Mustard Tone • Classic Zari Work • Festive Essential",
    img: "https://www.nalli.com/cdn/shop/files/Copy_of_Nalli_Diwali_2025_0610.jpg?v=1758281484&width=1946",
  },
];

const FeaturedProducts = () => {
  const carouselRef = useRef(null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* ===== Title Center ===== */}
      <h2 className="text-2xl md:text-3xl font-bold text-center">
        Diwali Edit
      </h2>
      <p className="text-gray-600 mt-1 text-center text-sm md:text-lg mb-6">
        Festive sarees for every moment of celebration.
      </p>

      {/* ===== Carousel ===== */}
      <div className="relative">
        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto scroll-smooth scrollbar-hide snap-x snap-mandatory py-1"
        >
          {products.map((product, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-full sm:w-[45%] md:w-[32%] lg:w-[24%] snap-start bg-white 
              rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="rounded-t-2xl overflow-hidden">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-[230px] sm:h-[280px] md:h-[330px] object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                  {product.name}
                </h3>

                <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                  {product.detail}
                </p>

                <p className="text-gray-900 font-semibold text-lg mt-2">
                  {product.price}
                </p>

                <button className="w-full mt-3 bg-[#aa2829] text-white py-2 rounded-lg font-medium hover:bg-[#8d1f20] transition">
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;
