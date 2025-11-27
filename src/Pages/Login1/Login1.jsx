

// import React, { useState } from "react";

// const Login1 = () => {
//   const [phoneOrEmail, setPhoneOrEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [otp, setOtp] = useState("");
//   const [otpSuccess, setOtpSuccess] = useState(false);
//   const [loginSuccess, setLoginSuccess] = useState(false);

//   const isMobileNumber = (input) => /^[0-9]{10}$/.test(input);

//   const handleLogin = (e) => {
//     e.preventDefault();
//     setOtpSuccess(false);
//     setLoginSuccess(false);

//     if (isMobileNumber(phoneOrEmail)) {
//       setOtpSent(true);
//       console.log("OTP sent to mobile:", phoneOrEmail);
//       setOtpSuccess(true); // Show OTP sent success
//     } else {
//       // Normal email login
//       console.log({ phoneOrEmail, password });
//       setLoginSuccess(true);
//     }
//   };

//   const handleVerifyOTP = (e) => {
//     e.preventDefault();
//     console.log("Entered OTP:", otp);
//     setLoginSuccess(true);
//   };

//   const handleResetOTP = () => {
//     setOtp("");
//     setOtpSuccess(false);
//     console.log("OTP reset requested");
//   };

//   return (
//     <div className="min-h-[90vh] flex py-4 justify-center bg-gray-200">
//       {/* Left Blue Panel */}
//       <div className=" md:flex md:w-1/3 bg-blue-600 text-white flex-col justify-center items-center">
//         <img
//           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUrU09wSmSa9Tm4AAKckpZ9TGvc5LUqIPAxQ&s"
//           alt="Flipkart Login"
//           className="mb-6 w-3/5 object-contain rounded-tl-4xl rounded-br-4xl"
//         />
//         <h1 className="text-3xl font-bold mb-2">Login</h1>
//         <p className="text-sm text-center">
//           Get access to your Orders, Wishlist and Recommendations
//         </p>
//       </div>

//       {/* Right Panel */}
//       <div className="flex w-full md:w-1/3 justify-center items-center bg-gray-100">
//         <div className="w-full max-w-sm bg-white rounded-lg shadow-lg p-8 flex flex-col gap-4">
//           <h2 className="text-2xl font-bold mb-2 text-center">Login</h2>
//           <p className="text-sm text-gray-500 text-center mb-4">
//             Get access to your Orders, Wishlist and Recommendations
//           </p>

//           {!otpSent ? (
//             // Normal login form
//             <form onSubmit={handleLogin} className="flex flex-col gap-3">
//               {/* <input
//                 type="text"
//                 placeholder="Enter Email/Mobile number"
//                 value={phoneOrEmail}
//                 onChange={(e) => setPhoneOrEmail(e.target.value)}
//                 className="w-full border border-gray-300 p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               /> */}
//               <input
//                 type="text"
//                 placeholder="Mobile number"
//                 value={phoneOrEmail}
//                 onChange={(e) => setPhoneOrEmail(e.target.value)}
//                 className="w-full border border-gray-300 p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />

//               {/* {!isMobileNumber(phoneOrEmail) && (
//                 <input
//                   type="password"
//                   placeholder="Enter Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full border border-gray-300 p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 />
//               )} */}

//               <button
//                 type="submit"
//                 className="w-full bg-yellow-500 text-black font-bold p-2.5 rounded hover:bg-yellow-600 transition"
//               >
//                 {isMobileNumber(phoneOrEmail) ? "Request OTP" : "Login"}
//               </button>

//               {otpSuccess && (
//                 <p className="text-green-600 text-sm mt-2 flex justify-between items-center">
//                   OTP sent successfully ✅️
//                   <button
//                     type="button"
//                     className="text-blue-600 underline ml-2"
//                     onClick={handleResetOTP}
//                   >
//                     Reset OTP
//                   </button>
//                 </p>
//               )}

//               {loginSuccess && (
//                 <p className="text-green-600 text-sm mt-2 text-center">
//                   Login successful ✅️
//                 </p>
//               )}
//             </form>
//           ) : (
//             // OTP input form
//             <form onSubmit={handleVerifyOTP} className="flex flex-col gap-3">
//               <div className="flex gap-2 items-center">
//                 <input
//                   type="text"
//                   placeholder="Enter OTP"
//                   value={otp}
//                   onChange={(e) => setOtp(e.target.value)}
//                   className="flex-grow border border-gray-300 p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 />
//                 <button
//                   type="button"
//                   className="text-blue-600 underline"
//                   onClick={handleResetOTP}
//                 >
//                   Reset
//                 </button>
//               </div>
//               <button
//                 type="submit"
//                 className="w-full bg-yellow-500 text-black font-bold p-2.5 rounded hover:bg-yellow-600 transition"
//               >
//                 Verify OTP
//               </button>

//               {loginSuccess && (
//                 <p className="text-green-600 text-sm mt-2 text-center">
//                   Login successful ✅️
//                 </p>
//               )}
//             </form>
//           )}

