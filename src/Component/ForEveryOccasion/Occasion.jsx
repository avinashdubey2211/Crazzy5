
// import React from "react";

// const products = [
//   {
//     id: 1,
//     name: "Sutisancha Rama Green Handloom Cotton Tissue Saree",
//     img: "https://sutisancha.com/cdn/shop/files/Untitled_1587x2280px_-2024-10-01T121054.156.jpg?v=1727776037&width=300",
//     price: "₹ 3,990.00",
//     oldPrice: "₹ 6,150.00",
//     discount: "35% OFF",
//   },
//   {
//     id: 2,
//     name: "Beads Bloom Tissue Elegance",
//     img: "https://sutisancha.com/cdn/shop/files/9_50.jpg?v=1752212844&width=300",
//     price: "₹ 4,499.00",
//     oldPrice: "₹ 6,999.00",
//     discount: "36% OFF",
//   },
//   {
//     id: 3,
//     name: "Regal Split Elegance Handloom Tissue Cotton Saree",
//     img: "https://sutisancha.com/cdn/shop/files/3_23.jpg?v=1738943661&width=600",
//     price: "₹ 5,250.00",
//     oldPrice: "₹ 7,499.00",
//     discount: "30% OFF",
//   },
//   {
//     id: 4,
//     name: "Regal Split Elegance Handloom Tissue Cotton Saree",
//     img: "https://sutisancha.com/cdn/shop/files/BlackYellowWhiteSimpleFoldedPaperNotesBookDescriptionInstagrampost_1587x2280px_-2025-06-12T182628.134.jpg?v=1749894516&width=600",
//     price: "₹ 3,750.00",
//     oldPrice: "₹ 5,600.00",
//     discount: "33% OFF",
//   },
// ];

// export default function Occasion() {
   
//   return (
//     <div className="p-4 bg-[#f9f2e9]">
//       {/* Center Title */}
//       <div className="flex items-center  justify-center gap-6 py-6">
//         {/* Text */}
//         <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#ff7e5f] to-[#feb47b] text-transparent bg-clip-text">
//           For Every Occasion
//         </h2> 
//       </div>

//       {/* 4 Card Grid */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//         {products.map((item) => (
//           <div key={item.id} className=" rounded-lg p-3 bg-white shadow">
//             <img
//               src={item.img}
//               alt={item.name}
//               className="w-full h-auto rounded-md"
//             />

//             <h3 className="text-xs font-medium mt-2">{item.name}</h3>

//             <div className="flex items-center gap-8  mt-2  whitespace-nowrap">
//               {/* Current Price - Bigger */}
//               <span className="text-lg font-bold">{item.price}</span>

//               {/* Old Price - Smaller */}
//               <span className="text-sm line-through text-gray-500">
//                 {item.oldPrice}
//               </span>

//               {/* Discount inside yellow button */}
//               <span className="bg-[#a03c1f] text-white  text-xs font-semibold px-2 py-1 rounded-l-full">
//                 {item.discount}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import React from "react";

const products = [
  {
    id: 1,
    name: "Sutisancha Rama Green Handloom Cotton Tissue Saree",
    img: "https://sutisancha.com/cdn/shop/files/Untitled_1587x2280px_-2024-10-01T121054.156.jpg?v=1727776037&width=300",
    price: "₹ 3,990.00",
    oldPrice: "₹ 6,150.00",
    discount: "35% OFF",
    badge: {
      text: "Hot Selling",
      bg: "#d94934",
      textColor: "white",
      rounded: "rounded-md",
    },
  },
  {
    id: 2,
    name: "Beads Bloom Tissue Elegance",
    img: "https://sutisancha.com/cdn/shop/files/9_50.jpg?v=1752212844&width=300",
    price: "₹ 4,499.00",
    oldPrice: "₹ 6,999.00",
    discount: "36% OFF",
    badge: {
      text: "NEW",
      bg: "#ffeb3b", // yellow
      textColor: "#d94934",
      rounded: "rounded-l-full", // left side rounded only
    },
  },
  {
    id: 3,
    name: "Regal Split Elegance Handloom Tissue Cotton Saree",
    img: "https://sutisancha.com/cdn/shop/files/3_23.jpg?v=1738943661&width=600",
    price: "₹ 5,250.00",
    oldPrice: "₹ 7,499.00",
    discount: "30% OFF",
    badge: {
      text: "Top Rated",
      bg: "green",
      textColor: "white",
      rounded: "rounded-md",
    },
  },
  {
    id: 4,
    name: "Regal Split Elegance Handloom Tissue Cotton Saree",
    img: "https://sutisancha.com/cdn/shop/files/BlackYellowWhiteSimpleFoldedPaperNotesBookDescriptionInstagrampost_1587x2280px_-2025-06-12T182628.134.jpg?v=1749894516&width=600",
    price: "₹ 3,750.00",
    oldPrice: "₹ 5,600.00",
    discount: "33% OFF",
    badge: {
      text: "Hot Selling",
      bg: "#d94934",
      textColor: "white",
      rounded: "rounded-md",
    },
  },
];

export default function Occasion() {
  return (
    <div className="p-4 bg-[#f9f2e9]">
      {/* Center Title */}
      <div className="flex items-center justify-center gap-6 py-6">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#ff7e5f] to-[#feb47b] text-transparent bg-clip-text">
          For Every Occasion
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.map((item) => (
          <div
            key={item.id}
            className="rounded-lg   shadow relative"
          >
            {/* Badge on image (Top-right) */}
            <div
              className={`absolute top-1 right-1 px-2 py-1 text-xs font-bold ${item.badge.rounded}`}
              style={{
                backgroundColor: item.badge.bg,
                color: item.badge.textColor,
              }}
            >
              {item.badge.text}
            </div>

            {/* Product Image */}
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-auto rounded-md"
            />

            {/* Title */}
            <h3 className="text-xs font-medium mt-2">{item.name}</h3>

            {/* Price Row */}
            <div className="flex items-center gap-10 mt-2 whitespace-nowrap">
              <span className="text-lg font-bold">{item.price}</span>

              <span className="text-sm line-through text-gray-500">
                {item.oldPrice}
              </span>

              <span className="bg-[#a03c1f] text-white text-xs font-semibold px-2 py-1 rounded-l-full">
                {item.discount}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
