// import React from "react";
// import { FaStar } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// const Sarees = () => {
//   const navigate = useNavigate();

//   const products = [
//     {
//       name: "Embroidered Banarasi Satin Saree  (Green)",
//       price: "₹6,499",
//       path: "/card_detail",
//       img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/v/f/l/free-subh-labh-green-kanjivaram-palace-unstitched-original-imahhz3ag2fryewt.jpeg?q=70",
//     },
//     {
//       name: "Ombre, Floral Print Daily Wear Georgette Saree  (Red)",
//       price: "₹7,499",
//       path: "/card_detail",
//       img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/a/b/q/free-md-1743-2-anand-sarees-unstitched-original-imagwwbyjg4ggc2k.jpeg?q=70",
//     },
//     {
//       name: "Embellished Bollywood Art Silk Saree  (Pink)",
//       price: "₹5,499",
//       path: "/card_detail",
//       img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/y/r/y/free-nalli81643-5d-sareemall-unstitched-original-imahdq3vzhnegj2c.jpeg?q=70",
//     },
//     {
//       name: "Self Design Banarasi Art Silk Saree  (Light Blue)",
//       price: "₹8,499",
//       path: "/card_detail",
//        img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/n/j/8/free-oti-and-416-firozi-pikham-unstitched-original-imahfz8qx9t7ckze.jpeg?q=70",
//     },
//     {
//       name: "Printed Bollywood Georgette Saree  (Dark Blue)",
//       price: "₹7,999",
//         path: "/card_detail",
//         img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/o/j/6/free-md-1755-1-anand-sarees-unstitched-original-imahfmctfjfgzebz.jpeg?q=70",
//     },
//   ];

//   return (
//     <div className="w-full px-4 sm:px-6 md:px-8 py-12 bg-gray-50">
//       <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 sm:mb-4">
//         View Our Most Affordable Sarees
//       </h1>

//       <p className="text-center text-gray-600 mb-8 sm:mb-10 text-sm sm:text-base">
//         Get Your Sarees Below 2500
//       </p>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
//         {products.map((product, idx) => (
//           <div
//             key={idx}
//             onClick={() => product.path && navigate(product.path)} // ✅ move here
//             className="group cursor-pointer"
//           >
//             <div className="relative w-full overflow-hidden rounded-lg">
//               <img
//                 src={product.img}
//                 alt={product.name}
//                 className="w-full h-[350px] object-cover transition-transform duration-500 group-hover:scale-105"
//               />
             
//             </div>

//             <div className="flex justify-start mt-2 text-yellow-400">
//               {[...Array(5)].map((_, i) => (
//                 <FaStar key={i} />
//               ))}
//             </div>

//             <p className="text-red-700 py-3 font-semibold mt-1">Banarasee</p>

//             <div className="text-start mt-1">
//               <p className="font-medium text-gray-900 text-sm sm:text-base">
//                 {product.name}
//               </p>
//               <p className="text-gray-700 py-2 text-xs sm:text-sm">
//                 {product.price}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="flex justify-center mt-8 sm:mt-10">
//         <button
//           onClick={() => navigate("/productspage")}
//           className="bg-red-700 text-white px-6 py-2 rounded-md hover:bg-red-800 transition text-sm sm:text-base"
//         >
//           View All
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Sarees;


import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Sarees = () => {
  const navigate = useNavigate();

  const products = [
    {
      name: "Embroidered Banarasi Satin Saree  (Green)",
      price: "₹6,499",
      off: "30% OFF",
      rating: 4.4,
      path: "/card_detail",
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/v/f/l/free-subh-labh-green-kanjivaram-palace-unstitched-original-imahhz3ag2fryewt.jpeg?q=70",
    },
    {
      name: "Ombre, Floral Print Daily Wear Georgette Saree  (Red)",
      price: "₹7,499",
      off: "40% OFF",
      rating: 4.1,
      path: "/card_detail",
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/a/b/q/free-md-1743-2-anand-sarees-unstitched-original-imagwwbyjg4ggc2k.jpeg?q=70",
    },
    {
      name: "Embellished Bollywood Art Silk Saree  (Pink)",
      price: "₹5,499",
      off: "25% OFF",
      rating: 4.3,
      path: "/card_detail",
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/y/r/y/free-nalli81643-5d-sareemall-unstitched-original-imahdq3vzhnegj2c.jpeg?q=70",
    },
    {
      name: "Self Design Banarasi Art Silk Saree  (Light Blue)",
      price: "₹8,499",
      off: "35% OFF",
      rating: 4.6,
      path: "/card_detail",
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/n/j/8/free-oti-and-416-firozi-pikham-unstitched-original-imahfz8qx9t7ckze.jpeg?q=70",
    },
    {
      name: "Printed Bollywood Georgette Saree  (Dark Blue)",
      price: "₹7,999",
      off: "32% OFF",
      rating: 4.2,
      path: "/card_detail",
      img: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/o/j/6/free-md-1755-1-anand-sarees-unstitched-original-imahfmctfjfgzebz.jpeg?q=70",
    },
  ];

  return (
    <div className="w-full px-3 sm:px-6 md:px-8 py-10 bg-gray-50">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-1">
        View Our Most Affordable Sarees
      </h1>

      <p className="text-center text-gray-600 mb-6 text-sm">
        Get Your Sarees Below 2500
      </p>

      {/* ===== GRID ===== */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((product, idx) => (
          <div
            key={idx}
            onClick={() => navigate(product.path)}
            className="group cursor-pointer"
          >
            {/* ===== IMAGE BOX ===== */}
            <div className="relative overflow-hidden rounded-lg h-full sm:h-[320px]">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />

              {/* ⭐ RATING ON IMAGE */}
              <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                ⭐ {product.rating}
              </div>
            </div>

            {/* ===== Category Text ===== */}
            <p className="text-blue-600 font-semibold mt-2 text-xs sm:text-sm">
              Banarasee
            </p>

            {/* ===== PRODUCT NAME ===== */}
            <p className="font-medium text-gray-900 text-xs sm:text-sm mt-1">
              {product.name}
            </p>

            {/* ===== PRICE + OFF ===== */}
            <div className="flex items-center gap-2 mt-1">
              <p className="text-gray-800 font-semibold text-sm">
                {product.price}
              </p>
              <p className="text-green-600 text-xs font-bold">{product.off}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ===== VIEW ALL BUTTON ===== */}
      <div className="flex justify-center mt-8">
        <button
          onClick={() => navigate("/productspage")}
          className="bg-red-700 text-white px-6 py-2 rounded-md hover:bg-red-800 text-sm"
        >
          View All
        </button>
      </div>
    </div>
  );
};

export default Sarees;
