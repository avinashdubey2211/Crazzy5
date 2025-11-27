
// import React, { useState } from "react";

// const Header = () => {
//   const [openBooks, setOpenBooks] = useState(false);
//   const [openMobiles, setOpenMobiles] = useState(false);
//   const [openTv, setOpenTv] = useState(false);
//   const [openGrocery, setOpenGrocery] = useState(false);
//   const [openSports, setOpenSports] = useState(false);



//   const closeAll = () => {
//     setOpenBooks(false);
//     setOpenMobiles(false);
//     setOpenTv(false);
//      setOpenGrocery(false);
//      setOpenSports(false);
//   };

//   const data = [
//     {
//       id: 14,
//       title: "Fashion",
//       url: "https://mweb.aaraglobal.com",
//       image:
//         "https://amakastore.s3.amazonaws.com/media/main_header_image/images_1.png",
//       ordering: 1,
//       store: null,
//       business_type: null,
//       sub_business_type: null,
//       main_category: 292,
//       subcategory: null,
//       sub_subcategory: null,
//       brand: null,
//       pagedesign_id: null,
//       category_name: "Men's Shoes",
//       subcategory_name: null,
//       brand_name: null,
//       customization_header: [
//         {
//           id: 17,
//           title: "help suport",
//           url: "http://localhost:3000/",
//           image:
//             "https://amakastore.s3.amazonaws.com/media/header_image/recent3_Mfe9ZmU.png",
//           ordering: 1,
//           main_customization_header: 14,
//           store: null,
//           business_type: null,
//           sub_business_type: null,
//           main_category: 203,
//           subcategory: null,
//           sub_subcategory: null,
//           brand: null,
//           pagedesign_id: null,
//           category_name: "Personal Care",
//           subcategory_name: null,
//           brand_name: null,
//           main_customization_header_name: "Fashion",
//           sub_header: [],
//         },
//         {
//           id: 18,
//           title: "books",
//           url: "http://localhost:3000/",
//           image:
//             "https://amakastore.s3.amazonaws.com/media/header_image/recent3_MUIfn3u.png",
//           ordering: 2,
//           main_customization_header: 14,
//           store: null,
//           business_type: null,
//           sub_business_type: null,
//           main_category: 203,
//           subcategory: 234,
//           sub_subcategory: null,
//           brand: null,
//           pagedesign_id: null,
//           category_name: "Personal Care",
//           subcategory_name: null,
//           brand_name: null,
//           main_customization_header_name: "Fashion",
//           sub_header: [],
//         },
//         {
//           id: 21,
//           title: "Nitesh Header",
//           url: "https://niteshyadav.com/new",
//           image: null,
//           ordering: 2,
//           main_customization_header: 14,
//           store: null,
//           business_type: null,
//           sub_business_type: null,
//           main_category: null,
//           subcategory: null,
//           sub_subcategory: null,
//           brand: null,
//           pagedesign_id: null,
//           category_name: null,
//           subcategory_name: null,
//           brand_name: null,
//           main_customization_header_name: "Fashion",
//           sub_header: [
//             {
//               id: 23,
//               title: "New SubHeader",
//               url: "https://nitesh.com/new",
//               image: null,
//               ordering: 2,
//               customization_header: 21,
//               store: null,
//               business_type: null,
//               sub_business_type: null,
//               main_category: null,
//               subcategory: null,
//               sub_subcategory: null,
//               brand: null,
//               pagedesign_id: null,
//               category_name: null,
//               subcategory_name: null,
//               brand_name: null,
//             },
//           ],
//         },
//         {
//           id: 19,
//           title: "yup",
//           url: "http://localhost:3000/",
//           image:
//             "https://amakastore.s3.amazonaws.com/media/header_image/recent3_RWNZ68S.png",
//           ordering: 3,
//           main_customization_header: 14,
//           store: null,
//           business_type: null,
//           sub_business_type: null,
//           main_category: 203,
//           subcategory: 234,
//           sub_subcategory: null,
//           brand: 2047,
//           pagedesign_id: null,
//           category_name: "Personal Care",
//           subcategory_name: null,
//           brand_name: null,
//           main_customization_header_name: "Fashion",
//           sub_header: [],
//         },
//       ],
//     },
//     {
//       id: 15,
//       title: "Appliances",
//       url: "https://mweb.aaraglobal.com",
//       image:
//         "https://amakastore.s3.amazonaws.com/media/main_header_image/download_2.png",
//       ordering: 2,
//       store: null,
//       business_type: null,
//       sub_business_type: null,
//       main_category: 362,
//       subcategory: null,
//       sub_subcategory: null,
//       brand: null,
//       pagedesign_id: null,
//       category_name: "Grocery",
//       subcategory_name: null,
//       brand_name: null,
//       customization_header: [],
//       sub_header: [],
//     },
//     {
//       id: 16,
//       title: "Home & Furniture",
//       url: "http://localhost:3000/all-products",
//       image:
//         "https://amakastore.s3.amazonaws.com/media/main_header_image/images_2.png",
//       ordering: 3,
//       store: null,
//       business_type: null,
//       sub_business_type: null,
//       main_category: 198,
//       subcategory: null,
//       sub_subcategory: null,
//       brand: null,
//       pagedesign_id: 1,
//       category_name: "Tv's & Electronics",
//       subcategory_name: null,
//       brand_name: null,
//       customization_header: [],
//       sub_header: [],
//     },
//     {
//       id: 17,
//       title: "Grocery & Gourmet Foods",
//       url: "https://mweb.aaraglobal.com",
//       image:
//         "https://amakastore.s3.amazonaws.com/media/main_header_image/images_3.png",
//       ordering: 4,
//       store: null,
//       business_type: null,
//       sub_business_type: null,
//       main_category: 362,
//       subcategory: null,
//       sub_subcategory: null,
//       brand: null,
//       pagedesign_id: null,
//       category_name: "Grocery",
//       subcategory_name: null,
//       brand_name: null,
//       customization_header: [],
//       sub_header: [],
//     },
//     {
//       id: 24,
//       title: "Sports, Books & More",
//       url: "https://mweb.aaraglobal.com",
//       image:
//         "https://amakastore.s3.amazonaws.com/media/main_header_image/pic12.webp",
//       ordering: 6,
//       store: null,
//       business_type: null,
//       sub_business_type: null,
//       main_category: 331,
//       subcategory: null,
//       sub_subcategory: null,
//       brand: null,
//       pagedesign_id: null,
//       category_name: "Kk resturant",
//       subcategory_name: null,
//       brand_name: null,
//       customization_header: [],
//       sub_header: [],
//     },
//   ];

