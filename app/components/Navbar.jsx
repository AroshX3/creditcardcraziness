"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../(root)/lib/firebase";
import { formatMoney } from "../(root)/lib/formatMoney";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    let unsubDoc;

    const unsubAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);

      if (!u) {
        setBalance(0);
        if (unsubDoc) unsubDoc();
        return;
      }

      const ref = doc(db, "users", u.uid);

      unsubDoc = onSnapshot(
        ref,
        (snap) => {
          setBalance(snap.exists() ? snap.data().balance || 0 : 0);
        },
        (err) => {
          console.log("Navbar balance error:", err);
          setBalance(0);
        },
      );
    });

    return () => {
      unsubAuth();
      if (unsubDoc) unsubDoc();
    };
  }, []);

  const getName = () => {
    if (!user?.email) return "";
    return user.email.split("@")[0];
  };

  return (
    <nav className="bg-[#363636] border-b p-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-[25px] sm:text-[35px] text-white font-bold">
          <Link href="/">Credit Card Craziness</Link>
        </h2>

        <div className="flex gap-5">
          <Link href="/" className="text-black bg-white rounded-[9px] p-1">
            Home
          </Link>
          <Link
            href="/play"
            className="bg-purple-400 text-white rounded-[9px] p-1"
          >
            Play
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-green-400 text-[20px] font-bold">
            Balance: <span className="text-white">${formatMoney(balance)}</span>
          </p>

          {user ? (
            <>
              <span className="bg-black font-bold text-white px-4 py-2">
                {getName()}
              </span>
              <button
                onClick={() => signOut(auth)}
                className="bg-[#222] text-white px-4 py-2"
              >
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="bg-black text-white px-4 py-2">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
