import React, { useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";

import { useNavigate } from "react-router-dom";
import { CiHeart } from "react-icons/ci";

import { FaStar } from "react-icons/fa";
import Best_Selling from "../Best_SellingForDetailPage/Best_Selling";
import DressMaterial from "../DressMaterial /DressMaterial";
import Occasion from "../ForEveryOccasion/Occasion";
import Arrival from "../ NewArrival/Arrival";
import ProductRow from "../ProductRow/ProductRow";
import Sarees from "../Sarees/Sarees";
import FeaturedProducts from "../FeaturedProducts/FeaturedProducts";

const Card_Detail = () => {
      const [open, setOpen] = React.useState(false);

      const handleClickOpen = () => {
        setOpen(true);
      };

      const handleClose = () => {
        setOpen(false);
      };

  const navigate = useNavigate();

  const products = [
    {
      name: "Banarasee Handloom Cotton Silk Kota Checks Saree With Silver Zari Border Purple",
      price: "₹6,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_0375_268b1628-7b38-42a3-80e7-804ede94bf35.jpg?v=1761210385",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/files/IMG_0383_20567bc3-bbe9-4bef-90a5-1d670be3109c.jpg?v=1761210385",
    },
    {
      name: "Banarasee Handwoven Cotton Silk Saree With Buti Design Contrast Pallu Black Maroon",
      price: "₹7,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_0624_5f791440-d158-430f-bffd-3a421fee8c19.jpg?v=1760864807",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/files/IMG_0629_83518389-1da8-4d08-925e-3c019e0c7a82.jpg?v=1760864807",
    },
    {
      name: "Banarasee Handloom Plain Cotton Silk Saree With Contrast Border Navy Blue Red",
      price: "₹5,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_0205_01970e66-844b-4a83-ae4d-31f58252c343.jpg?v=1760505969",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/files/IMG_0212_e9287bb3-646d-49d9-947c-c2c2f9d48e9d.jpg?v=1760505986",
    },
    {
      name: "Banarasee Cotton Silk Saree With Gold Zari Border Contrast Pallu Burgundy Green",
      price: "₹8,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_0060_5c5418c6-6769-45e5-a5a1-ee6c92e89142.jpg?v=1761120501",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/files/IMG_0066_efaa51ca-d764-4fff-881d-6381833f1e13.jpg?v=1761120501",
    },
  ];

  const thumbnails = [
    "https://www.banarasee.in/cdn/shop/files/IMG_0629_83518389-1da8-4d08-925e-3c019e0c7a82.jpg?v=1760864807",
    "https://www.banarasee.in/cdn/shop/files/IMG_0624_5f791440-d158-430f-bffd-3a421fee8c19.jpg?v=1760864807",
    "https://www.banarasee.in/cdn/shop/files/IMG_0587_8bd705b4-0547-46c0-8c0e-1020a86f48da.jpg?v=1760868877",
    "https://www.banarasee.in/cdn/shop/files/IMG_0580_c1c2a33b-2e91-432a-97a4-b457ec4688bd.jpg?v=1760868877",
    "https://www.banarasee.in/cdn/shop/files/IMG_0589_858a6ea7-b904-4cfa-9f8b-5c69b5b91a95.jpg?v=1760868877",
    "https://www.banarasee.in/cdn/shop/files/IMG_0669_ae0da0cb-9d3d-4090-bece-6684748eba86.jpg?v=1760704707",
    "https://www.banarasee.in/cdn/shop/files/IMG_5557.jpg?v=1756455721",
    "https://www.banarasee.in/cdn/shop/files/IMG_0732_d13da717-43b2-4bd0-a99e-c087f1716633.jpg?v=1760850813",
    "https://judgeme.imgix.net/banarasee/1760210488__1760210458085-_25a6682__original.jpeg",
    "https://www.banarasee.in/cdn/shop/files/IMG_0741_5680a901-924f-4807-adf5-6fa0a179ae12.jpg?v=1760850813",
  ];

  const [mainImage, setMainImage] = useState(thumbnails[0]);
  const [color, setColor] = useState("Blush Pink & Yellow");
  const [size, setSize] = useState(
    "Saree:length 6.3M (including blouse piece)"
  );
  const [material, setMaterial] = useState("Satin");
  const [customizations, setCustomizations] = useState({
    fallAndPico: false,
    cottonInskirt: false,
    basicBlouse: false,
    prePleated: false,
    satinInskirt: false,
    designerBlouse: false,
  });

  const [accordionOpen, setAccordionOpen] = useState({
    productDetails: false,
    returnPolicy: false,
    additionalInfo: false,
  });

  function toggleCustomization(key) {
    setCustomizations((s) => ({ ...s, [key]: !s[key] }));
  }

  function toggleAccordion(key) {
    setAccordionOpen((s) => ({ ...s, [key]: !s[key] }));
  }

  return (
    <>
      <div className="min-h-screen bg-white text-gray-900 p-4 md:p-8">
        {/* ✅ GRID ADJUSTS ONLY ON LARGE SCREENS */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT SECTION */}
          <div className="flex lg:flex-row flex-col-reverse items-center lg:items-start overflow-y-auto  gap-4">
            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto w-full lg:w-28 justify-start lg:justify-start">
              {thumbnails.map((t, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(t)}
                  className={`flex-none w-16 h-16 lg:h-17 lg:w-16 sm:w-24 sm:h-28 border rounded overflow-hidden transition-all duration-300 ${
                    mainImage === t ? "ring-2 ring-orange-500 scale-105" : ""
                  }`}
                >
                  <img
                    src={t}
                    alt={`thumb-${i}`}
                    className="object-cover w-full h-full"
                  />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="relative bg-gray-50 rounded shadow-sm overflow-hidden w-full">
              <img
                src={mainImage}
                alt="main"
                className="w-full h-[60vh] sm:h-[70vh] lg:h-[120vh] object-cover rounded"
              />
              <div className="absolute left-3 bottom-3 bg-white/80 text-xs sm:text-sm rounded-full px-3 py-1 shadow-md">
                Click image to open expanded view
              </div>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex flex-col gap-4 mt-6 lg:mt-0 overflow-auto">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold">
              Banarasee Handloom Satin Hand Dyed Saree With Mirror Work - Blush
              Pink & Yellow
            </h1>
            <div className="text-sm text-[#000021]">SKU: BAAP3419</div>
            <div className="text-2xl  mt-2">₹ 2,499.00</div>
            <div className="text-xs text-gray-500">
              MRP Inclusive of all taxes
            </div>

            {/* OPTIONS */}
            <div className="mt-4 space-y-4 ">
              <SelectOption
                label="Color"
                value={color}
                setValue={setColor}
                options={["Blush Pink & Yellow"]}
              />
              <SelectOption
                label="Size"
                value={size}
                setValue={setSize}
                options={["Saree:length 6.3M (including blouse piece)"]}
              />
              <SelectOption
                label="Material"
                value={material}
                setValue={setMaterial}
                options={["Satin"]}
              />
            </div>

            {/* Customization */}
            <div className="mt-4  pt-1 text-[#252525]">
              <div className="text-sm font-medium mb-2">
                Customization Options (Only Available for Prepaid Orders)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.keys(customizations).map((key) => (
                  <label key={key} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={customizations[key]}
                      onChange={() => toggleCustomization(key)}
                    />
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </label>
                ))}
              </div>
            </div>

            <React.Fragment>
              {/* =================== CLICKABLE TEXT =================== */}
              <div
                className="text-xs py-2 cursor-pointer text-[#746f6f] underline"
                onClick={handleClickOpen}
              >
                Click Here to Learn More About Customization Option
              </div>

              {/* =================== DIALOG =================== */}
              <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="customization-dialog-title"
                aria-describedby="customization-dialog-description"
                fullWidth
                maxWidth="md"
              >
                <DialogTitle
                  id="customization-dialog-title"
                  sx={{ fontWeight: 600 }}
                >
                  Customization Options
                </DialogTitle>

                <DialogContent>
                  <DialogContentText
                    id="customization-dialog-description"
                    component="div"
                    sx={{ color: "#333" }}
                  >
                    <ul
                      style={{
                        paddingLeft: "20px",
                        marginTop: "10px",
                        lineHeight: "1.8",
                      }}
                    >
                      <li>Customization service requires to be prepaid.</li>
                      <li>
                        After placing the order, our team will contact you to
                        gather more details and specifications for the
                        stitching.
                      </li>
                      <li>
                        In case of COD, a payment link will be provided and the
                        order will be processed only after payment.
                      </li>
                      <li>
                        Customization orders can only be canceled within 2 days
                        of placing the order.
                      </li>
                      <li>
                        After this period, customization orders are not
                        applicable for return/refund.
                      </li>
                    </ul>
                  </DialogContentText>
                </DialogContent>
              </Dialog>
            </React.Fragment>
            {/* Buttons */}

            <div className="mt-4 flex flex-col gap-3 flex-wrap items-start">
              {/* Add to Cart */}
              <button className="bg-[#333333] w-[80%]  text-white py-3 px-6 rounded-3xl font-medium">
                Add to Cart
              </button>

              {/* Buy It Now */}
              <button className="bg-[#c78f36] w-[80%] text-white py-3 px-6 rounded-3xl font-medium">
                Buy It Now
              </button>

              {/* Wishlist */}
              <button className=" bg-[#620405] flex-none border text-white px-4 py-3  w-[50%] justify-center rounded flex items-center gap-2 whitespace-nowrap">
                <CiHeart className="white h-8 w-8" /> Add to Wishlist
              </button>
            </div>

            {/* Accordions */}
            <div className="mt-4 space-y-2">
              <Accordion
                title="PRODUCT DETAILS"
                open={accordionOpen.productDetails}
                onToggle={() => toggleAccordion("productDetails")}
              >
                <div className="text-sm text-gray-700 leading-relaxed space-y-2">
                  <p>
                    Look like a vivid dream in this delicate & beautiful weave
                    on organza mix. Glossy gold zari borders & lovely dual tone
                    color add to the charm. Indulgence in a sober flavor, this
                    saree sure is a must in your wardrobe. This beautiful saree
                    is accompanied by blouse piece of equal grace (as shown in
                    the last picture).
                  </p>

                  <ul className="list-disc ml-5 space-y-1">
                    <li>
                      <span className="font-semibold text-[#252525]">
                        Weight:
                      </span>{" "}
                      510 g
                    </li>
                    <li>
                      <span className="font-semibold text-[#252525]">
                        Shipping Charges:
                      </span>{" "}
                      Not Applicable
                    </li>
                    <li>
                      <span className="font-semibold text-[#252525]">
                        Shipping Time:
                      </span>{" "}
                      8 - 10 Days
                    </li>
                    <li>
                      <span className="font-semibold text-[#252525]">
                        Care Instructions:
                      </span>{" "}
                      Dry clean only
                    </li>
                    <li>
                      <span className="font-semibold text-[#252525]">
                        Note:
                      </span>{" "}
                      This is a handcrafted product, due to which slight
                      variation in colors or design may occur. Slight
                      irregularities are distinctive and will add to the beauty
                      of this unique creation.
                    </li>
                    <li>
                      <span className="font-semibold text-[#252525]">
                        Return Policy:
                      </span>{" "}
                      Return Accepted Within 7 Days of Delivery
                    </li>
                  </ul>
                </div>
              </Accordion>

              <Accordion
                title="RETURN POLICY"
                open={accordionOpen.returnPolicy}
                onToggle={() => toggleAccordion("returnPolicy")}
              >
                <div className="text-sm text-gray-700 leading-relaxed space-y-2">
                  <p className="font-semibold text-[#252525]">Returns</p>

                  <p>
                    In case you would like to return our products, here is our
                    policy on returns:
                  </p>

                  <ol className="list-decimal ml-5 space-y-2">
                    <li>
                      Products that are eligible for return can be returned
                      within 7 days of receiving the merchandise. Eligible
                      products will be easily visible on our product screens
                      under shipping information.
                    </li>

                    <li>
                      Not all products are eligible for returns. In order to
                      maintain fairness to our artisans and craftsmen, many
                      items are “Final Sale”. Please make it a point to
                      understand which products are eligible before purchasing.
                      <span className="text-orange-600 font-medium cursor-pointer">
                        {" "}
                        Read More
                      </span>
                    </li>
                  </ol>
                </div>
              </Accordion>

              <Accordion
                title="Additional Information"
                open={accordionOpen.additionalInfo}
                onToggle={() => toggleAccordion("additionalInfo")}
              >
                <li className="py-4">
                  <span className="font-semibold text-[#252525]">Weight:</span>{" "}
                  1 N
                </li>

                <li className="py-2">
                  <span className="font-semibold text-[#252525] ">
                    Packed by:
                  </span>
                  <p className=" text-gray-700 text-sm">Banarasee</p>
                </li>

                <li className="py-2">
                  <span className="font-semibold text-[#252525] ">
                    Registration Address
                  </span>
                  <p className=" text-gray-700 text-sm">
                    D 5B/30 B Sigra Varanasi Utter Pradesh 221010{" "}
                  </p>
                </li>

                <li className="py-2">
                  <span className="font-semibold text-[#252525] ">
                    Country of Origin
                  </span>
                  <p className=" text-gray-700 text-sm">
                    D 5B/30 B Sigra Varanasi Utter Pradesh 221010{" "}
                  </p>
                </li>
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Customer Review Section */}
      <div className="w-full text-center px-4 sm:px-6 md:px-10 py-6">
        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-3">
          Customer Review
        </h2>

        {/* Stars + Text + Button Wrapper */}
        <div className="flex flex-col py-4 sm:flex-row items-center justify-center gap-4 sm:gap-10 md:gap-20">
          {/* Stars + Text */}
          <div className="flex flex-col items-center">
            <div className="flex justify-center space-x-1 sm:space-x-2 mb-1">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className="text-red-500 text-sm sm:text-base md:text-lg"
                />
              ))}
            </div>

            <p className="text-gray-600 text-xs sm:text-sm md:text-base">
              Be the first to write a review
            </p>
          </div>

          {/* Button */}
          <button
            className="bg-[#620405] border border-[#620405] text-white 
      font-semibold px-4 py-1 w-[140px] sm:w-[190px] md:w-[180px] h-9 sm:h-10 
      text-xs sm:text-sm md:text-base rounded-md
      hover:bg-[#7d0607] transition-all duration-200"
          >
            Write a Review
          </button>
        </div>
      </div>

      {/* You May Also Like */}

      <div className="w-full px-4 sm:px-6 md:px-8 py-12 bg-gray-50">
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 py-6 sm:mb-4">
          You May Also Like
        </h1>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative w-full overflow-hidden rounded-lg">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-[350px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <img
                  src={product.hoverImg}
                  alt={`${product.name}-hover`}
                  className="absolute top-0 left-0 w-full h-[350px] object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </div>

              {/* Brand Name */}
              <p className="text-gray-700 text-xs mt-2">Banarasee</p>

              {/* Product Info */}
              <div className="text-start mt-1">
                <p className="font-medium text-gray-900 text-sm sm:text-base">
                  {product.name}
                </p>

                {/* Price */}
                <p className="text-gray-700 font-semibold py-2 text-sm sm:text-base">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Best_Selling />
      <DressMaterial />
      <Occasion />
      <Arrival />
      <ProductRow />
      <Sarees />
      <FeaturedProducts/>
    </>
  );
};

// Reusable Components
const SelectOption = ({ label, value, setValue, options }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <select
      className="w-full border border-[#666666] p-3 rounded"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    >
      {options.map((opt, i) => (
        <option key={i}>{opt}</option>
      ))}
    </select>
  </div>
);

const QuickInfo = ({ iconLabel, value }) => (
  <button className="flex items-center gap-3 px-3 py-2 border rounded hover:shadow-sm">
    <div className="w-9 h-9 bg-gray-100 rounded flex items-center justify-center text-sm font-medium">
      {iconLabel[0]}
    </div>
    <div className="text-left">
      <div className="text-xs text-gray-500">{iconLabel}</div>
      <div className="text-sm font-medium">{value}</div>
    </div>
  </button>
);

const Accordion = ({ title, children, open, onToggle }) => (
  <div className="border-y border-gray-900 rounded-none">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between px-4 py-3"
    >
      <div className="text-sm font-medium">{title}</div>
      <div className="text-sm">{open ? "−" : "+"}</div>
    </button>
    <div className={`px-4 pb-4 transition-all ${open ? "block" : "hidden"}`}>
      {children}
    </div>
  </div>
);

export default Card_Detail;
