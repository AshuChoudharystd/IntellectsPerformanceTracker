import React, { useEffect, useState } from "react";
import axios from "axios";
const backendUrl = import.meta.env.VITE_BACKEND_URL;
// Main App component
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const userLogin = async () => {
    try {
      const res = await axios.post(`${backendUrl}/user/login`, {
        email: email,
        password: password,
      });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      window.location.href = "/";
    }
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden p-4">
      <style>{`
        body {
            font-family: 'Inter', sans-serif;
            background-color: #0c0a1a;
        }
        .text-intellects-purple {
            color: #7943f6;
        }
        .text-intellects-blue {
            color: #4351f6;
        }
        @keyframes glow {
            0%, 100% {
                text-shadow: 0 0 5px #4351f6, 0 0 10px #7943f6;
            }
            50% {
                text-shadow: 0 0 10px #4351f6, 0 0 20px #7943f6;
            }
        }
        .logo-glow {
            animation: glow 2s ease-in-out infinite;
        }

        .card-inner-glow {
            box-shadow: 0 0 20px #4351f633, 0 0 40px #7943f633;
            animation: pulse-glow 3s infinite ease-in-out;
        }

        @keyframes pulse-glow {
            0%, 100% {
                box-shadow: 0 0 20px #4351f633, 0 0 40px #7943f633;
            }
            50% {
                box-shadow: 0 0 30px #4351f666, 0 0 60px #7943f666;
            }
        }

        .pulse-button {
            animation: pulse-button 2s infinite;
        }

        @keyframes pulse-button {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.02);
            }
        }

        /* Background floating shapes */
        .shape {
            position: absolute;
            background: linear-gradient(135deg, #2b314f, #43314f);
            opacity: 0.1;
            border-radius: 50%;
            animation: float 10s ease-in-out infinite alternate;
        }
        .shape:nth-child(1) { width: 100px; height: 100px; top: 10%; left: 5%; animation-duration: 15s; }
        .shape:nth-child(2) { width: 150px; height: 150px; bottom: 15%; right: 10%; animation-duration: 12s; }
        .shape:nth-child(3) { width: 80px; height: 80px; top: 30%; right: 20%; animation-duration: 18s; }
        .shape:nth-child(4) { width: 120px; height: 120px; bottom: 5%; left: 30%; animation-duration: 10s; }
        @keyframes float {
            0% { transform: translateY(0) rotate(0deg); }
            100% { transform: translateY(-20px) rotate(360deg); }
        }
      `}</style>

      {/* Background Shapes */}
      <div className="shape"></div>
      <div className="shape"></div>
      <div className="shape"></div>
      <div className="shape"></div>

      <div className="bg-[#121827] text-white p-8 rounded-2xl shadow-2xl max-w-sm w-full mx-4 card-inner-glow">
        {/* Logo/Title */}
        <h1 className="text-3xl font-bold mb-6 text-center logo-glow">
          <span className="text-intellects-blue">&lt;&gt;</span>
          <span className="text-white">INTELLECTS</span>
        </h1>

        {/* Login Form */}
        <form id="loginForm">
          <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>

          {/* Email Input */}
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-400"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="mt-1 block w-full px-3 py-2 bg-[#21293c] border-2 border-transparent rounded-md text-white focus:outline-none focus:border-[#4351f6] focus:ring-1 focus:ring-[#7943f6] transition-colors"
              placeholder="you@example.com"
              required
              onChange={(e)=>{
                e.preventDefault();
                setEmail(e.target.value);
              }}
            />
          </div>

          {/* Password Input */}
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-400"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="mt-1 block w-full px-3 py-2 bg-[#21293c] border-2 border-transparent rounded-md text-white focus:outline-none focus:border-[#4351f6] focus:ring-1 focus:ring-[#7943f6] transition-colors"
              placeholder="••••••••"
              required
              onChange={(e)=>{
                e.preventDefault();
                setPassword(e.target.value);
              }}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-900/50 border border-red-500 rounded-md text-red-200 text-sm">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            onClick={(e) => {
              e.preventDefault();
              setError("");
              userLogin();
            }}
            className="w-full py-3 px-4 rounded-md font-semibold text-lg text-white transition-transform transform hover:scale-105 pulse-button"
            style={{ background: "linear-gradient(135deg, #7943f6, #4351f6)" }}
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