//   // ===============
//   // EXTRACT COLUMNS
//   // ===============
//   const fashion = data[0];

//   const helpSupport = fashion.customization_header.find(
//     (i) => i.title === "help suport"
//   );
//   const books = fashion.customization_header.find((i) => i.title === "books");
//   const nitesh = fashion.customization_header.find(
//     (i) => i.title === "Nitesh Header"
//   );
//   const yup = fashion.customization_header.find((i) => i.title === "yup");

//   const newSubHeader =
//     nitesh?.sub_header?.length > 0 ? nitesh.sub_header[0] : null;

//   const columns = [helpSupport, books, nitesh, newSubHeader, yup];


//     const appliances = data.find((item) => item.id === 15);

//     const mobileColumns = [null, null, null, null, appliances];

  
//    const homeData = data.find((item) => item.id === 16);
//    const tvColumns = [null, null, null, null, homeData];

//   const FoodsData = data.find((item) => item.id === 17);
//   const GroceryColumns = [null, null, null, null, FoodsData];

//   const SportsData = data.find((item) => item.id === 24);
//   const SportsColumns = [null, null, null, null, SportsData];


//   return (
//     <>
//       {/* --- TOP NAV ------ */}
//       <section
//         className="bg-white text-black font-semibold 
//         flex justify-center gap-20 py-3 text-sm shadow-md relative z-20"
//       >
//         <button
//           onClick={() => {
//             closeAll();
//             setOpenBooks(true);
//           }}
//           className="hover:text-orange-600"
//         >
//           Fashion
//         </button>

