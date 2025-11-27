// import React from 'react'

// const products = [
//   {
//     id: 1,
//     img: "https://images.meesho.com/images/products/231968177/wyquf_512.avif?width=360",
//     title: "UPADA SILK SAREE, Checkered Daily Wear Cotton Silk Saree",
//     price: "₹699",
//     free: "Free Delivery",
//     rating: 3.8,
//     ratingsCount: "8955 Ratings",
//     reviews: "2518 Reviews",
//   },
//   {
//     id: 2,
//     img: "https://images.meesho.com/images/products/227027079/obyfy_512.avif?width=360",
//     title:
//       "Dhyani Fashion Daily Wear georgette Saree with unstitched Blouse Piece",
//     price: "₹799",
//     free: "Free Delivery",
//     rating: 4.1,
//     ratingsCount: "1200 Ratings",
//     reviews: "520 Reviews",
//   },
//   {
//     id: 3,
//     img: "https://images.meesho.com/images/products/473148479/ldqvb_512.avif?width=512",
//     title:
//       "DEVANGI FASHION Party Wear Bollywood Style Floral Printed Saree For Women with Unstitch Blouse Piece",
//     price: "₹599",
//     free: "Free Delivery",
//     rating: 3.9,
//     ratingsCount: "4500 Ratings",
//     reviews: "900 Reviews",
//   },
//   {
//     id: 4,
//     img: "https://images.meesho.com/images/products/280452824/lkmra_512.avif?width=512",
//     title:
//       "PARTH CREATION Daily Wear Bollywood Style Printed Saree For Women with Unstitch Blouse Piece",
//     price: "₹999",
//     free: "Free Delivery",
//     rating: 4.3,
//     ratingsCount: "6800 Ratings",
//     reviews: "1500 Reviews",
//   },
//   {
//     id: 5,
//     img: "https://images.meesho.com/images/products/159985954/donbq_512.avif?width=512",
//     title: "Yashika Women's Georgette Floral Printed Saree with Blouse Piece",
//     price: "₹899",
//     free: "Free Delivery",
//     rating: 4.0,
//     ratingsCount: "5300 Ratings",
//     reviews: "1100 Reviews",
//   },
// ];
// const ProductRow = () => {
//   return (
//     <div className="flex gap-4 overflow-x-auto px-10 py-10">
//       {products.map((p) => (
//         <div
//           key={p.id}
//           className="w-60  bg-white shadow-md rounded-lg overflow-hidden "
//         >
//           {/* Image */}
//           <img src={p.img} alt={p.title} className="w-full h-80 object-cover" />

//           <div className="p-3">
//             {/* Title */}
//             <h3 className="text-sm font-semibold line-clamp-2">{p.title}</h3>

//             {/* Price */}
//             <p className="text-lg font-bold mt-2">{p.price}</p>

//             {/* Free Delivery */}
//             <p className="text-green-600 text-sm">{p.free}</p>

//             {/* Ratings Line */}
//             <p className="text-xs text-gray-600 mt-1">
//               ⭐ {p.rating} • {p.ratingsCount}, {p.reviews}
//             </p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default ProductRow

import React from "react";

const products = [
  {
    id: 1,
    img: "https://images.meesho.com/images/products/231968177/wyquf_512.avif?width=360",
    title: "UPADA SILK SAREE, Checkered Daily Wear Cotton Silk Saree",
    price: "₹699",
    free: "Free Delivery",
    rating: 3.8,
    ratingsCount: "8955 Ratings",
    reviews: "2518 Reviews",
  },
  {
    id: 2,
    img: "https://images.meesho.com/images/products/227027079/obyfy_512.avif?width=360",
    title:
      "Dhyani Fashion Daily Wear georgette Saree with unstitched Blouse Piece",
    price: "₹799",
    free: "Free Delivery",
    rating: 4.1,
    ratingsCount: "1200 Ratings",
    reviews: "520 Reviews",
  },
  {
    id: 3,
    img: "https://images.meesho.com/images/products/473148479/ldqvb_512.avif?width=512",
    title:
      "DEVANGI FASHION Party Wear Bollywood Style Floral Printed Saree For Women with Unstitch Blouse Piece",
    price: "₹599",
    free: "Free Delivery",
    rating: 3.9,
    ratingsCount: "4500 Ratings",
    reviews: "900 Reviews",
  },
  {
    id: 4,
    img: "https://images.meesho.com/images/products/280452824/lkmra_512.avif?width=512",
    title:
      "PARTH CREATION Daily Wear Bollywood Style Printed Saree For Women with Unstitch Blouse Piece",
    price: "₹999",
    free: "Free Delivery",
    rating: 4.3,
    ratingsCount: "6800 Ratings",
    reviews: "1500 Reviews",
  },
  {
    id: 5,
    img: "https://images.meesho.com/images/products/159985954/donbq_512.avif?width=512",
    title: "Yashika Women's Georgette Floral Printed Saree with Blouse Piece",
    price: "₹899",
    free: "Free Delivery",
    rating: 4.0,
    ratingsCount: "5300 Ratings",
    reviews: "1100 Reviews",
  },
];

const ProductRow = () => {
  return (
    <div className="px-4 md:px-10 py-10">
      {/* Responsive Grid */}
      <div
        className="
        grid 
        grid-cols-2 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        xl:grid-cols-5 
        gap-5
      "
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="
              bg-white 
              rounded-lg 
              overflow-hidden 
              shadow-lg 
              shadow-purple-200 
              hover:shadow-purple-400 
              hover:-translate-y-1 
              transition 
              duration-300
            "
          >
            {/* Image */}
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-60 object-cover"
            />

            <div className="p-3">
              {/* Title */}
              <h3 className="text-sm font-semibold line-clamp-2">{p.title}</h3>

              {/* Price */}
              <p className="text-lg font-bold mt-2 text-pink-600">{p.price}</p>

              {/* Free Delivery */}
              <p className="text-green-600 text-sm">{p.free}</p>

              {/* Ratings Line */}
              <p className="text-xs text-gray-600 mt-1">
                ⭐ {p.rating} • {p.ratingsCount}, {p.reviews}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductRow;
