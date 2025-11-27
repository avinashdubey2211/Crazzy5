// import { Search,  } from "lucide-react";
// import { FaUserAlt, FaShoppingCart, FaHeart, FaMapMarkerAlt } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import Header from "../Header/Header";


// export default function Navbar() {
//     const navigate = useNavigate();

//   return (
//     <div className="w-full relative  ">
//       {/* 🔹 SECTION 1 — Navbar */}
//       <section>
//         {/* Top black strip */}
//         <div className="bg-black  w-full "></div>

//         {/* Middle orange area */}
//         <div className="bg-orange-500 text-white py-3 px-16 flex items-center justify-between relative gap-6">
//           {/* Left: Location */}
//           <div className="flex flex-col items-center text-sm font-semibold leading-tight">
//             <span>Delivery to</span>
//             <div className="flex items-center font-bold mt-1">
//               <span>Location</span>
//               <FaMapMarkerAlt className="w-5 h-5 ml-1 px-0.5" />
//             </div>
//           </div>

//           {/* Center: Search bar + Rotating Logo */}
//           <div className="flex flex-1 justify-center items-center gap-6 relative">
//             {/* Search bar */}
//             <div className="flex items-center bg-white rounded-full w-full max-w-lg px-3 shadow-md">
//               <input
//                 type="text"
//                 placeholder="Search for Products, Brands, Offers"
//                 className="flex-1 py-2 px-2 text-gray-700 focus:outline-none rounded-full text-sm"
//               />
//               <Search className="w-5 h-5 text-gray-600" />
//             </div>
//             {/* Rotating Logo (nicely aligned right of search) */}

//             <div
//                 className="animate-tilt absolute left-[88%] top-[63%]  -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
//             >
//               <img
//                 src="https://www.crazzyhub.com/static/media/weblogo.77a9ceab0e5b281d7a91.png"
//                 alt="logo"
//                 className="h-20 w-auto object-contain"
//               />
//             </div>
//           </div>

//           {/* Right: Wishlist / Cart / Account */}
//           <div className="flex items-center justify-end gap-10 text-sm font-semibold">
//             {/* Wishlist */}
//             <div className="flex flex-col gap-0 items-center">
//               <span className="text-xs">Wishlist</span>
//               <div className="flex items-center mt-0">
//                 <span className="font-bold text-lg">0 Items</span>
//                 <FaHeart className="w-6 h-6 ml-1 px-0.5" />
//               </div>
//             </div>

//             {/* Cart */}
//             <div className="flex flex-col gap-0 items-center">
//               <span className="text-xs">Cart</span>
//               <div className="flex items-center mt-0">
//                 <span className="font-bold text-lg">0 Items</span>
//                 <FaShoppingCart className="w-6 h-6 ml-1 px-0.5" />
//               </div>
//             </div>

//             {/* Account */}
//             <div
//               onClick={() => navigate("/login")}
//               className="flex flex-col gap-0 items-center"
//             >
//               <span className="text-xs">My Account</span>
//               <div className="flex items-center mt-0">
//                 <span className="font-bold text-lg">Sign In</span>
//                 <FaUserAlt className="w-5 h-5 ml-1 px-0.5 " />
//               </div>
//             </div>
//           </div>
//         </div>

// <Header/>       
//       </section>
//     </div>
//   );
// }


// import { useState } from "react";
// import { Search } from "lucide-react";
// import {
//   FaUserAlt,
//   FaShoppingCart,
//   FaHeart,
//   FaMapMarkerAlt,
// } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { MdDiscount } from "react-icons/md";


// import Header from "../Header/Header";

// import {
//   Drawer,
//   Box,
//   Typography,
//   Divider,
//   IconButton,
//   Button,
//   TextField,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import RemoveIcon from "@mui/icons-material/Remove";
// import AddIcon from "@mui/icons-material/Add";

// export default function Navbar() {

//   const navigate = useNavigate();
//   const [cartOpen, setCartOpen] = useState(false);

//   return (
//     <div className="w-full relative">
//       {/* 🔹 SECTION 1 — Navbar */}
//       <section>
//         {/* Top black strip */}
//         <div className="bg-black w-full"></div>