//         <button
//           onClick={() => {
//             closeAll();
//             setOpenMobiles(true);
//           }}
//           className="hover:text-orange-600"
//         >
//           Appliances
//         </button>

//         <button
//           onClick={() => {
//             closeAll();
//             setOpenTv(true);
//           }}
//           className="hover:text-orange-600"
//         >
//           Home & Furniture
//         </button>

//         <button
//           onClick={() => {
//             closeAll();
//             setOpenGrocery(true);
//           }}
//           className="hover:text-orange-600"
//         >
//           Grocery & Gourmet Foods
//         </button>

//         <button
//           onClick={() => {
//             closeAll();
//             setOpenSports(true);
//           }}
//           className="hover:text-orange-600"
//         >
//           Sports, Books & More
//         </button>
//       </section>

//       {/* ------ MEGA MENU ------ */}
//       {openBooks && (
//         <div className=" relative  grid grid-cols-5 gap-6 py-0 px-4 bg-white shadow-md mx-10 mt-2 rounded-lg">
//           {columns.map((col, index) => (
//             <div
//               key={index}
//               className={`p-4 rounded-md ${
//                 index % 2 === 0 ? "bg-[#ebebeb]" : "bg-white"
//               }`}
//             >
//               <button
//                 onClick={closeAll}
//                 className="absolute -top-3 right-2 text-2xl font-bold z-50"
//               >
//                 ✕
//               </button>

//               {col ? (
//                 <>
//                   {/* Main Title */}
//                   <h2 className="font-bold text-lg mb-2 text-[#ff5e29]">
//                     {col.title}
//                   </h2>

//                   {/* Image */}
//                   {col.image && (
//                     <img
//                       src={col.image}
//                       alt={col.title}
//                       className="w-full h-120 object-cover mb-2"
//                     />
//                   )}

//                   {/* URL */}
//                   <p className="text-sm">{col.url}</p>

//                   {/* ✅ Show Only If Sub-Header Exists */}
//                   {col.sub_header && col.sub_header.length > 0 && (
//                     <div className="mt-3 pl-2">
//                       {col.sub_header.map((sub) => (
//                         <div key={sub.id} className="mb-2">
//                           <p className="text-sm font-medium text-black">
//                             {sub.title}
//                           </p>
//                           {/* <p className="text-xs text-gray-600">{sub.url}</p> */}
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </>
//               ) : (
//                 <p className="text-gray-400 italic">No Data</p>
//               )}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* ------ MEGA MENU — MOBILES ------ */}
//       {openMobiles && (
//         <div className="  relative grid grid-cols-5 gap-6 p-6 bg-white shadow-md mx-10 mt-4 rounded-lg">
//           {mobileColumns.map((col, index) => (
//             <div
//               key={index}
//               // className={` p-4 rounded-md ${
//               //   index % 2 === 0 ? "bg-[#ebebeb]" : "bg-white"
//               // }`
//             >
//               <button
//                 onClick={closeAll}
//                 className="absolute top-0 right-2 text-2xl font-bold z-50"
//               >
//                 ✕
//               </button>
//               {col ? (
//                 <>
//                   <h2 className="font-bold text-lg mb-2 text-[#ff5e29]">
//                     {col.title}
//                   </h2>

//                   {col.image && (
//                     <img
//                       src={col.image}
//                       alt={col.title}
//                       className="w-full h-80 object-cover mb-2"
//                     />
//                   )}

//                   <p className="text-sm">{col.url}</p>
//                 </>
//               ) : (
//                 <p className="text-gray-400 italic">No Data</p>
//               )}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* ------ MEGA MENU — HOME & FURNITURE ------*/}
//       {openTv && (
//         <div className=" relative grid grid-cols-5 gap-6 p-6 bg-white shadow-md mx-10 mt-4 rounded-lg">
//           {tvColumns.map((col, index) => (
//             <div
//               key={index}
//               // className={`p-4 rounded-md ${
//               //   index % 2 === 0 ? "bg-[#ebebeb]" : "bg-white"
//               // }`}
//             >
//               <button
//                 onClick={closeAll}
//                 className="absolute top-0 right-2 text-2xl font-bold z-50"
//               >
//                 ✕
//               </button>
//               {col ? (
//                 <>
//                   <h2 className="font-bold text-lg mb-2 text-[#ff5e29]">
//                     {col.title}
//                   </h2>

