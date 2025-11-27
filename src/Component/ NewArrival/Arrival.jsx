import React from "react";

const products = [
  {
    id: 1,
    name: "Rang Mahal ~ Brocade Gadwal Pure Silk Handloom Saree in Silver and Yellow",
    img: "https://www.verymuchindian.com/cdn/shop/files/DSC_6204_340x.jpg?v=1763701181",
    price: "₹ 33,537.60",
    emi: "₹3924 /Month",
    oldPrice: "₹ 6,150.00",
    discount: "35% OFF",
  },
  {
    id: 2,
    name: "Rang Mahal ~ Brocade Gadwal Pure Silk Handloom Saree in Dual Tone Gold Blue",
    img: "https://www.verymuchindian.com/cdn/shop/files/DSC_5827_340x.jpg?v=1763701029",
    price: "₹ 4,499.00",
    emi: "₹540 /Month",
    oldPrice: "₹ 6,999.00",
    discount: "36% OFF",
  },
  {
    id: 3,
    name: "Rang Mahal ~ Gadwal Pure Silk Handloom Saree in Black",
    img: "https://www.verymuchindian.com/cdn/shop/files/DSC_5808_340x.jpg?v=1763700920",
    price: "₹ 5,250.00",
    emi: "₹620 /Month",
    oldPrice: "₹ 7,499.00",
    discount: "30% OFF",
  },
  {
    id: 4,
    name: "Rang Mahal ~ Gadwal Pure Silk Handloom Saree in Purple",
    img: "https://www.verymuchindian.com/cdn/shop/files/DSC_5731_340x.jpg?v=1763700693",
    price: "₹ 3,750.00",
    emi: "₹450 /Month",
    oldPrice: "₹ 5,600.00",
    discount: "33% OFF",
  },
];

export default function Arrival() {
  return (
    <div className="p-4 ">
      {/* Center Title */}
      <div className="flex items-center justify-center gap-6 py-6">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#08c495] to-[#e2aa11] text-transparent bg-clip-text">
          NEW ARRIVALS
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-[#ffffff]">
        {products.map((item) => (
          <div
            key={item.id}
            className="rounded-lg shadow relative p-2 bg-white"
          >
            {/* Product Image */}
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-auto rounded-md"
            />

            {/* Title */}
            <h3 className="text-xs font-medium mt-2 leading-tight">
              {item.name}
            </h3>

            {/* Price Row */}
            <div className="mt-2">
              <div className="flex items-center gap-4">
                <span className="text-lg font-bold">{item.price}</span>

               
              </div>

              {/* EMI Row */}
              <div className="flex items-center justify-between mt-1">
                <span className="text-[14px] text-gray-600">or {item.emi}</span>

                <button className="text-[11px] font-semibold text-[#353371] hover:underline">
                  Buy on EMI &gt;
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button className="mt-3 w-full bg-[#353371] text-white text-sm font-semibold py-2 rounded-lg hover:bg-[#2c2c60] transition-all">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