//         {/* Middle orange area */}
//         <div className="bg-orange-500 text-white py-3 px-16 flex items-center justify-between relative gap-6">
//           {/* LEFT SECTION - Location */}
//           <div className="flex flex-col items-center text-sm font-semibold leading-tight">
//             <span>Delivery to</span>
//             <div className="flex items-center font-bold mt-1">
//               <span>Location</span>
//               <FaMapMarkerAlt className="w-5 h-5 ml-1 px-0.5" />
//             </div>
//           </div>

//           {/* CENTER SECTION - Search */}
//           <div className="flex flex-1 justify-center items-center gap-6 relative">
//             {/* Search Bar */}
//             <div className="flex items-center bg-white rounded-full w-full max-w-lg px-3 shadow-md">
//               <input
//                 type="text"
//                 placeholder="Search for Products, Brands, Offers"
//                 className="flex-1 py-2 px-2 text-gray-700 focus:outline-none rounded-full text-sm"
//               />
//               <Search className="w-5 h-5 text-gray-600" />
//             </div>

//             {/* Rotating Logo */}
//             <div className="absolute left-[88%] top-[63%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
//               <img
//                 src="https://www.crazzyhub.com/static/media/weblogo.77a9ceab0e5b281d7a91.png"
//                 alt="logo"
//                 onClick={() => navigate("/")}
//                 className="h-20 w-auto object-contain"
//               />
//             </div>
//           </div>

//           {/* RIGHT SECTION - Wishlist / Cart / Account */}
//           <div className="flex items-center justify-end gap-10 text-sm font-semibold">
//             {/* Wishlist */}
//             <div className="flex flex-col items-center cursor-pointer">
//               <span className="text-xs">Wishlist</span>
//               <div className="flex items-center mt-0">
//                 <span className="font-bold text-lg">0 Items</span>
//                 <FaHeart className="w-6 h-6 ml-1 px-0.5" />
//               </div>
//             </div>

//             {/* Cart */}
//             <div
//               className="flex flex-col items-center cursor-pointer"
//               // onClick={() => setCartOpen(true)}
//               onClick={() => setCartOpen(true)}
//             >
//               <span className="text-xs">Cart</span>
//               <div className="flex items-center mt-0">
//                 <span className="font-bold text-lg">0 Items</span>
//                 <FaShoppingCart className="w-6 h-6 ml-1 px-0.5" />
//               </div>
//             </div>

//             {/* Account */}
//             <div
//               onClick={() => navigate("/login")}
//               className="flex flex-col items-center cursor-pointer"
//             >
//               <span className="text-xs">My Account</span>
//               <div className="flex items-center mt-0">
//                 <span className="font-bold text-lg">Sign In</span>
//                 <FaUserAlt className="w-5 h-5 ml-1 px-0.5" />
//               </div>
//             </div>
//           </div>
//         </div>

//         <Header />
//       </section>

//       {/* =================== CART DRAWER (RIGHT SIDE) =================== */}
//       <Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}>
//         <Box
//           sx={{
//             width: { xs: 430, sm: 650 },
//             p: 3,
//           }}
//         >
//           {/* Header */}
//           <Box
//             sx={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//             }}
//           >
//             {/* <Typography variant="h6" fontWeight="bold">
//               YOUR CART
//             </Typography> */}
//             <Typography
//               variant="h6"
//               fontWeight="bold"
//               sx={{
//                 mx: "auto",
//                 textAlign: "center",
//                 position: "absolute",
//                 left: 0,
//                 right: 0,
//               }}
//             >
//               YOUR CART
//             </Typography>
//             <IconButton onClick={() => setCartOpen(false)}>
//               <CloseIcon />
//             </IconButton>
//           </Box>

//           <Divider sx={{ my: 2 }} />