//           {!otpSent && (
//             <p className="text-sm text-center mt-3">
//               New to Flipkart?{" "}
//               <span className="text-blue-600 font-semibold cursor-pointer">
//                 Create an account
//               </span>
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login1;





import React, { useState } from "react";

const Login1 = () => {
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSuccess, setOtpSuccess] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const isMobileNumber = (input) => /^[0-9]{10}$/.test(input);

  const handleLogin = (e) => {
    e.preventDefault();
    setOtpSuccess(false);
    setLoginSuccess(false);

    if (isMobileNumber(phoneOrEmail)) {
      setOtpSent(true);
      console.log("OTP sent to mobile:", phoneOrEmail);
      setOtpSuccess(true); // Show OTP sent success
    } else {
      // Normal email login
      console.log({ phoneOrEmail, password });
      setLoginSuccess(true);
    }
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    console.log("Entered OTP:", otp);
    setLoginSuccess(true);
  };

  const handleResetOTP = () => {
    setOtp("");
    setOtpSuccess(false);
    console.log("OTP reset requested");
  };

  return (
    <div className="min-h-[90vh]  flex flex-col md:flex-row py-4 justify-center md:items-center bg-gray-200">
      {/* Left Blue Panel */}
      {/* <div className=" md:flex md:w-[35%] lg:w-1/3 bg-blue-600 lg:h-[90vh] md:h-[70vh] text-white flex-col justify-center items-center">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUrU09wSmSa9Tm4AAKckpZ9TGvc5LUqIPAxQ&s"
          alt="Flipkart Login"
          className="mb-6 w-3/5 object-contain rounded-tl-4xl rounded-br-4xl"
        />
        <h1 className="text-3xl font-bold mb-2">Login</h1>
        <p className="text-sm text-center">
          Get access to your Orders, Wishlist and Recommendations
        </p>
      </div> */}
      <div className="w-full md:w-[39%] lg:w-1/3 bg-blue-600 text-white flex flex-col justify-center items-center p-6 md:h-[70vh] lg:h-[90vh]">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUrU09wSmSa9Tm4AAKckpZ9TGvc5LUqIPAxQ&s"
          alt="Flipkart Login"
          className="mb-6 w-2/3 sm:w-3/5 md:w-4/5 object-contain rounded-tl-4xl rounded-br-4xl"
        />
        <h1 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-2 text-center">
          Login
        </h1>
        <p className="text-xs sm:text-sm md:text-sm text-center">
          Get access to your Orders, Wishlist and Recommendations
        </p>
      </div>

      {/* Right Panel */}
      <div className="flex w-full md:w-[45%] lg:w-1/3  lg:h-[90vh] md:h-[70vh] justify-center items-center bg-gray-100">
        <div className="w-full max-w-sm px-2 bg-white rounded-lg shadow-lg p-8 flex flex-col gap-4">
          <h2 className="text-2xl font-bold mb-2 text-center">Login</h2>
          <p className="text-xs  lg:text-sm md:text-xs text-gray-500 text-center mb-4">
            Get access to your Orders, Wishlist and Recommendations
          </p>

          {!otpSent ? (
            // Normal login form
            <form onSubmit={handleLogin} className="flex flex-col gap-3">
              {/* <input
                type="text"
                placeholder="Enter Email/Mobile number"
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                className="w-full border border-gray-300 p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              /> */}
              <input
                type="text"
                placeholder="Mobile number"
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                className="w-full border border-gray-300 p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              {/* {!isMobileNumber(phoneOrEmail) && (
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              )} */}

              <button
                type="submit"
                className="w-full bg-yellow-500 text-black font-bold p-2.5 rounded hover:bg-yellow-600 transition"
              >
                {isMobileNumber(phoneOrEmail) ? "Request OTP" : "Login"}
              </button>

              {otpSuccess && (
                <p className="text-green-600 text-sm mt-2 flex justify-between items-center">
                  OTP sent successfully ✅️
                  <button
                    type="button"
                    className="text-blue-600 underline ml-2"
                    onClick={handleResetOTP}
                  >
                    Reset OTP
                  </button>
                </p>
              )}

              {loginSuccess && (
                <p className="text-green-600 text-sm mt-2 text-center">
                  Login successful ✅️
                </p>
              )}
            </form>
          ) : (
            // OTP input form
            <form onSubmit={handleVerifyOTP} className="flex flex-col gap-3">
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="flex-grow border border-gray-300 p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <button
                  type="button"
                  className="text-blue-600 underline"
                  onClick={handleResetOTP}
                >
                  Reset
                </button>
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-500 text-black font-bold p-2.5 rounded hover:bg-yellow-600 transition"
              >
                Verify OTP
              </button>

              {loginSuccess && (
                <p className="text-green-600 text-sm mt-2 text-center">
                  Login successful ✅️
                </p>
              )}
            </form>
          )}

          {!otpSent && (
            <p className="text-sm text-center mt-3">
              New to Flipkart?{" "}
              <span className="text-blue-600 font-semibold cursor-pointer">
                Create an account
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login1;
