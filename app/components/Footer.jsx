import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#1f1f1f] border-t border-gray-700 text-white mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">

        <div>
          <h3 className="text-[30px] font-bold text-yellow-400">
            Credit Card Craziness
          </h3>
          <p className="text-base sm:text-lg text-gray-400 mt-3">
            Not your average finance site. Just vibes, experiments, and chaos
          </p>
        </div>


        <div>
          <h4 className="text-xl sm:text-2xl font-semibold mb-4 text-blue-400">
            Quick Links
          </h4>
          <ul className="space-y-3 text-base sm:text-lg text-gray-400">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Projects</li>
            <li className="hover:text-white cursor-pointer">About</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl sm:text-2xl font-semibold mb-4 text-pink-400">
            Disclaimer
          </h4>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
            This is not a real financial platform. No actual transactions happen
            here. If you somehow lose money… that’s impressive
          </p>

          <p className="text-xs text-gray-600 mt-4">
            Some features may not behave normally.
          </p>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 pb-6">
        © {new Date().getFullYear()} Credit Card Craziness — Built for fun, not
        banks
      </div>
    </footer>
  );
};

export default Footer;
