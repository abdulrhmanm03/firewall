"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Hardcoded credentials
    const validUsername = "admin";
    const validPassword = "1234";

    if (username === validUsername && password === validPassword) {
      setError("");
      router.push("/"); // Redirect to root
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-[#0a0a0a] text-white">
      <form
        onSubmit={handleLogin}
        className="relative w-96 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-[0_0_25px_rgba(59,130,246,0.3)] p-8 transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)]"
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-blue-800/10 to-transparent rounded-2xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col items-center mb-6">
            <h2 className="text-2xl font-semibold text-blue-400 drop-shadow-md">
              <Shield className="inline-block w-8 h-8 mr-2 mb-1 text-blue-400 drop-shadow-md" />
              Semantic Firewall
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Access the Semantic Firewall
            </p>
          </div>

          <input
            type="text"
            placeholder="Username"
            className="w-full mb-4 p-2.5 rounded-md bg-white/10 border border-white/10 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60 transition-all"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-4 p-2.5 rounded-md bg-white/10 border border-white/10 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60 transition-all"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="text-red-400 text-sm mb-3 text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-md font-medium transition-all shadow-[0_0_10px_rgba(59,130,246,0.4)] hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}
