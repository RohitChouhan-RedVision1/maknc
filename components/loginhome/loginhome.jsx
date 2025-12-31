// components/LoginPage.jsx
"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaEnvelope, FaPhone, FaEye, FaEyeSlash } from "react-icons/fa";
import ForgotPasswordModal from "../ForgetpasswordModelHome/ForgetpasswordModel";
import CryptoJS from "crypto-js";
import { siteSettings } from "@/data/sitesetting";
import Footer from "../footer/footer";
import Image from "next/image";

const CryptoJSAesJsons = {
  stringify: function (cipherParams) {
    var j = {
      ct: cipherParams.ciphertext.toString(CryptoJS.enc.Base64),
      iv: cipherParams.iv.toString(CryptoJS.enc.Hex),
      s: cipherParams.salt.toString(CryptoJS.enc.Hex),
    };
    return JSON.stringify(j);
  },
  parse: function (jsonStr) {
    var j = JSON.parse(jsonStr);
    return CryptoJS.lib.CipherParams.create({
      ciphertext: CryptoJS.enc.Base64.parse(j.ct),
      iv: CryptoJS.enc.Hex.parse(j.iv),
      salt: CryptoJS.enc.Hex.parse(j.s),
    });
  },
};

function encryptPassword(password) {
  const key = "W@ealth!@$#$(%#H(^%)"; // Encryption key
  const encrypted = CryptoJS.AES.encrypt(JSON.stringify(password), key, {
    format: CryptoJSAesJsons,
  }).toString();
  return encrypted;
}

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState("CLIENT");
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);

  const [provider, setProvider] = useState({
    username: "",
    password: "",
    loginFor: "CLIENT",
    callbackUrl: `http://maknc.com/`,
    siteUrl: `https://wealthelite.in`
  });

  // Sync loginFor when selectedRole changes
  useEffect(() => {
    setProvider((prev) => ({
      ...prev,
      loginFor: selectedRole === "ADMIN" ? "ADVISOR" : selectedRole,
      // loginFor: selectedRole === "ADMIN" ? "ARN" : selectedRole,
    }));
  }, [selectedRole]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      const encryptedPassword = encryptPassword(provider.password);
      console.log("Encrypted Password:", encryptedPassword);

      const formEncodedData = new URLSearchParams();
      formEncodedData.append("username", provider.username);
      formEncodedData.append("password", encryptedPassword);
      formEncodedData.append("callbackUrl", provider.callbackUrl);
      formEncodedData.append("siteUrl", provider.siteUrl);
      formEncodedData.append("loginFor", provider.loginFor);

      const res = await axios.post(
        "https://redvisionweb.com/api/login/ifa-login",
        provider, // Send data in form-urlencoded format
        {
          headers: {
            "Content-Type": "application/JSON", // Set correct content type
          },
        }
      );
      // const res = await axios.post("/api/login", provider);
      
      if (res.data.status === true) {
        router.push(`${res.data.url}`);
      } else {
        setError(res.data.msg);
      }
    } catch (error) {
      console.log(error);
      setError(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-50 to-cyan-50 md:py-24 py-0">
      <div className="max-w-screen-lg justify-center mx-auto">
        <div className="bg-white rounded-t-3xl shadow-lg flex flex-col md:flex-row  w-full overflow-hidden relative">
          {/* Left Section */}
          <div className="md:w-1/2 p-8 flex flex-col justify-center bg-gradient-to-br from-yellow-100 to-white relative">
            <div className="grid md:grid-cols-1 mb-5">
        
              <div className=" text-sm space-y-1 text-right">
                <div className="flex items-center justify-end gap-2 text-gray-600">
                  <FaEnvelope />
                  <span>{siteSettings.siteEmail}</span>
                </div>
                <div className="flex items-center justify-end gap-2 text-gray-600">
                  <FaPhone />
                  <span>+91 {siteSettings.siteMobile}</span>
                </div>
              </div>
            </div>
            <h1 className="text-2xl font-semibold text-gray-800">Welcome to</h1>
            <h2 className="text-3xl font-bold text-teal-600 mb-4">
              {siteSettings.siteName}
            </h2>
            <p className="text-sm text-gray-600">
              {siteSettings.siteDescription}
            </p>
            <img
              src="/imge-01.png" // Replace with actual asset
              alt="Analytics"
              className="mt-6 w-72 h-auto"
            />
          </div>

          {/* Right Section - Login */}
          <div className="md:w-1/2 p-10 bg-white">
            <h3 className="text-xl font-bold text-center mb-6 text-gray-700 mt-10">
              Sign In Now
            </h3>

        
            <div className="grid grid-cols-3 gap-3 mb-4">
  {/* {["CLIENT", "EMPLOYEE", "ADMIN", "BROKER", "BRANCH", "RM"].map((type) => ( */}

               {["CLIENT", "EMPLOYEE", "ADMIN"].map((type) => (
    <button
      key={type}
      onClick={() => setSelectedRole(type)}
      className={`px-4 py-1 border rounded-full text-sm w-full ${
        selectedRole === type
          ? "bg-yellow-400 text-white font-semibold"
          : "border-gray-300 text-gray-600"
      }`}
    >
      {type}
    </button>
  ))}
</div>


            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="text"
                  placeholder="Enter your Username"
                  value={provider?.username}
                  onChange={(e) =>
                    setProvider({ ...provider, username: e.target.value })
                  }
                  className="w-full border rounded px-3 text-black py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="******"
                    value={provider.password}
                    onChange={(e) =>
                      setProvider({ ...provider, password: e.target.value })
                    }
                    className="w-full border rounded text-black px-3 py-2 text-sm pr-10 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-gray-500"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-xs text-blue-700 font-medium hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-cyan-500 text-white py-2 rounded font-semibold hover:bg-cyan-600 transition"
              >
                {loading ? "Loading..." : "Sign In"}
              </button>

              {error && (
  <div className="mt-4 text-xl text-red-600 text-center font-medium">
    {error}
  </div>
)}

            </form>
          </div>
        </div>
        <Footer />
      </div>
      <ForgotPasswordModal
        isOpen={showForgotModal}
        selectedRole={selectedRole}
        onClose={() => setShowForgotModal(false)}
      />

    </div>
  );
}