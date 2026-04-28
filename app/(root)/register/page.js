"use client";

import { useState } from "react";
import { auth } from "../lib/firebase.js";
import { createUserWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";

export default function Page() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account created");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex justify-center mt-10">
      <div className="p-10 border bg-[#6d6d6d] w-[90%] sm:w-[50%]">
        <h2 className="text-white text-[30px] text-center font-bold">
          Register
        </h2>

        <input
          className="w-full bg-white mt-5 p-2"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full bg-white mt-3 p-2"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="mt-5 bg-black text-white w-full py-2"
        >
          Register
        </button>

        <p className="text-xs mt-3 text-right">
          Already have account?{" "}
          <Link href="/login" className="underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