//           {/* Cart Product Row */}
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               mb: 3,
//               gap: 2,
//             }}
//           >
//             {/* Image */}
//             <img
//               src="https://www.banarasee.in/cdn/shop/files/IMG_0612_7f9543d0-ae1f-4e85-9dbc-2224490c344a.jpg?v=1760868369"
//               alt="product"
//               style={{
//                 width: 85,
//                 height: 85,
//                 borderRadius: 6,
//                 objectFit: "cover",
//               }}
//             />

//             {/* Title + Description */}
//             <Box sx={{ flex: 1 }}>
//               <Typography
//                 variant="subtitle2"
//                 fontWeight="bold"
//                 sx={{ lineHeight: 1.3 }}
//               >
//                 Banarasee Handwoven Tissue Saree With Thread Embroidered
//                 Border-Yellow
//               </Typography>

//               <Typography
//                 variant="caption"
//                 color="text.secondary"
//                 sx={{ mt: 0.5, lineHeight: 1.3 }}
//               >
//                 Saree:length 5.4 metre breadth:1.12 metre | Blouse:length-0.88
//                 metre | Yellow (Gold Tone) | Tissue
//               </Typography>
//             </Box>

//             {/* Quantity Box */}
//             <Box sx={{ display: "flex", alignItems: "center" }}>
//               <IconButton size="small">
//                 <RemoveIcon />
//               </IconButton>

//               <Box
//                 sx={{
//                   width: 32,
//                   height: 28,
//                   border: "1px solid #ccc",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   mx: 1,
//                   borderRadius: "4px",
//                 }}
//               >
//                 1
//               </Box>

//               <IconButton size="small">
//                 <AddIcon />
//               </IconButton>
//             </Box>

//             {/* Price */}
//             <Typography fontWeight="bold" sx={{ whiteSpace: "nowrap" }}>
//               ₹2,199.00
//             </Typography>
//           </Box>

//           {/* Subtotal */}
//           <Box sx={{ my: 12 }} />

//           <Box sx={{ display: "flex", justifyContent: "space-between" }}>
//             <Typography variant="h6" fontWeight="bold">
//               SUBTOTAL
//             </Typography>
//             <Typography variant="h6" fontWeight="bold">
//               ₹2,199.00
//             </Typography>
//           </Box>

//           <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
//             Tax included and shipping calculated at checkout
//           </Typography>

//           {/* Discount */}
//           <Box sx={{ mt: 3 }}>
//             <Box sx={{ display: "flex" }}>
//               <TextField
//                 placeholder="Discount Code"
//                 size="small"
//                 sx={{
//                   width: "45%",
//                   backgroundColor: "#f3f3f3",
//                   borderRadius: 1,
//                 }}
//               />

//               <Button
//                 variant="contained"
//                 sx={{
//                   backgroundColor: "black",
//                   ml: 1,
//                   px: 3,
//                   "&:hover": { backgroundColor: "#222" },
//                   height: 40,
//                 }}
//               >
//                 APPLY
//               </Button>
//             </Box>

//             <Typography
//               variant="caption"
//               sx={{ color: "red", mt: 0.5, display: "block" }}
//             >
//               Please enter coupon code to continue
//             </Typography>
//           </Box>

//           <Typography
//             variant="body2"
//             sx={{
//               color: "#944466",
//               cursor: "pointer",
//               mt: 2,
//               display: "flex",
//               alignItems: "center",
//               gap: 1,
//             }}
//           >
//             <MdDiscount style={{ fontSize: 22, color: "black" }} />
//             Click here for discount codes
//           </Typography>
//         </Box>

