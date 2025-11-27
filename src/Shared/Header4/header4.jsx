

// import * as React from "react";
// import {
//   Box,
//   Drawer,
//   Typography,
//   Button,
//   Divider,
//   IconButton,
// } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import RemoveIcon from "@mui/icons-material/Remove";
// import DeleteIcon from "@mui/icons-material/Delete";

// export default function CartDrawer() {
//   const [open, setOpen] = React.useState(false);

//   const toggleDrawer = (value) => () => {
//     setOpen(value);
//   };

//   return (
//     <>
//       {/* TOP HEADER BUTTON */}
//       <Box
//         sx={{
//           width: "100%",
//           padding: "15px 25px",
//           backgroundColor: "#fff",
//           borderBottom: "1px solid #ddd",
//           display: "flex",
//           justifyContent: "flex-end",
//         }}
//       >
//         <Button
//           onClick={toggleDrawer(true)}
//           sx={{
//             backgroundColor: "#000",
//             color: "#fff",
//             textTransform: "none",
//             px: 3,
//             borderRadius: "10px",
//           }}
//         >
//           Open Cart
//         </Button>
//       </Box>

//       {/* CART DRAWER */}
//       <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
//         <Box
//           sx={{
//             width: 850,
//             height: "100vh",
//             backgroundColor: "#fff",
//             display: "flex",
//             flexDirection: "row",
//             overflow: "hidden",
//             fontFamily: "Poppins, sans-serif",
//           }}
//         >
//           {/* ---------------- LEFT SECTION ---------------- */}
//           <Box sx={{ width: "60%", p: 3, overflowY: "auto" }}>
//             <Typography sx={{ fontSize: "22px", fontWeight: 600, mb: 2 }}>
//               YOUR CART
//             </Typography>

//             <Box
//               sx={{
//                 background: "#f8f8f8",
//                 padding: "10px 15px",
//                 borderRadius: "6px",
//                 mb: 3,
//                 borderBottom: "1px solid #6ec9d7", // Corrected single #
//                 pb: 2, // Extra bottom padding
//               }}
//             >
//               Congratulations! You are eligible for free shipping!
//             </Box>

//             {/* PRODUCT CARD */}
//             <Box sx={{ display: "flex", mb: 3 }}>
//               <img
//                 src="https://www.suvikastudio.com/cdn/shop/files/purple_converted.jpg?v=1757494409&width=300"
//                 alt=""
//                 style={{
//                   width: 120,
//                   height: 120,
//                   borderRadius: 8,
//                   objectFit: "cover",
//                 }}
//               />

//               <Box sx={{ marginLeft: 2, flexGrow: 1 }}>
//                 <Typography sx={{ fontWeight: 600 }}>
//                   SUV2856 - LAVENDER
//                 </Typography>

//                 <Typography sx={{ fontWeight: 600, color: "#333" }}>
//                   Rs. 2,150.00
//                 </Typography>

//                 <Typography sx={{ fontSize: "13px", color: "#555" }}>
//                   color: LAVENDER
//                 </Typography>

//                 {/* Quantity Row */}
//                 <Box
//                   sx={{
//                     display: "flex",
//                     alignItems: "center",
//                     mt: 1,
//                     gap: 1,
//                   }}
//                 >
//                   <Box
//                     sx={{
//                       display: "flex",
//                       border: "1px solid #ccc",
//                       borderRadius: "8px",
//                       padding: "5px 10px",
//                       alignItems: "center",
//                       gap: 1,
//                     }}
//                   >
//                     <IconButton size="small">
//                       <RemoveIcon />
//                     </IconButton>
//                     <Typography>1</Typography>
//                     <IconButton size="small">
//                       <AddIcon />
//                     </IconButton>
//                   </Box>

//                   <IconButton size="small">
//                     <DeleteIcon />
//                   </IconButton>
//                 </Box>
//               </Box>
//             </Box>

