import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { BaseUrl, Token } from "../../config/Url";
import { API_URLS } from "../../config/ApiUrl";
import { SendOtpFn, VerifyOtpFn } from "../../Service/Login";

const Login = () => {
  const [step, setStep] = useState("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!mobile) return toast.error("Please enter mobile number");
    setLoading(true);

    try {
      const res = await SendOtpFn({ mobile_number: mobile });

      if (res?.data?.response_code === 200) {
        toast.success(res?.data?.message || "OTP sent successfully!");
        setStep("otp");
      } else {
        toast.error(res?.data?.message || "Failed to send OTP");
      }
    } catch (error) {
      toast.error(error?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };


  
  // ✅ Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return toast.error("Please enter OTP");
    setLoading(true);

    try {
      const res = await VerifyOtpFn({
        mobile_number: mobile,
        mobile_otp: otp,
        device_id: "",
        registration_id: 123,
        registration_token: "",
        type: "web",
      });

      if (res?.data?.response_code === 200) {
        toast.success(res?.data?.message || "OTP sent successfully!");
        setStep("done");

        // window.location.href = "/";
      } else {
        toast.error(res?.data?.message || "Failed to send OTP");
      }
    } catch (error) {
      toast.error(error?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[83vh] flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 p-4">
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-3xl shadow-2xl p-8 w-full max-w-sm text-center text-white">
        <h2 className="text-2xl font-bold mb-6">Login</h2>

        {/* Loading */}
        {loading && <p className="mb-3 text-sm text-gray-200">Processing...</p>}

        {/* Step 1: Mobile */}
        {step === "mobile" && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <input
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter mobile number"
              className="w-full border border-gray-300/40 bg-white/30 rounded-xl p-3 text-black"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-500 text-white py-3 rounded-xl hover:bg-yellow-600 transition"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        )}

        {/* Step 2: OTP */}
        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              className="w-full border border-gray-300/40 bg-white/30 rounded-xl p-3 text-black"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              type="button"
              className="text-sm underline mt-2"
              onClick={() => {
                setStep("mobile");
                setOtp("");
              }}
            >
              Change number
            </button>
          </form>
        )}

        {/* Step 3: Done */}
        {step === "done" && (
          <div className="py-6">
            <h3 className="text-xl font-semibold text-green-300">
              ✅ Signed in successfully
            </h3>
            <p className="text-sm text-gray-200 mt-2">Redirecting...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