//         {/* Checkout Button */}
//         <Button
//           // fullWidth
//           fullWidth={false}
//           variant="contained"
//           sx={{
//             width: "90%",
//             mx: "auto",
//             backgroundColor: "#c78f36",
//             color: "black",
//             borderRadius: "25px",
//             py: 1.3,
//             mt: 4,
//             fontWeight: "bold",
//             "&:hover": { backgroundColor: "#e6b800" },
//           }}
//         >
//           CHECK OUT
//         </Button>
//       </Drawer>
//     </div>
//   );
// }
import { useState } from "react";
import { Search } from "lucide-react";
import {
  FaUserAlt,
  FaShoppingCart,
  FaHeart,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { MdDiscount } from "react-icons/md";

import Header from "../Header/Header";

import {
  Drawer,
  Box,
  Typography,
  Divider,
  IconButton,
  Button,
  TextField,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import Header1 from "../Header1/Header1";

export default function Navbar() {
  const navigate = useNavigate();
  const [cartOpen, setCartOpen] = useState(false);

  // 👉 NEW STATE FOR MOBILE MENU
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="w-full relative">
      {/* TOP BLACK STRIP */}
      <div className="bg-black w-full h-2"></div>

      {/* ===================== MAIN NAVBAR =========v============ */}
      <div
        className="
          bg-orange-500 text-white py-3 px-4 
          flex items-center justify-between gap-3
          md:px-8 lg:px-16
        "
      >
        {/* LEFT - Location */}
        <div className="hidden md:flex flex-col items-center text-xs md:text-sm font-semibold leading-tight">
          <span>Delivery to</span>
          <div className="flex items-center font-bold mt-1">
            <span>Location</span>
            <FaMapMarkerAlt className="w-4 h-4 md:w-5 md:h-5 ml-1" />
          </div>
        </div>

        {/* CENTER SEARCH + LOGO */}
        <div className="flex flex-1 justify-center items-center relative">
          {/* SEARCH BAR */}
          <div
            className="
              flex items-center bg-white rounded-full w-full 
              max-w-[180px] xs:max-w-[240px] sm:max-w-[330px] md:max-w-[480px]
              px-3 shadow-md
            "
          >
            <input
              type="text"
              placeholder="Search Products, Brands, Offers"
              className="flex-1 py-1.5 px-2 text-gray-700 focus:outline-none rounded-full text-xs sm:text-sm"
            />
            <Search className="w-4 h-4 text-gray-600" />
          </div>

          {/* LOGO */}
          <img
            src="https://www.crazzyhub.com/static/media/weblogo.77a9ceab0e5b281d7a91.png"
            alt="logo"
            onClick={() => navigate("/")}
            className="
              h-10 sm:h-14 md:h-20
              w-auto absolute right-0 -top-1 sm:-top-2 cursor-pointer
            "
          />
        </div>

        {/* RIGHT SIDE (Desktop) */}
        <div className="hidden sm:flex items-center gap-6 text-xs md:text-sm font-semibold">
          {/* Wishlist */}
          <div className="flex flex-col items-center cursor-pointer">
            <span className="text-[10px]">Wishlist</span>
            <div className="flex items-center">
              <span className="font-bold text-sm">0 Items</span>
              <FaHeart className="w-5 h-5 ml-1" />
            </div>
          </div>

          {/* Cart */}
          <div
            className="flex flex-col items-center cursor-pointer"
            onClick={() => setCartOpen(true)}
          >
            <span className="text-[10px]">Cart</span>
            <div className="flex items-center">
              <span className="font-bold text-sm">0 Items</span>
              <FaShoppingCart className="w-5 h-5 ml-1" />
            </div>
          </div>

          {/* Account */}
          <div
            onClick={() => navigate("/login")}
            className="flex flex-col items-center cursor-pointer"
          >
            <span className="text-[10px]">My Account</span>
            <div className="flex items-center">
              <span className="font-bold text-sm">Sign In</span>
              <FaUserAlt className="w-4 h-4 ml-1" />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE (Mobile) + HAMBURGER ICON */}
        <div className="sm:hidden flex items-center gap-4">
          <FaHeart className="w-5 h-5" />

          <FaShoppingCart
            onClick={() => setCartOpen(true)}
            className="w-5 h-5"
          />

          {/* NEW HAMBURGER MENU BUTTON */}
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 border border-white rounded-md"
          >
            <div className="space-y-1">
              <span className="block w-5 h-0.5 bg-white"></span>
              <span className="block w-5 h-0.5 bg-white"></span>
              <span className="block w-5 h-0.5 bg-white"></span>
            </div>
          </button>
        </div>
      </div>

      {/* MEGA MENU */}
      <Header />
      <Header1 />
      {/* ===================== MOBILE SLIDE MENU ===================== */}
      <div
        className={`fixed top-0 left-0 h-full bg-white shadow-lg z-[3000] transition-all duration-300 
        ${mobileOpen ? "w-64" : "w-0"} overflow-hidden`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold">Menu</h2>

          <button onClick={() => setMobileOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        <div className="flex flex-col gap-4 p-5 text-black font-medium text-base">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/about")}>About</span>
          <span onClick={() => navigate("/services")}>Services</span>
          <span onClick={() => navigate("/skills")}>Skills</span>
          <span onClick={() => navigate("/portfolio")}>Portfolio</span>
          <span onClick={() => navigate("/contact")}>Contact</span>
        </div>
      </div>

      {/* BACKDROP */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/40 z-[2500]"
        ></div>
      )}

      {/* ===================== CART DRAWER ===================== */}
      <Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}>
        <Box
          sx={{
            width: { xs: 310, sm: 400, md: 520 },
            p: { xs: 2, sm: 3 },
          }}
        >
          {/* Drawer Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              position: "relative",
              mb: 2,
            }}
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{
                textAlign: "center",
                mx: "auto",
                position: "absolute",
                left: 0,
                right: 0,
              }}
            >
              YOUR CART
            </Typography>

            <IconButton onClick={() => setCartOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Example Cart Item */}
          <Box sx={{ display: "flex", alignItems: "center", mb: 3, gap: 2 }}>
            <img
              src="https://www.banarasee.in/cdn/shop/files/IMG_0612_7f9543d0-ae1f-4e85-9dbc-2224490c344a.jpg?v=1760868369"
              alt="product"
              style={{
                width: 80,
                height: 80,
                borderRadius: 6,
                objectFit: "cover",
              }}
            />

            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Banarasee Handwoven Tissue Saree With Embroidered Border
              </Typography>

              <Typography variant="caption" color="text.secondary">
                Saree: 5.4m | Blouse: 0.88m | Yellow | Tissue
              </Typography>
            </Box>

            {/* Qty */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <IconButton size="small">
                <RemoveIcon />
              </IconButton>

              <Box
                sx={{
                  width: 30,
                  height: 26,
                  border: "1px solid #ccc",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: 1,
                  borderRadius: "4px",
                }}
              >
                1
              </Box>

              <IconButton size="small">
                <AddIcon />
              </IconButton>
            </Box>

            <Typography fontWeight="bold">₹2,199</Typography>
          </Box>

          {/* Subtotal Section */}
          <Box sx={{ mt: 8 }} />

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" fontWeight="bold">
              SUBTOTAL
            </Typography>
            <Typography variant="h6" fontWeight="bold">
              ₹2,199
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Tax included. Shipping calculated at checkout.
          </Typography>

          {/* Discount Form */}
          <Box sx={{ mt: 3 }}>
            <Box sx={{ display: "flex" }}>
              <TextField
                placeholder="Discount Code"
                size="small"
                sx={{
                  width: "50%",
                  backgroundColor: "#f3f3f3",
                  borderRadius: 1,
                }}
              />
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "black",
                  ml: 1,
                  px: 3,
                  height: 40,
                  "&:hover": { backgroundColor: "#222" },
                }}
              >
                APPLY
              </Button>
            </Box>

            <Typography
              variant="caption"
              sx={{ color: "red", mt: 1, display: "block" }}
            >
              Please enter coupon code to continue
            </Typography>
          </Box>

          {/* Discount Link */}
          <Typography
            variant="body2"
            sx={{
              color: "#944466",
              cursor: "pointer",
              mt: 2,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <MdDiscount style={{ fontSize: 22, color: "black" }} />
            Click here for discount codes
          </Typography>

          {/* Checkout Button */}
          <Button
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: "#c78f36",
              color: "black",
              borderRadius: "25px",
              py: 1.3,
              mt: 4,
              fontWeight: "bold",
              "&:hover": { backgroundColor: "#e6b800" },
            }}
          >
            CHECK OUT
          </Button>
        </Box>
      </Drawer>
    </div>
  );
}