//             {/* Discount Section */}
//             <Divider sx={{ my: 2 }} />
//             <Typography sx={{ fontWeight: 600, mb: 1 }}>Discount</Typography>

//             <Box
//               sx={{
//                 display: "flex",
//                 gap: 1,
//                 mb: 3,
//                 background: "#fff",
//               }}
//             >
//               <input
//                 type="text"
//                 placeholder="Please enter discount code"
//                 style={{
//                   flexGrow: 1,
//                   padding: "12px",
//                   borderRadius: "8px",
//                   border: "1px solid #ccc",
//                   outline: "none",
//                 }}
//               />
//               <Button
//                 sx={{
//                   backgroundColor: "#6ec9d7",
//                   color: "#fff",
//                   px: 3,
//                   borderRadius: "8px",
//                   textTransform: "none",
//                 }}
//               >
//                 Apply
//               </Button>
//             </Box>
//             <Box sx={{ display: "flex", gap: 3, mb: 2 }}>
//               <Typography
//                 sx={{
//                   fontSize: "0.875rem",
//                   cursor: "pointer",
//                   color: "#333333",
//                 }}
//               >
//                 Order note
//               </Typography>
//               <Typography
//                 sx={{
//                   fontSize: "0.875rem",
//                   cursor: "pointer",
//                   color: "#333333",
//                 }}
//               >
//                 Shipping
//               </Typography>
//               <Typography
//                 sx={{
//                   fontSize: "0.875rem",
//                   cursor: "pointer",
//                   color: "#333333",
//                 }}
//               >
//                 Share cart
//               </Typography>
//             </Box>

//             <Typography sx={{ fontWeight: 600, mb: 1 }}>TOTAL</Typography>

//             <Typography
//               sx={{
//                 fontWeight: 700,
//                 fontSize: "20px",
//                 mb: 2,
//               }}
//             >
//               RS. 2,150.00
//             </Typography>

//             <Typography sx={{ fontSize: "13px", color: "#666", mb: 3 }}>
//               Please use Estimate shipping for more details.
//             </Typography>

//             {/* Buttons */}
//             <Box sx={{ display: "flex", gap: 2 }}>
//               <Button
//                 fullWidth
//                 sx={{
//                   background: "#b23232",
//                   color: "#fff",
//                   padding: "12px",
//                   borderRadius: "8px",
//                   textTransform: "none",
//                 }}
//               >
//                 View Cart
//               </Button>

//               <Button
//                 fullWidth
//                 sx={{
//                   background: "#6ec9d7",
//                   color: "#fff",
//                   padding: "12px",
//                   borderRadius: "8px",
//                   textTransform: "none",
//                 }}
//               >
//                 Check out
//               </Button>
//             </Box>
//           </Box>

//           {/* ---------------- RIGHT SECTION ---------------- */}
//           <Box
//             sx={{
//               width: "40%",
//               borderLeft: "1px solid #ddd",
//               p: 3,
//               overflowY: "auto",
//             }}
//           >
//             <Typography sx={{ fontSize: "18px", fontWeight: 600, mb: 2 }}>
//               You'll love this too
//             </Typography>

//             {/* 1 */}
//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 mb: 3,
//               }}
//             >
//               <Box sx={{ display: "flex", gap: 2 }}>
//                 <img
//                   src="https://www.suvikastudio.com/cdn/shop/files/pink_converted.jpg?v=1757494409&width=168"
//                   style={{
//                     width: 90,
//                     height: 90,
//                     borderRadius: 8,
//                     objectFit: "cover",
//                   }}
//                 />
//                 <Box>
//                   <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
//                     SUV2856 - PINK
//                   </Typography>
//                   <Typography>Rs. 2,150.00</Typography>
//                 </Box>
//               </Box>

//               <Button
//                 sx={{
//                   background: "#6ec9d7",
//                   color: "#fff",
//                   minWidth: "40px",
//                   height: "40px",
//                   borderRadius: "8px",
//                 }}
//               >
//                 +
//               </Button>
//             </Box>

