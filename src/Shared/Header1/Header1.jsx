
import { useState } from "react";
import {
  Drawer,
  Box,
  Typography,
  Divider,
  IconButton,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CartDrawer() {
  const [cartOpen, setCartOpen] = useState(false);

  // Ye function "Add to Cart" button me call hoga
  const handleAddToCart = () => {
    setCartOpen(true); // Drawer open kar do
  };

  return (
    <div>
      {/* Example "Add to Cart" Button */}
      <Button variant="contained" onClick={handleAddToCart}>
        Add To Cart
      </Button>

      {/* Drawer */}
      <Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}>
        <Box
          sx={{
             width: { xs: 310, sm: 400, md: 510 },

            p: { xs: 2, sm: 2 },
          }}
        >
        {/* <Box
          sx={{
            width: { xs: 280, sm: 350, md: 490 }, // width chhota
            maxWidth: 450,
            height: { xs: "80vh", sm: "80vh", md: "96vh" }, // height chhota, screen ke % ke hisaab se
            p: { xs: 2, sm: 3 },
            overflowY: "auto", // agar content zyada ho to scroll enable
          }}
        > */}
          {/* Drawer Header */}
          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ textAlign: "left", flex: 1, color: "#4f3f50" }} 
            >
              MAIN CART
            </Typography>
            <IconButton onClick={() => setCartOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Product - Total Row */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 1,
              mt: 1,
              px: 0.5,
            }}
          >
            <Typography fontWeight="bold" sx={{ color: "#4f3f50" }}>
              Product
            </Typography>
            <Typography fontWeight="bold" sx={{ color: "#4f3f50" }}>
              Total
            </Typography>
          </Box>

          <Divider sx={{ my: 1 }} />

          {/* <Divider sx={{ my: 2 }} /> */}

          {/* Cart Item */}
          <Box sx={{ display: "flex", mb: 3, gap: 2 }}>
            <img
              src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQl0n5wf95Bg25w9ZsirQA7g7HD7IsN2iRuSITqIIYwoMMPM2a50AC7LgsH4XpACCjFXiapuXLSsIcsuCf51JFHWvtjYhdFFhEfu7qRKaaIe4OlykLvxnHj"
              alt="product"
              style={{
                width: 110,
                height: 150,
                borderRadius: 4,
                objectFit: "cover",
              }}
            />

            <Box sx={{ flex: 1, color: "#4f3f50" }}>
              <Typography variant="subtitle1" fontWeight="bold">
                Black Floral Embroidered Bundi Set
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ₹116,000
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Size: XS
              </Typography>

              {/* Quantity and Delete */}
              <Box
                sx={{ display: "flex", alignItems: "center", mt: 1, gap: 1 }}
              >
                <IconButton size="small">
                  <RemoveIcon />
                </IconButton>

                <Box
                  sx={{
                    width: 32,
                    height: 28,
                    border: "1px solid #ccc",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 1,
                    mt: 0,
                  }}
                >
                  1
                </Box>

                <IconButton size="small">
                  <AddIcon />
                </IconButton>

                <IconButton size="small" sx={{ ml: "auto" }}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 10 }} />

          {/* Estimated Total */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 1,
              color: "#4f3f50",
            }}
          >
            <Divider sx={{ my: 1 }} />

            <Typography fontWeight="bold">Estimated total</Typography>
            <Typography fontWeight="bold">₹116,000</Typography>
          </Box>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3, color: "#4f3f50" }}
          >
            Taxes, Discounts and shipping calculated at checkout
          </Typography>

          {/* First Button - CHECK OUT */}
          <Button
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: "black",
              color: "white",
              borderRadius: 2,
              py: 1.5,
              fontWeight: "bold",
              mb: 2,
              "&:hover": { backgroundColor: "#333" },
            }}
          >
            CHECK OUT
          </Button>

          {/* Second Button - VIEW MY CART */}
          <Button
            variant="outlined"
            fullWidth
            sx={{
              borderColor: "black",
              color: "black",
              borderRadius: 2,
              py: 1.5,
              fontWeight: "bold",
              "&:hover": { borderColor: "#333", backgroundColor: "#f5f5f5" },
            }}
          >
            VIEW MY CART
          </Button>
        </Box>
          </Drawer>
          
      </div>
      
  );
}