//                   {col.image && (
//                     <img
//                       src={col.image}
//                       alt={col.title}
//                       className="w-full h-80 object-cover mb-2"
//                     />
//                   )}

//                   <p className="text-sm">{col.url}</p>
//                 </>
//               ) : (
//                 <p className="text-gray-400 italic">No Data</p>
//               )}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* ------ MEGA MENU — GROCERY ------*/}
//       {openGrocery && (
//         <div className="relative  grid grid-cols-5 gap-6 p-6 bg-white shadow-md mx-10 mt-4 rounded-lg">
//           {GroceryColumns.map((col, index) => (
//             <div
//               key={index}
//               className={`p-4 rounded-md ${
//                 index % 2 === 0 ? "bg-[#ebebeb]" : "bg-white"
//               }`}
//             >
//               <button
//                 onClick={closeAll}
//                 className="absolute top-0 right-2 text-2xl font-bold z-50"
//               >
//                 ✕ 
//               </button>
//               {col ? (
//                 <>
//                   <h2 className="font-bold text-lg mb-2 text-[#ff5e29]">
//                     {col.title}
//                   </h2>

//                   {col.image && (
//                     <img
//                       src={col.image}
//                       alt={col.title}
//                       className="w-full h-80 object-cover mb-2"
//                     />
//                   )}

//                   <p className="text-sm">{col.url}</p>
//                 </>
//               ) : (
//                 <p className="text-gray-400 italic">No Data</p>
//               )}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* ------ MEGA MENU — SPORTS ------*/}
//       {openSports && (
//         <div className=" relative  grid grid-cols-5 gap-6 p-6 bg-white shadow-md mx-10 mt-4 rounded-lg">
//           {SportsColumns.map((col, index) => (
//             <div
//               key={index}
//               // className={`p-4 rounded-md ${
//               //   index % 2 === 0 ? "bg-[#ebebeb]" : "bg-white"
//               // }`}
//             >
//               <button
//                 onClick={closeAll}
//                 className="absolute top-0 right-2 text-2xl font-bold z-50"
//               >
//                 ✕
//               </button>
//               {col ? (
//                 <>
//                   <h2 className="font-bold text-lg mb-2 text-[#ff5e29]">
//                     {col.title}
//                   </h2>

//                   {col.image && (
//                     <img
//                       src={col.image}
//                       alt={col.title}
//                       className="w-full h-120 object-cover mb-2"
//                     />
//                   )}

//                   <p className="text-sm">{col.url}</p>
//                 </>
//               ) : (
//                 <p className="text-gray-400 italic">No Data</p>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </>
//   );
// };

// export default Header;
import React, { useState } from "react";