//             {/* 2 */}
//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 mb: 3,
//               }}
//             >
//               <Box sx={{ display: "flex", gap: 2 }}>
//                 <img
//                   src="https://www.suvikastudio.com/cdn/shop/files/c88f6b_77f3ebe6ceb441bcb91d8d47becdce2c_mv2.avif?v=1758724464&width=168"
//                   style={{
//                     width: 90,
//                     height: 90,
//                     borderRadius: 8,
//                     objectFit: "cover",
//                   }}
//                 />
//                 <Box>
//                   <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
//                     SUV2176 - GREY
//                   </Typography>
//                   <Typography>Rs. 1,600.00</Typography>
//                 </Box>
//               </Box>

//               <Button
//                 sx={{
//                   background: "#6ec9d7",
//                   color: "#fff",
//                   minWidth: "40px",
//                   height: "40px",
//                   borderRadius: "8px",
//                 }}
//               >
//                 +
//               </Button>
//             </Box>

//             {/* 3 */}
//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 mb: 3,
//               }}
//             >
//               <Box sx={{ display: "flex", gap: 2 }}>
//                 <img
//                   src="https://www.suvikastudio.com/cdn/shop/files/95D4D1F0-9DD0-4DBC-9542-D8BE53278C3B.jpg?v=1763690510&width=168"
//                   style={{
//                     width: 100,
//                     height: 100,
//                     borderRadius: 8,
//                     objectFit: "cover",
//                   }}
//                 />
//                 <Box>
//                   <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>
//                     SUV2850 - RAMABLUE
//                   </Typography>
//                   <Typography
//                     sx={{ textDecoration: "line-through", color: "red", }}
//                   >
//                     Rs. 3,250.00
//                   </Typography>
//                   <Typography sx={{ fontWeight: 600, color: "#333" }}>
//                     Rs. 2,925.00
//                   </Typography>
//                 </Box>
//               </Box>

//               <Button
//                 sx={{
//                   background: "#6ec9d7",
//                   color: "#fff",
//                   minWidth: "40px",
//                   height: "40px",
//                   borderRadius: "8px",
//                 }}
//               >
//                 +
//               </Button>
//             </Box>

//             {/* 4 */}
//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 mb: 3,
//               }}
//             >
//               <Box sx={{ display: "flex", gap: 2 }}>
//                 <img
//                   src="https://www.suvikastudio.com/cdn/shop/files/WhatsApp_Image_2025-10-28_at_17.53.11_1.jpg?v=1761656245&width=168"
//                   style={{
//                     width: 100,
//                     height: 100,
//                     borderRadius: 8,
//                     objectFit: "cover",
//                   }}
//                 />
//                 <Box>
//                   <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
//                     SUV3806 - WHITE WITH MAROON
//                   </Typography>
//                   <Typography>Rs. 1,500.00</Typography>
//                 </Box>
//               </Box>

//               <Button
//                 sx={{
//                   background: "#6ec9d7",
//                   color: "#fff",
//                   minWidth: "40px",
//                   height: "40px",
//                   borderRadius: "8px",
//                 }}
//               >
//                 +
//               </Button>
//             </Box>

//             {/* 5 */}
//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 mb: 3,
//               }}
//             >
//               <Box sx={{ display: "flex", gap: 2 }}>
//                 <img
//                   src="https://www.suvikastudio.com/cdn/shop/files/pink_converted.jpg?v=1757494409&width=168"
//                   style={{
//                     width: 90,
//                     height: 90,
//                     borderRadius: 8,
//                     objectFit: "cover",
//                   }}
//                 />
//                 <Box>
//                   <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
//                     SUV2856 - PINK
//                   </Typography>
//                   <Typography>Rs. 2,150.00</Typography>
//                 </Box>
//               </Box>

