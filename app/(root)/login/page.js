"use client";

import { useState } from "react";
import { auth } from "../lib/firebase.js";
import { signInWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";

const Page = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Logged in");
    } catch {
      alert("Invalid login, this account may not exist.");
    }
  };

  return (
    <section className="px-4">
      <div className="flex justify-center items-center min-h-[80vh]">
        <div className="p-6 sm:p-10 border bg-[#ddd] w-full sm:w-[400px] md:w-[500px] mt-10">
          <h2 className="text-2xl sm:text-4xl text-center font-bold">
            -Login-
          </h2>

          {/* EMAIL */}
          <div className="pt-5">
            <p className="text-sm sm:text-lg font-semibold">Your Email:</p>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="mt-2 py-2 px-3 w-full border bg-white text-sm sm:text-base"
            />
          </div>

          {/* PASSWORD */}
          <div className="pt-5">
            <p className="text-sm sm:text-lg font-semibold">Your Password:</p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="mt-2 py-2 px-3 w-full border bg-white text-sm sm:text-base"
            />
          </div>

          {/* BUTTON */}
          <button
            onClick={handleLogin}
            className="mt-6 bg-black text-white py-2 w-full text-sm sm:text-base hover:bg-[#222] transition"
          >
            Login
          </button>

          {/* REGISTER LINK */}
          <p className="text-[10px] sm:text-xs text-right opacity-75 mt-3">
            Don’t have an account?{" "}
            <Link className="underline" href="/register">
              Register
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Page;