const Header = () => {
  const [activeMenu, setActiveMenu] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeAll = () => setActiveMenu("");

  const data = [
    {
      id: 14,
      title: "Fashion",
      url: "https://mweb.aaraglobal.com",
      image:
        "https://amakastore.s3.amazonaws.com/media/main_header_image/images_1.png",
      customization_header: [
        {
          id: 17,
          title: "help suport",
          url: "http://localhost:3000/",
          image:
            "https://amakastore.s3.amazonaws.com/media/header_image/recent3_Mfe9ZmU.png",
          sub_header: [],
        },
        {
          id: 18,
          title: "books",
          url: "http://localhost:3000/",
          image:
            "https://amakastore.s3.amazonaws.com/media/header_image/recent3_MUIfn3u.png",
          sub_header: [],
        },
        {
          id: 21,
          title: "Nitesh Header",
          url: "https://niteshyadav.com/new",
          image: null,
          sub_header: [
            {
              id: 23,
              title: "New SubHeader",
              url: "https://nitesh.com/new",
            },
          ],
        },
        {
          id: 19,
          title: "yup",
          url: "http://localhost:3000/",
          image:
            "https://amakastore.s3.amazonaws.com/media/header_image/recent3_RWNZ68S.png",
          sub_header: [],
        },
      ],
    },
    {
      id: 15,
      title: "Appliances",
      image:
        "https://amakastore.s3.amazonaws.com/media/main_header_image/download_2.png",
      url: "https://mweb.aaraglobal.com",
    },
    {
      id: 16,
      title: "Home & Furniture",
      image:
        "https://amakastore.s3.amazonaws.com/media/main_header_image/images_2.png",
      url: "http://localhost:3000/all-products",
    },
    {
      id: 17,
      title: "Grocery & Gourmet Foods",
      image:
        "https://amakastore.s3.amazonaws.com/media/main_header_image/images_3.png",
      url: "https://mweb.aaraglobal.com",
    },
    {
      id: 24,
      title: "Sports, Books & More",
      image:
        "https://amakastore.s3.amazonaws.com/media/main_header_image/pic12.webp",
      url: "https://mweb.aaraglobal.com",
    },
  ];

  // Fashion columns
  const fashion = data[0];
  const fashionCols = [
    fashion.customization_header[0],
    fashion.customization_header[1],
    fashion.customization_header[2],
    fashion.customization_header[2]?.sub_header?.[0],
    fashion.customization_header[3],
  ];

  // Other menus
  const appliancesCols = [null, null, null, null, data[1]];
  const homeCols = [null, null, null, null, data[2]];
  const groceryCols = [null, null, null, null, data[3]];
  const sportsCols = [null, null, null, null, data[4]];

  const getColumns = () => {
    if (activeMenu === "Fashion") return fashionCols;
    if (activeMenu === "Appliances") return appliancesCols;
    if (activeMenu === "Home") return homeCols;
    if (activeMenu === "Grocery") return groceryCols;
    if (activeMenu === "Sports") return sportsCols;
    return [];
  };

  const columns = getColumns();

  return (
    <>
      {/* NAVBAR */}
      <section className="bg-white text-black font-semibold flex justify-between items-center px-4 py-3 shadow-md relative z-20">
        {/* Logo */}
        <div className="text-lg font-bold">ShopLogo</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12 text-sm">
          {data.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.title)}
              className="hover:text-orange-600"
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          ☰
        </button>
      </section>

      {/* MOBILE MENU DRAWER */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-md p-4 space-y-3">
          {data.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveMenu(item.title);
                setMobileOpen(false);
              }}
              className="block w-full text-left py-2 border-b"
            >
              {item.title}
            </button>
          ))}
        </div>
      )}

      {/* MEGA MENU (RESPONSIVE) */}
      {activeMenu && (
        <div
          className="
          relative 
          grid 
          grid-cols-1 md:grid-cols-5 
          gap-6 p-6 bg-white shadow-lg mx-2 md:mx-10 mt-2 
          rounded-lg
        "
        >
          {/* Close */}
          <button
            onClick={closeAll}
            className="absolute -top-3 right-2 text-2xl font-bold"
          >
            ✕
          </button>

          {columns.map((col, i) => (
            <div
              key={i}
              className={`p-4 rounded-md ${
                i % 2 === 0 ? "bg-[#ebebeb]" : "bg-white"
              }`}
            >
              {col ? (
                <>
                  <h2 className="font-bold text-lg mb-2 text-[#ff5e29]">
                    {col.title}
                  </h2>

                  {col.image && (
                    <img
                      src={col.image}
                      alt={col.title}
                      className="w-full h-32 object-cover mb-2"
                    />
                  )}

                  <p className="text-sm">{col.url}</p>

                  {col.sub_header?.length > 0 && (
                    <div className="mt-3 pl-2">
                      {col.sub_header.map((s) => (
                        <p key={s.id} className="text-sm font-medium">
                          {s.title}
                        </p>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <p className="text-gray-400 italic">No Data</p>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Header;