//               <Button
//                 sx={{
//                   background: "#6ec9d7",
//                   color: "#fff",
//                   minWidth: "40px",
//                   height: "40px",
//                   borderRadius: "8px",
//                 }}
//               >
//                 +
//               </Button>
//             </Box>

//             {/* 6 */}
//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 mb: 3,
//               }}
//             >
//               <Box sx={{ display: "flex", gap: 2 }}>
//                 <img
//                   src="https://www.suvikastudio.com/cdn/shop/files/c88f6b_77f3ebe6ceb441bcb91d8d47becdce2c_mv2.avif?v=1758724464&width=168"
//                   style={{
//                     width: 90,
//                     height: 90,
//                     borderRadius: 8,
//                     objectFit: "cover",
//                   }}
//                 />
//                 <Box>
//                   <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
//                     SUV2176 - GREY
//                   </Typography>
//                   <Typography>Rs. 1,600.00</Typography>
//                 </Box>
//               </Box>

//               <Button
//                 sx={{
//                   background: "#6ec9d7",
//                   color: "#fff",
//                   minWidth: "40px",
//                   height: "40px",
//                   borderRadius: "8px",
//                 }}
//               >
//                 +
//               </Button>
//             </Box>
//           </Box>
//         </Box>
//       </Drawer>
//     </>
//   );
// }


import * as React from "react";
import {
  Box,
  Drawer,
  Typography,
  Button,
  Divider,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CartDrawer() {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (value) => () => {
    setOpen(value);
  };

  return (
    <>
      {/* TOP HEADER BUTTON */}
      <Box
        sx={{
          width: "100%",
          padding: { xs: "10px 15px", sm: "12px 20px", md: "15px 25px" },
          backgroundColor: "#fff",
          borderBottom: "1px solid #ddd",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <Button
          onClick={toggleDrawer(true)}
          sx={{
            backgroundColor: "#000",
            color: "#fff",
            textTransform: "none",
            px: { xs: 2, sm: 3 },
            py: { xs: 0.5, sm: 1 },
            borderRadius: "10px",
            fontSize: { xs: "0.75rem", sm: "0.875rem", md: "1rem" },
          }}
        >
          Open Cart
        </Button>
      </Box>

      {/* CART DRAWER */}
      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            width: { xs: "100%", sm: 500, md: 850 },
          },
        }}
      >
        <Box
          sx={{
            height: "100vh",
            backgroundColor: "#fff",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            overflow: "hidden",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          {/* ---------------- LEFT SECTION ---------------- */}
          <Box
            sx={{
              width: { xs: "100%", md: "60%" },
              p: { xs: 2, sm: 3 },
              overflowY: "auto",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "18px", md: "22px" },
                fontWeight: 600,
                mb: 2,
              }}
            >
              YOUR CART
            </Typography>

            <Box
              sx={{
                background: "#f8f8f8",
                padding: "10px 15px",
                borderRadius: "6px",
                mb: 3,
                borderBottom: "1px solid #6ec9d7",
                pb: 2,
                fontSize: { xs: "0.8rem", sm: "0.875rem" },
              }}
            >
              Congratulations! You are eligible for free shipping!
            </Box>

            {/* PRODUCT CARD */}
            <Box
              sx={{
                display: "flex",
                mb: 3,
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
              }}
            >
              <img
                src="https://www.suvikastudio.com/cdn/shop/files/purple_converted.jpg?v=1757494409&width=300"
                alt=""
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 8,
                  objectFit: "cover",
                }}
              />

              <Box sx={{ flexGrow: 1 }}>
                <Typography sx={{ fontWeight: 600 }}>
                  SUV2856 - LAVENDER
                </Typography>
                <Typography sx={{ fontWeight: 600, color: "#333" }}>
                  Rs. 2,150.00
                </Typography>
                <Typography sx={{ fontSize: "13px", color: "#555" }}>
                  color: LAVENDER
                </Typography>

                {/* Quantity Row */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mt: 1,
                    gap: 1,
                    flexWrap: "wrap",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                      padding: "5px 10px",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <IconButton size="small">
                      <RemoveIcon />
                    </IconButton>
                    <Typography>1</Typography>
                    <IconButton size="small">
                      <AddIcon />
                    </IconButton>
                  </Box>

                  <IconButton size="small">
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Box>
            </Box>

            {/* Discount Section */}
            <Divider sx={{ my: 2 }} />
            <Typography sx={{ fontWeight: 600, mb: 1 }}>Discount</Typography>

            <Box
              sx={{
                display: "flex",
                gap: 1,
                mb: 3,
                flexDirection: { xs: "column", sm: "row" },
              }}
            >
              <input
                type="text"
                placeholder="Please enter discount code"
                style={{
                  flexGrow: 1,
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  outline: "none",
                  width: "100%",
                }}
              />
              <Button
                sx={{
                  backgroundColor: "#6ec9d7",
                  color: "#fff",
                  px: 3,
                  py: { xs: 1, sm: "12px" },
                  borderRadius: "8px",
                  textTransform: "none",
                  mt: { xs: 1, sm: 0 },
                }}
              >
                Apply
              </Button>
            </Box>

            {/* Tabs Text */}
            <Box sx={{ display: "flex", gap: 3, mb: 2, flexWrap: "wrap" }}>
              {["Order note", "Shipping", "Share cart"].map((tab) => (
                <Typography
                  key={tab}
                  sx={{
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    color: "#333333",
                  }}
                >
                  {tab}
                </Typography>
              ))}
            </Box>

            {/* TOTAL */}
            <Typography sx={{ fontWeight: 600, mb: 1 }}>TOTAL</Typography>
            <Typography sx={{ fontWeight: 700, fontSize: "20px", mb: 2 }}>
              RS. 2,150.00
            </Typography>
            <Typography sx={{ fontSize: "13px", color: "#666", mb: 3 }}>
              Please use Estimate shipping for more details.
            </Typography>

            {/* Buttons */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexDirection: { xs: "column", sm: "row" },
              }}
            >
              <Button
                fullWidth
                sx={{
                  background: "#b23232",
                  color: "#fff",
                  padding: "12px",
                  borderRadius: "8px",
                  textTransform: "none",
                }}
              >
                View Cart
              </Button>

              <Button
                fullWidth
                sx={{
                  background: "#6ec9d7",
                  color: "#fff",
                  padding: "12px",
                  borderRadius: "8px",
                  textTransform: "none",
                }}
              >
                Check out
              </Button>
            </Box>
          </Box>

          {/* ---------------- RIGHT SECTION ---------------- */}
          <Box
            sx={{
              width: { xs: "100%", md: "40%" },
              borderLeft: { xs: "none", md: "1px solid #ddd" },
              borderTop: { xs: "1px solid #ddd", md: "none" },
              p: { xs: 2, sm: 3 },
              overflowY: "auto",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "16px", md: "18px" },
                fontWeight: 600,
                mb: 2,
              }}
            >
              You'll love this too
            </Typography>

            {/* 1 */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box sx={{ display: "flex", gap: 2 }}>
                <img
                  src="https://www.suvikastudio.com/cdn/shop/files/pink_converted.jpg?v=1757494409&width=168"
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: 8,
                    objectFit: "cover",
                  }}
                />
                <Box>
                  <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
                    SUV2856 - PINK
                  </Typography>
                  <Typography>Rs. 2,150.00</Typography>
                </Box>
              </Box>

              <Button
                sx={{
                  background: "#6ec9d7",
                  color: "#fff",
                  minWidth: "40px",
                  height: "40px",
                  borderRadius: "8px",
                }}
              >
                +
              </Button>
            </Box>

            {/* 2 */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box sx={{ display: "flex", gap: 2 }}>
                <img
                  src="https://www.suvikastudio.com/cdn/shop/files/c88f6b_77f3ebe6ceb441bcb91d8d47becdce2c_mv2.avif?v=1758724464&width=168"
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: 8,
                    objectFit: "cover",
                  }}
                />
                <Box>
                  <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
                    SUV2176 - GREY
                  </Typography>
                  <Typography>Rs. 1,600.00</Typography>
                </Box>
              </Box>

              <Button
                sx={{
                  background: "#6ec9d7",
                  color: "#fff",
                  minWidth: "40px",
                  height: "40px",
                  borderRadius: "8px",
                }}
              >
                +
              </Button>
            </Box>

            {/* 3 */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box sx={{ display: "flex", gap: 2 }}>
                <img
                  src="https://www.suvikastudio.com/cdn/shop/files/95D4D1F0-9DD0-4DBC-9542-D8BE53278C3B.jpg?v=1763690510&width=168"
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 8,
                    objectFit: "cover",
                  }}
                />
                <Box>
                  <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>
                    SUV2850 - RAMABLUE
                  </Typography>
                  <Typography
                    sx={{ textDecoration: "line-through", color: "red" }}
                  >
                    Rs. 3,250.00
                  </Typography>
                  <Typography sx={{ fontWeight: 600, color: "#333" }}>
                    Rs. 2,925.00
                  </Typography>
                </Box>
              </Box>

              <Button
                sx={{
                  background: "#6ec9d7",
                  color: "#fff",
                  minWidth: "40px",
                  height: "40px",
                  borderRadius: "8px",
                }}
              >
                +
              </Button>
            </Box>

            {/* 4 */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box sx={{ display: "flex", gap: 2 }}>
                <img
                  src="https://www.suvikastudio.com/cdn/shop/files/WhatsApp_Image_2025-10-28_at_17.53.11_1.jpg?v=1761656245&width=168"
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 8,
                    objectFit: "cover",
                  }}
                />
                <Box>
                  <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
                    SUV3806 - WHITE WITH MAROON
                  </Typography>
                  <Typography>Rs. 1,500.00</Typography>
                </Box>
              </Box>

              <Button
                sx={{
                  background: "#6ec9d7",
                  color: "#fff",
                  minWidth: "40px",
                  height: "40px",
                  borderRadius: "8px",
                }}
              >
                +
              </Button>
            </Box>

            {/* 5 */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box sx={{ display: "flex", gap: 2 }}>
                <img
                  src="https://www.suvikastudio.com/cdn/shop/files/pink_converted.jpg?v=1757494409&width=168"
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: 8,
                    objectFit: "cover",
                  }}
                />
                <Box>
                  <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
                    SUV2856 - PINK
                  </Typography>
                  <Typography>Rs. 2,150.00</Typography>
                </Box>
              </Box>

              <Button
                sx={{
                  background: "#6ec9d7",
                  color: "#fff",
                  minWidth: "40px",
                  height: "40px",
                  borderRadius: "8px",
                }}
              >
                +
              </Button>
            </Box>

            {/* 6 */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box sx={{ display: "flex", gap: 2 }}>
                <img
                  src="https://www.suvikastudio.com/cdn/shop/files/c88f6b_77f3ebe6ceb441bcb91d8d47becdce2c_mv2.avif?v=1758724464&width=168"
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: 8,
                    objectFit: "cover",
                  }}
                />
                <Box>
                  <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
                    SUV2176 - GREY
                  </Typography>
                  <Typography>Rs. 1,600.00</Typography>
                </Box>
              </Box>

              <Button
                sx={{
                  background: "#6ec9d7",
                  color: "#fff",
                  minWidth: "40px",
                  height: "40px",
                  borderRadius: "8px",
                }}
              >
                +
              </Button>
            </Box>
          </Box>
        </Box>
        
      </Drawer>
    </>
  );
}
